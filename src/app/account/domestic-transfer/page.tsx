import { fetchUser } from "@/actions/user";
import DomesticTransfer from "@/components/dashboard/DomesticTransfer";
import React from "react";

const Page = async () => {
  const { user } = await fetchUser();
  return (
    <div>
      <DomesticTransfer user={user} />
    </div>
  );
};

export default Page;
