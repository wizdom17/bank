import { db } from "@/firebase";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { uid } from "uid";

export async function POST(req: NextRequest) {
  const { amount, user } = await req.json();
  if (amount && user) {
    try {
      const trxId = uid(10);
      const trxDoc = doc(db, "transactions", trxId);
      await setDoc(trxDoc, {
        id: trxId,
        amount: amount,
        status: "successfull",
        type: "local_transfer",
        userId: user.id,
        userEmail: user.email,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      await updateDoc(doc(db, "users", user.id), {
        balance: user.balance - amount,
      });
      revalidatePath("/admin/dashboard", "layout");
      const response = NextResponse.json(
        { success: true, message: "Deposit successful" },
        { status: 200 }
      );
      return response;
    } catch (error: any) {
      return NextResponse.json(
        { success: false, message: error.message, errorCode: error.code },
        { status: 401 }
      );
    }
  } else {
    return NextResponse.json(
      { success: false, message: "invalid request data" },
      { status: 401 }
    );
  }
}
