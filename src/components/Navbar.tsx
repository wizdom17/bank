"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, LogIn } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Hamburger from "hamburger-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ's" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
];
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed bg-white top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto px-4 sm:px-4">
        <div className="flex items-center justify-between md:h-20 h-14">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src={"/logo_s.png"}
                alt="logo"
                width={320}
                height={180}
                className="object-contain"
              />
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map(({ href, label }) => (
                <Link
                  key={`${href}${label}`}
                  href={href}
                  className={`${
                    pathname === href ? "text-orange-400" : "text-[#0b2154]"
                  }  hover:text-orange-500 transition-colors duration-300 px-3 py-2 rounded-md font-medium`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <div className="flex gap-x-3">
              <div className="flex cursor-pointer items-center justify-center gap-x-2">
                <Image
                  src={"/uk-flag.png"}
                  alt="english flag"
                  height={25}
                  width={25}
                  className="object-contain"
                />
                <p>English</p>
                <ChevronDown size={15} />
              </div>
              <Link
                href="/auth/login"
                className="ml-4 px-3 py-2 flex w-[100px] h-full items-center justify-center gap-x-2 rounded-md font-medium text-white bg-[#2068ed]"
              >
                <LogIn />
                <p>Login</p>
              </Link>
            </div>
          </div>
          <div className="md:hidden block">
            <Hamburger
              color="#000"
              size={25}
              toggled={isOpen}
              onToggle={(e) => setIsOpen(e)}
            />
          </div>
        </div>
      </div>
      <div
        className={`md:hidden overflow-hidden pb-2 transition-all duration-300 ${
          isOpen ? "max-h-[450px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pt-2 space-y-1 flex flex-col">
          {links.map(({ href, label }) => (
            <Link
              onClick={() => setIsOpen(false)}
              key={`${href}${label}`}
              href={href}
              className={`${
                pathname === href ? "text-orange-400" : "text-[#0b2154]"
              } hover:text-orange-500 transition-colors duration-300 px-5 py-3 border-b border-slate-400 font-medium`}
            >
              {label}
            </Link>
          ))}
          <Link
            onClick={() => setIsOpen(false)}
            href={"/auth/register"}
            className={`${"text-[#0b2154]"} hover:text-orange-500 transition-colors duration-300 px-5 py-3 border-b border-slate-400 font-medium`}
          >
            Register
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            href="/auth/login"
            className="ml-4 px-3 mt-3 py-2 flex w-[100px] h-full items-center justify-center gap-x-2 rounded-md font-medium text-white bg-[#2068ed]"
          >
            <LogIn />
            <p>Login</p>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
