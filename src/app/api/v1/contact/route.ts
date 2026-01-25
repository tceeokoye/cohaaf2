import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import clientPromise from "@/lib/db"; // MongoDB client

// allowed origins for CORS
const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "https://www.cohaaf.org",
  "https://cohaaf2.vercel.app",
];

export async function POST(req: NextRequest) {
  try {
    /* ================= CORS ================= */
    const origin = req.headers.get("origin");
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return NextResponse.json(
        { success: false, message: "CORS policy: Origin not allowed" },
        { status: 403 },
      );
    }

    const data = await req.json();
    console.log("Contact form data:", data);

    // --- Save to MongoDB ---
    const client = await clientPromise;
    const db = client.db("ngo");
    const collection = db.collection("contacts");

    const messageDoc = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      type: data.type || "general",
      createdAt: new Date(),
    };

    await collection.insertOne(messageDoc);
    console.log("Message saved to MongoDB");

    // --- Send Email via ZeptoMail ---
    const transporter = nodemailer.createTransport({
      host: "smtp.zeptomail.com",
      port: 587, // 465 for SSL
      secure: false,
      auth: {
        user: process.env.ZEPTOMAIL_USER,
        pass: process.env.ZEPTOMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"COHAAF" <noreply@cohaaf.org>`,
      to: "support@cohaaf.org", // where you want to receive messages
      replyTo: data.email,
      subject: `Contact Us - ${data.subject}`,
      html: `
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Subject:</strong> ${data.subject}</p>
        <p><strong>Message:</strong> ${data.message}</p>
        <p><em>Saved to Data base</em></p>
      `,
    });

    console.log("Email sent successfully via ZeptoMail!");
    return NextResponse.json({
      success: true,
      message: "Message saved and email sent!",
    });
  } catch (err: any) {
    console.error("Error in /api/v1/contact:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
