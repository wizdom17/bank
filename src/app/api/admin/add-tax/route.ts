import { db } from "@/firebase";
import { doc, runTransaction } from "firebase/firestore";
import { decrypt } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    const { valid, decoded } = await decrypt(token);
    if (!valid || decoded?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body: unknown = await req.json();
    if (
      !body ||
      typeof body !== "object" ||
      !("userId" in body) ||
      typeof body.userId !== "string" ||
      !body.userId.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request data" },
        { status: 400 }
      );
    }

    const userRef = doc(db, "users", body.userId);
    const taxAdded = await runTransaction(db, async (transaction) => {
      const userSnapshot = await transaction.get(userRef);
      if (!userSnapshot.exists()) {
        return null;
      }

      const nextTaxStatus = userSnapshot.data().tax !== true;
      transaction.update(userRef, { tax: nextTaxStatus });
      return nextTaxStatus;
    });

    if (taxAdded === null) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    revalidatePath("/admin/dashboard", "layout");

    return NextResponse.json(
      {
        success: true,
        message: taxAdded
          ? "Tax added successfully"
          : "Tax removed successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Adding user tax failed:", error);
    return NextResponse.json(
      { success: false, message: "Failed to add tax" },
      { status: 500 }
    );
  }
}
