import HomeContact from "@/components/HomeContact";
import { LogIn } from "lucide-react";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = () => {
  return (
    <div className=" text-white">
      <section className="md:pb-[120px] md:pt-[210px] pb-[80px] pt-[120px] flex items-center justify-center relative bg-about-bg bg-cover bg-center w-full">
        <div className="flex z-[2] flex-col items-center">
          <h1 className="md:text-5xl text-3xl">About</h1>
          <div className="flex gap-x-2">
            <Link href={"/"}>Home |</Link>
            <p>About</p>
          </div>
        </div>
        <div className="absolute inset-0 w-full h-full bg-black/20"></div>
      </section>
      <section className="p-20 px-5 lg:px-20 text-[#0b2154]">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full gap-y-9 lg:w-[50%]">
          <h1 className="md:text-5xl text-3xl font-sans">
            We offer first class Online Digital Banking.
          </h1>
          <p className="text-slate-600 font-sans">
            Whether you prefer to use your phone, tablet or computer, we provide
            the tools to manage your finances when you want. We have many ways
            for you to bank with us.
          </p>
          <p className="text-slate-600 font-sans">
            With Serica Capital Funds Online Banking, you can bank
            anywhere, anytime. So whether you have a quick banking need in the
            middle of the night, or you just don’t have the time to stop by a
            branch, Serica Capital Funds gives you another convenient
            option.
          </p>
          <Link
            href="/auth/register"
            className="px-3 py-2 flex w-[150px] h-[58px] items-center justify-center gap-x-2 rounded-md font-medium text-white orange-gradient"
          >
            <LogIn />
            <p>Get Started</p>
          </Link>
        </div>
      </section>
      <section className="lg:p-20 px-5 pt-24 pb-[250px] bg-[#f5f7fd]">
        <div className="relative lg:w-[50%] text-center lg:text-left xl:w-[40%] w-full">
          <h1 className="md:text-5xl text-3xl text-[#0b2154] font-sans">
            Dedicated Team Support Helping You
          </h1>
          <p className="text-slate-600 font-sans mt-10">
            We’ve grown. Technology has advanced. Banking looks a lot different.
            But one thing that hasn’t changed is the pride we have in our roots.
          </p>
          <img
            src="/worker-vector.png"
            alt=""
            width={"auto"}
            height={"auto"}
            className="absolute lg:block hidden -bottom-10 right-14"
          />
        </div>
      </section>
      <div className="counter-middle-section about-logo-section">
        <div className="container mx-auto">
          <div className="about-logo-content">
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-1.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-2.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-3.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-4.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-5.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-6.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-7.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-8.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-9.png" alt="logo" />
              </a>
            </div>
            <div className="home-logo-item">
              <a href="#">
                <img src="/logo-10.png" alt="logo" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <HomeContact/>
    </div>
  );
};

export default Page;
