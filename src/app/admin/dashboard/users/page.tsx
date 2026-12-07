import { fetchUsers } from "@/actions/admin";
import { UsersTable } from "@/components/admin/UsersTable";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = async () => {
  const { users } = await fetchUsers();

  return (
    <div className="h-[73vh]">
      <h1 className="text-xl font-semibold">Manage Users</h1>
      <div className="h-fit mt-5 w-full rounded-md bg-white shadow-lg shadow-black/10">
        {users && <UsersTable data={users} />}
      </div>
    </div>
  );
};

export default Page;
