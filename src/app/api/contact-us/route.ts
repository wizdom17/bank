import { db } from "@/firebase";
import {
  doc,
  setDoc,
} from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { subject, message, user } = await req.json();

  if (!user || !subject || !message) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 400 }
    );
  }

  try {
    const contactId = uid(10);
    const contactDoc = doc(db, "messages", contactId);

    await setDoc(contactDoc, {
      id: contactId,
      name: user.firstName,
      subject: subject,
      message: message,
      email: user.email,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Revalidate cache for dashboard
    revalidatePath("/account");
    return NextResponse.json(
      { success: true, message: "message sent successful" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error sending message:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error processing message",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
