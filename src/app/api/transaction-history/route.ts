import { db } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { amount, user, bank, accountType, accountNumber, createdAt } = await req.json();

  if (!amount || !user || !bank || !accountType || !accountNumber ) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 400 }
    );
  }

  try {
    const trxId = uid(10);
    const trxDoc = doc(db, "transactions", trxId);

    await setDoc(trxDoc, {
      id: trxId,
      amount,
      status: "successfull",
      type: "local_transfer",
      beneficiary: accountNumber,
      userId: user.id,
      userEmail: user.email,
      createdAt: createdAt,
      updatedAt: createdAt,
      bank,
      accountType,
      accountNumber,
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
      { success: false, message: "Error processing withdrawal", error: error.message },
      { status: 500 }
    );
  }
}
