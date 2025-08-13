import { db } from "@/firebase";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { amount, user, bank, accountType, accountNumber } = await req.json();

  if (!amount || !user || !bank || !accountType || !accountNumber) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 400 }
    );
  }

  try {
    const trxId = uid(10);
    const trxDoc = doc(db, "transactions", trxId);
    const userDoc = doc(db, "users", user.id);

    await setDoc(trxDoc, {
      id: trxId,
      amount: Number(amount),
      status: "pending",
      type: "local_transfer",
      beneficiary: accountNumber,
      userId: user.id,
      userEmail: user.email,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      bank,
      accountType,
      accountNumber,
    });

    // Update user balance
    await updateDoc(userDoc, {
      total_withdrawal: (user.total_withdrawal || 0) + Number(amount),
      balance: (user.balance || 0) - Number(amount),
    });

    // Revalidate cache for dashboard
    revalidatePath("/account");

    return NextResponse.json(
      { success: true, message: "Withdrawal successful" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error processing withdrawal:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error processing withdrawal",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
