"use server";

import Link from "next/link";
import React from "react";
import { BsArrowDownCircle, BsArrowUpCircle } from "react-icons/bs";
import {
  FaClock,
  FaUserCheck,
  FaUsers,
  FaUsersSlash,
} from "react-icons/fa6";
import { RecentRegisterations } from "@/components/admin/RecentRegistration";
import { fetchAdmin, fetchTransactions, fetchUsers } from "@/actions/admin";
import RecentHistory from "@/components/admin/RecentTransactions";

export default async function Page() {
  const { user } = await fetchAdmin();
  const { transactions } = await fetchTransactions();
  const { users } = await fetchUsers();

  const totalWithdrawals = transactions?.reduce(
    (acc, trx) => (trx.type === "withdrawal" ? acc + trx.amount : acc),
    0
  );

  const totalDeposits = transactions?.reduce(
    (acc, trx) => (trx.type === "deposit" ? acc + trx.amount : acc),
    0
  );

  const pendingWithdrawals = transactions?.reduce(
    (acc, trx) =>
      trx.type === "withdrawal" && trx.status === "pending"
        ? acc + trx.amount
        : acc,
    0
  );

  const blockedUers = users?.filter((user) => user.status === "banned").length;
  const dashboardItems = [
    {
      title: "Total Users",
      icon: <FaUsers size={35} />,
      amount: users?.length,
      color: "bg-[#35449c]",
    },
    {
      title: "Active Users",
      icon: <FaUserCheck size={35} />,
      amount: users?.length,
      color: "bg-[#6862ce]",
    },
    {
      title: "Blocked Users",
      icon: <FaUsersSlash size={35} />,
      amount: blockedUers,
      color: "bg-[#F25961]",
    },
    {
      title: "Total Deposits",
      icon: <BsArrowDownCircle size={35} />,
      amount: totalDeposits,
      color: "bg-[#ffad46]",
      showDollars: true,
    },
    {
      title: "Total Withdrawals",
      icon: <BsArrowUpCircle size={35} />,
      amount: totalWithdrawals,
      color: "bg-[#F25961]",
      showDollars: true,
    },
    {
      title: "Pending Withdrawals",
      icon: <FaClock size={35} />,
      amount: pendingWithdrawals,
      color: "bg-[#ffad46]",
      showDollars: true,
    },
  ];

  function formatToDollars(amount: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6">
        {dashboardItems.map((item, index) => (
          <div
            key={index}
            className="flex p-4 shadow-md shadow-black/5 bg-white gap-x-3 justify-between rounded-md h-[90px] col-span-1"
          >
            <div
              className={`flex h-full w-[60px] text-white items-center justify-center p-2 ${item.color} rounded-md`}
            >
              {item.icon}
            </div>
            <div className="flex justify-center items-end flex-col gap-y-1">
              <p className="text-sm text-muted-400">{item.title}</p>
              {!item.showDollars ? (
                <p className="text-xl">{item?.amount}</p>
              ) : (
                <p className="text-xl">
                  {formatToDollars(item.amount as number)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-y-1 mt-10">
        <p className="text-lg">Recent Registrations</p>
        <div className="flex h-fit pt-14 relative shadow-md shadow-black/5 bg-white rounded-md p-4">
          <Link
            href={"dashboard/users"}
            className="absolute text-xs bg-muted-300 py-1.5 px-3.5 rounded-md right-5 top-5"
          >
            View All
          </Link>
          <RecentRegisterations data={users} />
        </div>
      </div>
      <div className="flex flex-col gap-y-1 mt-10">
        <p className="text-lg">Recent Transactions</p>
        <div className="flex h-fit pt-14 relative shadow-md shadow-black/5 bg-white rounded-md p-4">
          <Link
            href={"dashboard/transactions"}
            className="absolute text-xs bg-muted-300 py-1.5 px-3.5 rounded-md right-5 top-5"
          >
            View All
          </Link>
          <RecentHistory transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
