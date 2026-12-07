import VerificationPage from "@/components/dashboard/verify-imf";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = () => {
  return (
    <div>
      <VerificationPage />
    </div>
  );
};

export default Page;
