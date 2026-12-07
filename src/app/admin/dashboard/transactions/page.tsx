import { fetchTransactions } from "@/actions/admin";
import { TransactionTable } from "@/components/admin/transactions";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = async () => {
  const { transactions } = await fetchTransactions();
  return (
    <div>
      {transactions && <TransactionTable data={transactions} />}
    </div>
  );
};

export default Page;
