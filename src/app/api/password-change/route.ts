import { reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { auth, db } from "@/firebase";
import { NextRequest, NextResponse } from "next/server";
import { doc, updateDoc } from "firebase/firestore";

export async function POST(req: NextRequest) {
  const { currentPassword, newPassword, user, transactionPin } =
    await req.json();
  const userAuth = auth.currentUser;
  if (!currentPassword || !newPassword || !transactionPin) {
    return NextResponse.json(
      {
        success: false,
        message:
          "current password, transaction pin and new password is required",
      },
      { status: 400 }
    );
  }
  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: "user is required",
      },
      { status: 400 }
    );
  }
  if (userAuth) {
    try {
      await reauthenticateWithCredential(userAuth, currentPassword);
      await updatePassword(userAuth, newPassword);
      const userDocRef = doc(db, "users", user.id);
      await updateDoc(userDocRef, {
        transactionPin: transactionPin,
      });
      return NextResponse.json(
        { success: true, message: "Password updated successfully" },
        { status: 200 }
      );
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error },
        { status: 400 }
      );
    }
  } else {
    return NextResponse.json(
      { success: false, message: "user is required" },
      { status: 400 }
    );
  }
}
