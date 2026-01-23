import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import cloudinary from "@/lib/cloudinary";
import jwt from "jsonwebtoken";

// allowed origins for CORS
const ALLOWED_ORIGINS = ["http://localhost:3000", "https://www.cohaaf.org/", "https://cohaaf2.vercel.app"];

export async function POST(req: NextRequest) {
  try {
    /* ================= CORS ================= */
    const origin = req.headers.get("origin");
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return NextResponse.json(
        { success: false, error: "CORS_ORIGIN_BLOCKED", message: "Origin not allowed", origin },
        { status: 403 },
      );
    }

    /* ================= AUTH ================= */
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return NextResponse.json(
        { success: false, error: "NO_TOKEN", message: "Authorization token missing" },
        { status: 401 },
      );
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET!);
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: "INVALID_TOKEN", message: err.message },
        { status: 401 },
      );
    }

    /* ================= PARSE BODY ================= */
    let body: any;
    try {
      body = await req.json();
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: "INVALID_JSON", message: "Request body is not valid JSON" },
        { status: 400 },
      );
    }

    /* ================= VALIDATION ================= */
    const requiredFields = [
      "title",
      "description",
      "amount",
      "startDate",
      "endDate",
      "imageBase64",
      "category",
    ];

    const missingFields = requiredFields.filter((f) => !body[f]);

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "MISSING_FIELDS",
          message: "Some fields are missing",
          missingFields,
        },
        { status: 400 },
      );
    }

    const { title, description, amount, startDate, endDate, imageBase64, category } = body;

    /* ================= CATEGORY CHECK ================= */
    const ALLOWED_CATEGORIES = [
      "Education",
      "Community",
      "Elderly",
      "Empowerment",
      "Children",
      "Healthcare",
      "Infrastructure",
      "Events",
      "Others",
      "Food",
    ];

    if (!ALLOWED_CATEGORIES.includes(category.trim())) {
      return NextResponse.json(
        {
          success: false,
          error: "INVALID_CATEGORY",
          message: `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`,
        },
        { status: 400 },
      );
    }

    /* ================= CLOUDINARY UPLOAD ================= */
    let uploadResponse;
    try {
      uploadResponse = await cloudinary.uploader.upload(imageBase64, {
        folder: "campaigns",
        resource_type: "image",
      });
    } catch (err: any) {
      console.error("Cloudinary Error:", err);
      return NextResponse.json(
        {
          success: false,
          error: "CLOUDINARY_UPLOAD_FAILED",
          message: err.message,
        },
        { status: 500 },
      );
    }

    /* ================= DATABASE SAVE ================= */
    let client: any;
    try {
      client = await clientPromise;
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: "DB_CONNECTION_FAILED", message: err.message },
        { status: 500 },
      );
    }

    try {
      const db = client.db("ngo");
      const collection = db.collection("campaigns");

      const campaign = {
        title,
        description,
        category,
        status: "inprogress",
        amount: Number(amount),
        donatedAmount: 0,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        imageUrl: uploadResponse.secure_url,
        volunteers: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await collection.insertOne(campaign);
      const createdCampaign = await collection.findOne({ _id: result.insertedId });

      return NextResponse.json({
        success: true,
        message: "Campaign created successfully",
        campaign: createdCampaign,
      });
    } catch (err: any) {
      console.error("MongoDB Error:", err);
      return NextResponse.json(
        { success: false, error: "DB_INSERT_FAILED", message: err.message },
        { status: 500 },
      );
    }

  } catch (err: any) {
    console.error("UNKNOWN SERVER ERROR:", err);
    return NextResponse.json(
      { success: false, error: "UNKNOWN_SERVER_ERROR", message: err.message },
      { status: 500 },
    );
  }
}
