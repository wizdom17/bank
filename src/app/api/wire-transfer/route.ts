import { db } from "@/firebase";
import { doc, setDoc, updateDoc, query, collection, where, getDocs, deleteDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { otp, user } = await req.json();

  if (!otp || !user) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 400 }
    );
  }

  try {
    // Step 1: Query the `otp` collection for a matching OTP
    const otpQuery = query(collection(db, "otp"), where("otp", "==", otp), where("userId", "==", user.id));
    const otpSnapshot = await getDocs(otpQuery);

    if (otpSnapshot.empty) {
      return NextResponse.json(
        { success: false, message: "Invalid OTP or OTP not found" },
        { status: 404 }
      );
    }

    // Assuming there's only one document per OTP for a user
    const otpDoc = otpSnapshot.docs[0];
    const otpData = otpDoc.data();

    // Step 2: Check if OTP has expired
    if (Date.now() > otpData.expiresAt) {
      return NextResponse.json(
        { success: false, message: "OTP expired" },
        { status: 401 }
      );
    }

    // Step 3: Use OTP data to create a withdrawal transaction
    const trxId = uid(10);
    const trxDoc = doc(db, "transactions", trxId);
    const userDoc = doc(db, "users", user.id);

    await setDoc(trxDoc, {
      id: trxId,
      amount: otpData.amount,
      status: "pending",
      paymentMethod: otpData.paymentMethod,
      type: "withdrawal",
      address: otpData.address,
      userId: otpData.userId,
      userEmail: user.email,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Update user balance and total withdrawal
    await updateDoc(userDoc, {
      balance: user.balance - otpData.amount,
      total_withdrawal: (user.total_withdrawal || 0) + otpData.amount,
    });

    // Optional: Delete the OTP document after use
    await deleteDoc(doc(db, "otp", otpDoc.id));

    // Revalidate cache for dashboard
    revalidatePath('/dashboard');

    return NextResponse.json(
      { success: true, message: "Withdrawal successful" },
      { status: 200 }
    );
  } catch (error:any) {
    console.error("Error processing withdrawal:", error);
    return NextResponse.json(
      { success: false, message: "Error processing withdrawal", error: error.message },
      { status: 500 }
    );
  }
}
