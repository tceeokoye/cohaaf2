import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import crypto from "crypto";
import { ObjectId } from "mongodb";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { campaignId, firstName, lastName, email, phone, amount } = body;

  if (!campaignId || !firstName || !lastName || !email || !phone || !amount) {
    return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("ngo");
  const campaigns = db.collection("campaigns");

  const campaign = await campaigns.findOne({ _id: new ObjectId(campaignId) });
  if (!campaign) return NextResponse.json({ success: false, message: "Campaign not found" }, { status: 404 });

  const reference = `DON_${Date.now()}_${crypto.randomUUID()}`;
  const auth = Buffer.from(`${process.env.MONNIFY_API_KEY}:${process.env.MONNIFY_SECRET_KEY}`).toString("base64");

  const response = await fetch(`${process.env.MONNIFY_BASE_URL}/api/v1/merchant/transactions/init-transaction`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: Number(amount),
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      paymentReference: reference,
      paymentDescription: `Donation for ${campaign.title}`,
      currencyCode: "NGN",
      contractCode: process.env.MONNIFY_CONTRACT_CODE,
      redirectUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/donate/success`,
      paymentMethods: ["CARD", "ACCOUNT_TRANSFER"],
      metadata: { campaignId, donorName: `${firstName} ${lastName}`, phone },
    }),
  });

  const data = await response.json();
  if (!data.requestSuccessful) return NextResponse.json({ success: false, message: data.responseMessage }, { status: 400 });

  // Save pending donation
  const donations = db.collection("donations");
  await donations.insertOne({
    campaignId: new ObjectId(campaignId),
    reference,
    firstName,
    lastName,
    email,
    phone,
    amount: Number(amount),
    status: "pending",
    createdAt: new Date(),
  });

  return NextResponse.json({ success: true, checkoutUrl: data.responseBody.checkoutUrl, reference });
}
