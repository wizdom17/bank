import { LogIn } from "lucide-react";
import Link from "next/link";
import React from "react";

const PaymentGateway = () => {
  return (
    <section className="pt-[100px] pb-[70px] px-5 md:pl-0 xl:pl-10">
      <div className="flex lg:flex-row flex-col gap-x-5">
        <div className="flex max-[1024px]:text-center items-center lg:items-start flex-col gap-y-9 lg:w-1/2 w-full pr-0 lg:pr-24">
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-sans">
            Payment gateway is easy to fill with our system
          </h1>
          <p className="text-slate-600 font-sans">
            If you’re taking another look at your finances, it may be time to
            rethink how you’ve been approaching your budgeting.Go back to basics
            with our short refresher and see what’s best for your plan.
          </p>
          <p className="text-slate-600 font-sans">
            We’re proud to say we’ve built a culture that stands for strong
            Values and a shared Vision and Mission. It’s a core part of our DNA,
            and a bold declaration of our commitment to do the right thing: for
            our partners, for our customers, and for our team members.
          </p>
          <Link
            href="/auth/register"
            className="px-3 py-2 flex w-[150px] h-[58px] items-center justify-center gap-x-2 rounded-md font-medium text-white bg-[#2068ed]"
          >
            <LogIn />
            <p>Get Started</p>
          </Link>
        </div>
        <div className="lg:w-1/2 w-full">
          <img
            src="/home-facility-bg.png"
            alt="home faciltiy"
            width={"100%"}
          />
        </div>
      </div>
    </section>
  );
};

export default PaymentGateway;
