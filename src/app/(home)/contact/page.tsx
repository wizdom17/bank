import ContactForm from "@/components/ContactForm";
import HomeContact from "@/components/HomeContact";
import Image from "next/image";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = () => {
  return (
    <div>
      <section className="pb-[120px] pt-[210px] flex items-center justify-center relative bg-contact-bg bg-cover bg-center w-full">
        <div className="flex z-[2] text-white flex-col items-center">
          <h1 className="text-5xl">Contact</h1>
          <div className="flex gap-x-2">
            <Link href={"/"}>Home |</Link>
            <p>Contact</p>
          </div>
        </div>
        <div className="absolute inset-0 w-full h-full bg-black/30"></div>
      </section>
      <section className="p-20 md:px-20 px-5 bg-[#fdfdfd]">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          <div className="h-[200px] bg-white shadow-lg shadow-slate-100 flex flex-col items-center justify-center gap-y-4">
            <Image
              src={"/address.png"}
              alt="address"
              width={50}
              height={50}
              className="object-contain"
            />
            <p className="text-2xl font-semibold text-[#0b2154]">Address</p>
            <p className="text-slate-600">1010 Avenue, NY 90001,- USA</p>
          </div>
          <div className="h-[200px] bg-white shadow-lg shadow-slate-100 flex flex-col items-center justify-center gap-y-4">
            <Image
              src={"/email.png"}
              alt="address"
              width={50}
              height={50}
              className="object-contain"
            />
            <p className="text-2xl font-semibold text-[#0b2154]">Email</p>
            <p className="text-slate-600">support@bancocredi.com</p>
          </div>
          <div className="h-[200px] bg-white shadow-lg shadow-slate-100 flex flex-col items-center justify-center gap-y-4">
            <Image
              src={"/contact-phone.png"}
              alt="address"
              width={50}
              height={50}
              className="object-contain"
            />
            <p className="text-2xl font-semibold text-[#0b2154]">Phone</p>
            <p className="text-slate-600">+1 (230) 4353 653</p>
          </div>
        </div>
      </section>
      <ContactForm />
      <HomeContact />
    </div>
  );
};

export default Page;
