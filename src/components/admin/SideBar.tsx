"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";
import { FaLock } from "react-icons/fa6";
import { RiFileHistoryLine } from "react-icons/ri";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { MdContactPhone } from "react-icons/md";
import axios from "axios";
import toast from "react-hot-toast";
import { IoIosClose } from "react-icons/io";
import { LiaUsersCogSolid } from "react-icons/lia";

type SidebarItem = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

const sidebarItems: SidebarItem[] = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    title: "Manage Users",
    href: "/admin/dashboard/users",
    icon: <LiaUsersCogSolid size={20} />,
  },
  {
    title: "Trasnsactions",
    href: "/admin/dashboard/transactions",
    icon: <RiFileHistoryLine size={20} />,
  },
  {
    title: "Contact Us",
    href: "/admin/dashboard/contact-us",
    icon: <MdContactPhone size={20} />,
  },
  {
    title: "Log Out",
    href: "#",
    icon: <FaLock size={20} />,
  },
];

const Sidebar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const storedState = localStorage.getItem("sidebarOpen");
    if (storedState !== null) {
      setOpen(JSON.parse(storedState));
    }
  }, []);

  // Listen for storage changes (to sync with Header or other components)
  useEffect(() => {
    const handleStorageChange = () => {
      const storedState = localStorage.getItem("sidebarOpen");
      setOpen(storedState === "true");
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const closeSidebar = () => {
    setOpen(false); // Updates state immediately
    localStorage.setItem("sidebarOpen", JSON.stringify(false));
    window.dispatchEvent(new Event("storage")); // Notify other components
  };

  const handleLogout = async () => {
    try {
      const res = await axios.post("/api/auth/logout");
      if (res.status === 200) {
        window.location.href = "/admin/login";
      }
    } catch (error) {
      console.log(error);
      toast.error("An Error Occured!");
    }
  };
  return (
    <div
      style={{ zIndex: 3 }}
      className={`flex fixed lg:relative h-screen pb-20 w-[230px] ${
        open ? "left-[0%]" : " lg:left-[0%]"
      } left-[-100%] transition-all duration-500 pt-8 flex-col bg-[#122f3b] text-white`}
    >
      <div className="absolute lg:hidden block bg-[#122f3b] p-1 text-light z-50 top-[7px] -right-9">
        <IoIosClose size={35} onClick={closeSidebar} />
      </div>
      <Link href={"/account/dashboard"} className="w-full px-4">
        <Image
          src={"/logo_dark.png"}
          alt="logo"
          width={250}
          height={100}
          className="object-contain"
        />
      </Link>
      <nav className="flex-1 overflow-y-auto  pt-8 scroll-touch scroll-smooth">
        <ul className="space-y-3">
          {sidebarItems.map((item) => (
            <li key={item.title}>
              <Link
                onClick={() => {
                  if (item.title === "Log Out") {
                    handleLogout();
                  }
                  closeSidebar();
                }}
                href={item.href}
              >
                <Button
                  variant="ghost"
                  className={`w-full hover:text-light rounded-none sidebar-items justify-start font-normal ${
                    item.href === pathname ? "bg-muted-300 dark:text-light" : ""
                  }`}
                >
                  {item.icon}
                  <span className="ml-4 text-sm">{item.title}</span>
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
