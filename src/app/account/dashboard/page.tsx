import { fetchTransactions, fetchUser } from "@/actions/user";
import RecentHistory from "@/components/dashboard/RecentHistory";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BsPerson } from "react-icons/bs";
import { LiaFileInvoiceSolid } from "react-icons/lia";
import { IoNotifications } from "react-icons/io5";
import {
  MdOutlineAccountBalanceWallet,
  MdOutlineCurrencyExchange,
} from "react-icons/md";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const page = async () => {
  const { user } = await fetchUser();
  const { transactions } = await fetchTransactions();
  return (
    <div>
      <div className="grid gap-8 xl:grid-cols-4 md:grid-cols-2 grid-cols-1">
        <div className="h-24 p-3 green-gradient rounded-lg shadow-lg shadow-black/10 flex items-center justify-between">
          <BsPerson size={60} />
          <div className="flex flex-col gap-y-2 items-end">
            <p className="text-sm">Account Number</p>
            <p className="text-2xl font-medium font-sans">
              {user?.accountNumber}
            </p>
          </div>
        </div>
        <div className="h-24 p-3 grey-gradient rounded-lg shadow-lg shadow-black/10 flex items-center justify-between">
          <LiaFileInvoiceSolid size={60} />
          <div className="flex flex-col gap-y-2 items-end">
            <p className="text-sm">Account Type</p>
            <p className="text-2xl font-medium font-sans">
              {user?.accountType}
            </p>
          </div>
        </div>
        <div className="h-24 p-3 green-gradient rounded-lg shadow-lg shadow-black/10 flex items-center justify-between">
          <MdOutlineAccountBalanceWallet size={60} />
          <div className="flex flex-col gap-y-2 items-end">
            <p className="text-sm">Account Balance</p>
            <p className="text-2xl font-medium font-sans">
              $ {user?.balance.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="h-24 p-3 grey-gradient rounded-lg shadow-lg shadow-black/10 flex items-center justify-between">
          <MdOutlineCurrencyExchange size={60} />
          <div className="flex flex-col gap-y-2 items-end">
            <p className="text-sm">Account Currency</p>
            <p className="text-2xl font-medium font-sans">{user?.currency}</p>
          </div>
        </div>
      </div>
      <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8 mt-10">
        <div className="h-[400px] shadow-lg shadow-black/10 col-span-1 rounded-lg p-8 flex flex-col items-center justify-center gap-y-5 green-gradient">
          <div className="rounded-full border-[4px] border-white">
            <Image
              src={user?.passportUrl || "/user.png"}
              alt="user"
              width={130}
              height={130}
              className="object-contain rounded-[inherit]"
            />
          </div>
          <p className="text-sm">Welcome!</p>
          <p className="font-sans uppercase text-center">
            {user?.firstName} {user?.lastName}
          </p>
          <Link
            href={"/account/profile"}
            className="uppercase p-4 py-2 text-sm bg-[#424346] rounded-lg"
          >
            View Profile
          </Link>
        </div>
        <div className="h-[400px] shadow-lg shadow-black/10 col-span-1 rounded-lg p-8 flex flex-col items-center gap-y-8 green-gradient">
          <IoNotifications size={50} />
          <p className="text-sm">Notification</p>
          <p className="text-xs text-center">No Notifications Yet!</p>
        </div>
        <div className="h-[400px] md:col-span-2 col-span-1 rounded-lg bg-white shadow-lg shadow-black/10">
          <img
            src="/Webp.net-gifmaker.gif"
            alt="gif"
            width={"100%"}
            height={"100%"}
          />
        </div>
      </div>
      <RecentHistory user={user} transactions={transactions} />
    </div>
  );
};

export default page;
