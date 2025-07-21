import { db } from "@/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { id, action } = await req.json();

    if (!id || !["accept", "decline"].includes(action)) {
      return NextResponse.json(
        { success: false, message: "Invalid input" },
        { status: 400 }
      );
    }

    const trxRef = doc(db, "transactions", id);
    const trxSnap = await getDoc(trxRef);

    if (!trxSnap.exists()) {
      return NextResponse.json(
        { success: false, message: "Transaction not found" },
        { status: 404 }
      );
    }

    const transaction = trxSnap.data();
    const userRef = doc(db, "users", transaction.userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Only pending/processing can be updated
    if (["success", "declined"].includes(transaction.status)) {
      return NextResponse.json(
        { success: false, message: "Transaction already finalized" },
        { status: 409 }
      );
    }

    const now = Date.now();

    if (action === "accept") {
      const newBalance = userSnap.data().balance + transaction.amount;
      await updateDoc(userRef, { balance: newBalance });
      await updateDoc(trxRef, {
        status: "successfull",
        updatedAt: now,
      });
    } else if (action === "decline") {
      await updateDoc(trxRef, {
        status: "declined",
        updatedAt: now,
      });
    }

    revalidatePath("/admin/dashboard", "layout");

    return NextResponse.json(
      { success: true, message: `Transaction ${action}ed successfully.` },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Transaction processing error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
