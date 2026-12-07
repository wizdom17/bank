import { fetchUser } from "@/actions/user";
import InternationalTransfer from "@/components/dashboard/international-transfer-form";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = async () => {
    const { user } = await fetchUser();
  return (
    <div>
      <InternationalTransfer user={user} />
    </div>
  );
};

export default Page;
