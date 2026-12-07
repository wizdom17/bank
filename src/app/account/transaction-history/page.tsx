import { fetchTransactions, fetchUser } from "@/actions/user";
import TransactionHistory from "@/components/dashboard/Transcations";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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
