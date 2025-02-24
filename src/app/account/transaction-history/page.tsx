import { fetchTransactions, fetchUser } from "@/actions/user";
import TransactionHistory from "@/components/dashboard/Transcations";
import React from "react";

const Page = async () => {
  const { transactions } = await fetchTransactions();
  const { user } = await fetchUser();
  return (
    <div>
      <TransactionHistory user={user} transactions={transactions} />
    </div>
  );
};

export default Page;
