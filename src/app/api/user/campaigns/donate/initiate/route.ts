import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import crypto from "crypto";
import { ObjectId } from "mongodb";

export async function POST(req: NextRequest) {
  try {
    const {
      campaignId,
      firstName,
      lastName,
      email,
      phone,
      amount,
    } = await req.json();

    if (!campaignId || !firstName || !lastName || !email || !phone || !amount) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("ngo");
    const campaigns = db.collection("campaigns");
    const donations = db.collection("donations");

    const campaign = await campaigns.findOne({ _id: new ObjectId(campaignId) });

    if (!campaign) {
      return NextResponse.json(
        { success: false, message: "Campaign not found" },
        { status: 404 }
      );
    }

    const reference = crypto.randomUUID();

    // Save pending donation
    await donations.insertOne({
      campaignId,
      firstName,
      lastName,
      email,
      phone,
      amount,
      reference,
      status: "pending",
      createdAt: new Date(),
    });

    // Create Monnify transaction
    const monnifyRes = await fetch(
      "https://api.monnify.com/api/v1/merchant/transactions/init-transaction",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.MONNIFY_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          customerName: `${firstName} ${lastName}`,
          customerEmail: email,
          paymentReference: reference,
          paymentDescription: `Donation to ${campaign.title}`,
          currencyCode: "NGN",
          redirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/donation/success`,
          contractCode: process.env.MONNIFY_CONTRACT_CODE,
          paymentMethods: ["CARD", "ACCOUNT_TRANSFER"],
        }),
      }
    );

    const monnifyData = await monnifyRes.json();

    return NextResponse.json({
      success: true,
      paymentUrl: monnifyData.responseBody.checkoutUrl,
    });
  } catch (err: any) {
    console.error("Donation initiate error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to initiate donation" },
      { status: 500 }
    );
  }
}
