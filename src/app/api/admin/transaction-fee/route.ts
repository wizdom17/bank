import { db } from "@/firebase";
import { decrypt } from "@/lib/session";
import { doc, runTransaction } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { valid, decoded } = await decrypt(req.cookies.get("token")?.value);
    if (!valid || decoded?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request data" },
        { status: 400 }
      );
    }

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
    const transactionFeeEnabled = await runTransaction(db, async (transaction) => {
      const userSnapshot = await transaction.get(userRef);
      if (!userSnapshot.exists()) {
        return null;
      }

      const enabled = userSnapshot.data().transactionFee !== true;
      transaction.update(userRef, { transactionFee: enabled });
      return enabled;
    });

    if (transactionFeeEnabled === null) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    revalidatePath("/admin/dashboard", "layout");
    return NextResponse.json(
      {
        success: true,
        message: transactionFeeEnabled
          ? "Transaction fee requirement enabled"
          : "Transaction fee requirement disabled",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Updating transaction fee requirement failed:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update transaction fee requirement" },
      { status: 500 }
    );
  }
}
