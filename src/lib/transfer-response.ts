import "server-only";

import { doc, getDoc } from "firebase/firestore";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/firebase";
import { decrypt } from "@/lib/session";

const feeRequiredMessage =
  "Transaction fee required.";

export async function getTransferResponse(req: NextRequest) {
  const { valid, decoded } = await decrypt(req.cookies.get("token")?.value);
  if (!valid || typeof decoded?.userId !== "string" || decoded.role === "admin") {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const userSnapshot = await getDoc(doc(db, "users", decoded.userId));
    if (!userSnapshot.exists()) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    if (userSnapshot.data().transactionFee === true) {
      return NextResponse.json(
        { success: false, message: feeRequiredMessage },
        { status: 402 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Transfer processing is not available yet.",
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("Checking transfer requirements failed:", error);
    return NextResponse.json(
      { success: false, message: "Unable to process this transfer right now." },
      { status: 500 }
    );
  }
}
