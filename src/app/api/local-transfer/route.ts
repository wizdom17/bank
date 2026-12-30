import { NextResponse } from "next/server";

const feeRequiredMessage =
  "A transaction fee is required to process this transfer.";

export async function POST() {
  return NextResponse.json(
    { success: false, message: feeRequiredMessage },
    { status: 402 }
  );
}
