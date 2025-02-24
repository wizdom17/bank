import { db } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { user } = await req.json();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Invalid request data" },
      { status: 401 }
    );
  }

  const userDocRef = doc(db, "users", user.id);
  const newStatus = user.status === "active" ? "banned" : "active";

  try {
    await updateDoc(userDocRef, { status: newStatus });
    revalidatePath("/admin/dashboard", "layout");

    return NextResponse.json(
      { success: true, message: `${newStatus === "banned" ? "Banned" : "Unbanned"} successfully` },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message, errorCode: error.code },
      { status: 401 }
    );
  }
}
