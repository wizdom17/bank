import { User } from "@/actions/user";
import { db } from "@/firebase";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { user, amount, beneficiary } = await req.json();

  try {
    // Step 3: Use OTP data to create a withdrawal transaction
    const trxId = uid(10);
    const receiverTrxId = uid(10);
    const receiverTrxDoc = doc(db, "transactions", receiverTrxId);
    const trxDoc = doc(db, "transactions", trxId);
    const userDoc = doc(db, "users", user.id);
    const beneficiaryDocQuery = query(
      collection(db, "users"),
      where("accountNumber", "==", beneficiary)
    );

    const receiverSnapshot = await getDocs(beneficiaryDocQuery);
    if (receiverSnapshot.empty) {
      return NextResponse.json(
        { success: false, message: "Receiver not found" },
        { status: 404 }
      );
    }
    const receiverDoc = receiverSnapshot.docs[0];
    const receiverData = receiverDoc.data() as User;
    const receiverRef = doc(db, "users", receiverData.id);
    await setDoc(trxDoc, {
      id: trxId,
      amount: amount,
      status: "success",
      type: "domestic transfer",
      beneficiary: beneficiary,
      userId: user.id,
      userEmail: user.email,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    await setDoc(receiverTrxDoc, {
      id: receiverTrxId,
      amount: amount,
      status: "success",
      type: "domestic transfer",
      beneficiary: beneficiary,
      userId: receiverData.id,
      userEmail: receiverData.email,
      sender: user.accountNumber,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Update user balance and total withdrawal
    await updateDoc(userDoc, {
      balance: user.balance - amount,
    });
    await updateDoc(receiverRef, {
      balance: receiverData.balance + amount,
    });

    // Revalidate cache for dashboard
    revalidatePath("/account");
    return NextResponse.json(
      { success: true, message: "Transfer successful" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error processing Transfer:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error processing Transfer",
        error: error.message,
      },
      { status: 400 }
    );
  }
}
