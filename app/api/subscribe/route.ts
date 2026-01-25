import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendWelcomeEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Check if already subscribed
    const existingSubscriber = await prisma.subscriber.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingSubscriber) {
      return NextResponse.json(
        { error: "You're already on the list!" },
        { status: 409 }
      );
    }

    // Create subscriber
    const subscriber = await prisma.subscriber.create({
      data: {
        email: email.toLowerCase(),
      },
    });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(email.toLowerCase())
      .then((sent) => {
        if (sent) {
          // Update welcomeSent flag
          prisma.subscriber.update({
            where: { id: subscriber.id },
            data: { welcomeSent: true },
          }).catch(console.error);
        }
      })
      .catch(console.error);

    return NextResponse.json(
      { message: "Successfully subscribed!", id: subscriber.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
