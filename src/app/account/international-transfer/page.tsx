import { fetchUser } from "@/actions/user";
import InternationalTransfer from "@/components/dashboard/international-transfer-form";
import React from "react";

const Page = async () => {
    const { user } = await fetchUser();
  return (
    <div>
      <InternationalTransfer user={user} />
    </div>
  );
};

export default Page;
