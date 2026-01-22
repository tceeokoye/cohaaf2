import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const reference = searchParams.get("reference");

    if (!reference) {
      return NextResponse.json(
        { success: false, message: "Reference is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("ngo");

    const donations = db.collection("donations");
    const campaigns = db.collection("campaigns");

    // Find the donation
    const donation = await donations.findOne({ reference });

    if (!donation) {
      return NextResponse.json({ success: false, message: "Donation not found!" }, { status: 404 });
    }

    // Find the campaign title
    const campaign = await campaigns.findOne({ _id: new ObjectId(donation.campaignId) });

    return NextResponse.json({
      success: true,
      donation: {
        firstName: donation.firstName,
        lastName: donation.lastName,
        amount: donation.amountPaid || donation.amount,
        status: donation.status,
        campaignTitle: campaign?.title || "Unknown Campaign",
      },
    });
  } catch (err) {
    console.error("Fetch donation status error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to fetch donation" },
      { status: 500 }
    );
  }
}
