import { fetchTransactions } from "@/actions/admin";
import RecentHistory from "@/components/admin/RecentTransactions";
import React from "react";

const Page = async () => {
  const { transactions } = await fetchTransactions();
  return (
    <div>
      <RecentHistory transactions={transactions} />
    </div>
  );
};

export default Page;
