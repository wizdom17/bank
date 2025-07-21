import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="md:p-20 py-12 px-3 pb-20 font-sans text-white relative bg-[#0b2154]">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Link href="/" className="w-[200px]">
            <Image
              src={"/logo_dark.png"}
              alt="logo"
              width={200}
              height={150}
              className="object-contain"
            />
          </Link>
          <p className="mt-10 text-sm">
            Save and spend with peace of mind, knowing your Serica Capital Funds Savings accounts are FDIC-insured.
          </p>
        </div>
        <div className="lg:col-span-1 grid gap-y-3">
          <h1 className="font-semibold text-xl">Support</h1>
          <Link href={"/faq"}>FAQ's</Link>
          <Link href={"/faq"}>Privacy</Link>
          <Link href={"/faq"}>Terms</Link>
          <Link href={"/faq"}>Contact</Link>
        </div>
        <div className="lg:col-span-1">
          <h1 className="font-semibold text-xl">Company</h1>
          <Link href={"/faq"} className="mt-5">
            About
          </Link>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-y-3">
          <h1 className="font-semibold text-xl">Contact Details</h1>
          <p className="text-sm">
            Location: <span>1470 S Washington St, North Attleboro MA 2760</span>
          </p>
          <p className="text-sm">
            Email: <span>support@bancocredi.com</span>
          </p>
        </div>
      </div>
      <div className="absolute bottom-3 sm:w-full text-center sm:text-left w-[380px]">
        <p className="font-sans">
          Copyright © {new Date().getFullYear()} Serica Capital Funds. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
