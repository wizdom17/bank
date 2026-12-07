import { fetchUser } from "@/actions/user";
import ChangePasswordForm from "@/components/dashboard/change-password";
import Image from "next/image";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = async () => {
  const { user } = await fetchUser();
  return (
    <div className="flex flex-col lg:flex-row gap-y-5 gap-x-5">
      <ChangePasswordForm user={user} />
      <div className="h-[400px] sm:w-[300px] w-full shadow-lg shadow-black/10 col-span-1 rounded-lg p-8 flex flex-col items-center justify-center gap-y-5 green-gradient">
        <div className="rounded-full border-[4px] border-white">
          <Image
            src={"/user.png"}
            alt="user"
            width={130}
            height={130}
            className="object-contain"
          />
        </div>
        <p className="text-sm">Welcome!</p>
        <p className="font-sans uppercase">
          {user?.firstName} {user?.lastName}
        </p>
        <Link
          href={"/account/profile"}
          className="uppercase p-4 py-2 text-sm bg-[#424346] rounded-lg"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default Page;
