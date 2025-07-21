import { fetchTransactions } from "@/actions/admin";
import { TransactionTable } from "@/components/admin/transactions";
import React from "react";

const Page = async () => {
  const { transactions } = await fetchTransactions();
  return (
    <div>
      {transactions && <TransactionTable data={transactions} />}
    </div>
  );
};

export default Page;
