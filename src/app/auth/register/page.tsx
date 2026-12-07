import SignupForm from "@/components/RegisterForm";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = () => {
  return (
    <div>
      <section className="h-[350px] flex items-center justify-center relative bg-reg-bg bg-cover bg-center w-full">
        <div className="flex z-[2] px-5 text-white flex-col items-center">
          <h1 className="md:text-5xl text-4xl">Create Account</h1>
          <p className="my-5 text-center">
            Fill the form below to create an account on Western Smart Finance
            Bank.
          </p>
          <p className="text-lg">New Account</p>
        </div>
        <div className="absolute inset-0 w-full h-full bg-black/80"></div>
      </section>
      <section className="md:py-24 py-14">
        <SignupForm />
      </section>
      <footer className="bg-footer-bg bg-cover bg-center bg-[#123d88] py-20">
        <div className="flex w-full items-center justify-center text-white">
          <p>Copyright © Serica Capital Funds - 2025</p>
        </div>
      </footer>
    </div>
  );
};

export default Page;
