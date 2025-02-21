import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="md:p-20 p-10 font-sans text-white relative bg-[#0b2154]">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Link href="/" className="w-[200px]">
            <Image
              src={"/logo.png"}
              alt="logo"
              width={200}
              height={150}
              className="object-contain"
            />
          </Link>
          <p className="mt-10 text-sm">
            Save and spend with peace of mind, knowing your Western Smart
            Finance Bank Savings accounts are FDIC-insured.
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
          <Link href={"/faq"} className="mt-5">About</Link>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-y-3">
          <h1 className="font-semibold text-xl">Contact Details</h1>
          <p className="text-sm">Location: <span>1470 S Washington St, North Attleboro MA 2760</span></p>
          <p className="text-sm">Email: <span>support@westernsmartfinance.com</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
