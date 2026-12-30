"use client";
import React, { useState } from "react";
import { LuSquareCheckBig, LuWallet } from "react-icons/lu";
import { TiCancel } from "react-icons/ti";
import { Button } from "@/components/ui/button";
import moment from "moment";
import Image from "next/image";
import { IoMdAddCircleOutline } from "react-icons/io";
import {
  LucideMinusCircle,
  Mail,
} from "lucide-react";
import { BsPerson } from "react-icons/bs";
import { User } from "@/actions/user";
import TopUp from "./TopUp";
import WithdrawModal from "./withdrawModal";
import BanModal from "./Ban";
import MailModal from "./MailModal";
import AddTax from "./AddTax";
import TransactionFee from "./TransactionFee";

const UserProfile = ({ user }: { user: User }) => {
  const dashboardItems = [
    {
      title: "Account balance",
      icon: <LuWallet size={20} />,
      amount: user?.balance,
      color: "bg-[#35449c]",
    },
    {
      title: "Account Type",
      icon: <LuSquareCheckBig size={20} />,
      amount: user?.accountType,
      color: "bg-[#35449c]",
    },
    {
      title: "Account Number",
      icon: <BsPerson size={20} />,
      amount: user?.accountNumber,
      color: "bg-[#35449c]",
    },
  ];
  function formatToDollars(amount: number) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }
  const [openTopUp, setOpenTopUp] = useState(false);
  const [openWithdraw, setOpenWithdraw] = useState(false);
  const [openBan, setOpenBan] = useState(false);
  const [openMail, setOpenMail] = useState(false);
  const [openAddTax, setOpenAddTax] = useState(false);
  const [openTransactionFee, setOpenTransactionFee] = useState(false);
  return (
    <div className="flex flex-col-reverse lg:flex-row h-fit gap-x-8">
      <div className="h-fit w-full bg-white shadow-lg shadow-black/10 pb-5 mt-5 lg:mt-0 rounded-md p-3 lg:w-[70%]">
        <div className="grid h-fit w-full gap-7 grid-cols-1 md:grid-cols-3">
          {dashboardItems.map((item, index) => (
            <div
              key={index}
              className="flex p-4 bg-muted gap-x-3 items-center justify-between rounded-md h-[90px] col-span-1"
            >
              <div
                className={`flex size-fit items-center justify-center p-2 ${item.color} text-white rounded-md`}
              >
                {item.icon}
              </div>
              <div className="flex justify-center sm:items-end flex-col gap-y-1">
                <p className="text-sm text-muted-400">{item.title}</p>
                {item.title === "Account balance" ? (
                  <p className="">{formatToDollars(item.amount as number)}</p>
                ) : (
                  <p className="">{item.amount}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="h-fit px-3 mt-10 w-full grid md:grid-cols-2 grid-cols-1 gap-7">
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400">Fiirstname</p>
            <p className="">{user?.firstName}</p>
          </div>
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400">Lastname</p>
            <p className="">{user?.lastName}</p>
          </div>
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400 ">Email Address</p>
            <p className="font-semibold text-wrap">{user?.email}</p>
          </div>
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400">Phone Number</p>
            <p className="font-semibold">{user?.phoneNumber}</p>
          </div>
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400">Country</p>
            <p className="">{user?.nationality}</p>
          </div>
          <div className="flex flex-col col-span-1 gap-y-1">
            <p className="text-muted-400">Created At </p>
            <p className="">
              {moment(user?.createdAt).format("MMMM Do YYYY, h:mm a")}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col p-4 w-full md:mb-5 lg:w-[350px] h-fit bg-white shadow-lg shadow-black/10 rounded-md">
        <div className="flex text-muted-400 w-full items-center justify-center flex-col gap-y-6">
          <Image
            src="/user.png"
            alt="profile"
            width={80}
            height={80}
            className="rounded-full object-contain mt-4"
          />
          <div className="flex-col items-center justify-center flex gap-y-1">
            <p>{user?.firstName}</p>
            <p className="text-xs">{user?.email}</p>
            <div
              className={`flex size-fit px-3 py-1 mt-2 text-xs text-light rounded-full ${
                user.status === "active" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              {user?.status}
            </div>
          </div>
          <Button disabled className="w-full bg-indigo-500 hover:bg-indigo-500">
            Update Avatar
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-5 mt-9">
          <Button
            onClick={() => setOpenTopUp(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#35449C] hover:bg-[#35449C]"
          >
            <IoMdAddCircleOutline size={20} />
            <p>Top up</p>
          </Button>
          <Button
            onClick={() => setOpenWithdraw(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#35449C] hover:bg-[#35449C]"
          >
            <LucideMinusCircle size={20} />
            <p>Withdraw</p>
          </Button>
          <Button
            onClick={() => setOpenBan(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#35449C] hover:bg-[#35449C]"
          >
            <TiCancel size={20} />
            <p>{user.status === "active" ? "Ban" : "Unban"}</p>
          </Button>
          <Button
            onClick={() => setOpenAddTax(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#35449C] hover:bg-[#35449C]"
          >
            <LuSquareCheckBig size={20} />
            <p>{user.tax === true ? "Remove tax" : "Add tax"}</p>
          </Button>
          <Button
            onClick={() => setOpenTransactionFee(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#35449C] hover:bg-[#35449C]"
          >
            <LuSquareCheckBig size={20} />
            <p>
              {user.transactionFee === true
                ? "Disable fee error"
                : "Enable fee error"}
            </p>
          </Button>
          <Button
            onClick={() => setOpenMail(true)}
            className="col-span-1 flex items-center justify-center gap-x-2 bg-[#1d3557] hover:bg-[#1d3557]"
          >
            <Mail size={20} />
            <p>Send mail</p>
          </Button>
        </div>
        <TopUp open={openTopUp} user={user} setOpen={setOpenTopUp} />
        <WithdrawModal
          open={openWithdraw}
          user={user}
          setOpen={setOpenWithdraw}
        />
        <BanModal open={openBan} user={user} setOpen={setOpenBan} />
        <MailModal open={openMail} user={user} setOpen={setOpenMail} />
        <AddTax open={openAddTax} user={user} setOpen={setOpenAddTax} />
        <TransactionFee
          open={openTransactionFee}
          user={user}
          setOpen={setOpenTransactionFee}
        />
      </div>
    </div>
  );
};

export default UserProfile;
