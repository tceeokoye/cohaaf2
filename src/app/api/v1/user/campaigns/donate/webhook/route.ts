import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

function verifyMonnifySignature(req: NextRequest, rawBody: string) {
  const signature = req.headers.get("monnify-signature");
  const hash = crypto.createHmac("sha512", process.env.MONNIFY_SECRET_KEY!).update(rawBody).digest("hex");
  return signature === hash;
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();

  if (!verifyMonnifySignature(req, rawBody)) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  if (event.eventType !== "SUCCESSFUL_TRANSACTION") return NextResponse.json({ message: "Ignored" });

  const { paymentReference, amountPaid } = event.eventData;
  if (!paymentReference || !amountPaid) return NextResponse.json({ message: "Invalid payload" }, { status: 400 });

  const client = await clientPromise;
  const db = client.db("ngo");
  const donations = db.collection("donations");
  const campaigns = db.collection("campaigns");

  const donation = await donations.findOne({ reference: paymentReference });
  if (!donation) return NextResponse.json({ message: "Donation not found" });
  if (donation.status === "success") return NextResponse.json({ message: "Already processed" });

  // Update donation
  await donations.updateOne({ reference: paymentReference }, { $set: { status: "success", amountPaid: Number(amountPaid), paidAt: new Date() } });

  // Increment campaign donatedAmount
  const campaign = await campaigns.findOneAndUpdate(
    { _id: new ObjectId(donation.campaignId) },
    { $inc: { donatedAmount: Number(amountPaid), volunteers: 1 }, $set: { updatedAt: new Date() } },
    { returnDocument: "after" }
  );

  if (!campaign.value) return NextResponse.json({ message: "Campaign not found" });

  // Mark campaign completed if goal reached
  if (campaign.value.donatedAmount >= campaign.value.amount) {
    await campaigns.updateOne({ _id: campaign.value._id }, { $set: { status: "completed" } });
  }

  return NextResponse.json({ success: true });
}
