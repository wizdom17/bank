"use client";
import React, { useEffect, useState } from "react";
import GoogleTranslate from "../GoogleTranslator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { User } from "@/actions/user";

const Header = ({ user }: { user: User | undefined }) => {
  const [open, setOpen] = useState(false);

  const toggleSidebar = () => {
    localStorage.setItem("sidebarOpen", JSON.stringify(true));
    window.dispatchEvent(new Event("storage")); // Force other components to re-check localStorage
  };

  const handleLogout = async () => {
    try {
      const res = await axios.post("/api/auth/logout");
      if ((res.status = 200)) {
        window.location.href === "/auth/login";
      }
    } catch (error) {
      console.log(error);
      toast.error("An Error Occured!");
    }
  };
  return (
    <div className="h-24 w-full mt-4 p-5 md:px-10 px-3 bg-white shadow-lg shadow-black/5 flex items-center justify-between">
      <GoogleTranslate />
      <div className="flex items-center">
        <Image
          src={"/logo_s.png"}
          alt="logo"
          width={250}
          height={100}
          className="object-contain block lg:hidden"
        />
        <MenuIcon className="block lg:hidden ml-5" size={35} onClick={toggleSidebar} />
      </div>

      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <div className="flex cursor-pointer gap-x-3 bg-white hover:bg-white text-slate-700">
            <div className="lg:flex text-slate-400 hidden items-center justify-center gap-x-1">
              <p>
                {user?.firstName} {user?.lastName}
              </p>
              <ChevronDown size={15} />
            </div>
            <div className="p-1 border-[2px] rounded-full border-[#07a7e3]">
              <Image
                src={user?.passportUrl || "/user.png"}
                alt="user"
                width={35}
                height={35}
                className="object-contain rounded-full"
              />
            </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel onClick={() => setOpen(false)}>
            My Account
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => setOpen(false)}>
              <Link className="w-full" href={"/account/profile"}>
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setOpen(false)}>
              <Link className="w-full" href={"/account/contact-us"}>
                Contact
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setOpen(false)}>
              <Link className="w-full" href={"/account/account-settings"}>
                Settings
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Header;
