import { fetchUser } from "@/actions/user";
import LocalTransfer from "@/components/dashboard/local-transfer-form";
import React from "react";

const Page = async () => {
  const { user } = await fetchUser();
  return (
    <div>
      <LocalTransfer user={user} />
    </div>
  );
};

export default Page;
