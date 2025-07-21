"use server";
import React from "react";
import { fetchTransactionById } from "@/actions/user";
import TransactionPreview from "@/components/admin/transaction-details";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const trxid = (await params).id;
  const { transaction } = await fetchTransactionById(trxid);

  return <>{transaction && <TransactionPreview transaction={transaction}  />}</>;
};

export default Page;
