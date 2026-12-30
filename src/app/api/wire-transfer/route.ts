import { NextRequest } from "next/server";
import { getTransferResponse } from "@/lib/transfer-response";

export async function POST(req: NextRequest) {
  return getTransferResponse(req);
}
