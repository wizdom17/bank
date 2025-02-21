import Link from "next/link";
import React from "react";
import { FaRegCirclePlay } from "react-icons/fa6";

const Hero = () => {
  return (
    <div className="md:h-[95vh] h-[620px] relative text-white md:pt-[230px] pt-[150px] md:pb-[140px] pb-[240px] bg-hero bg-cover bg-center">
      <div className="md:px-20 px-3 sm:px-10">
        <div className="max-w-[720px] relative z-[2]">
          <h1 className="md:text-7xl text-4xl sm:text-5xl  font-medium font-sans text-center md:text-left">
            Stay in control of your finances
          </h1>
          <p className="my-10 md:text-xl font-sans font-medium text-center md:text-left">
            Whether you prefer to use your phone, tablet or computer, we provide
            the tools to manage your finances when you want. We have many ways
            for you to bank with us.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-x-4">
            <Link
              href="/auth/login"
              className="px-6 py-4 flex items-center gap-x-2 orange-gradient text-white rounded-md"
            >
              <FaRegCirclePlay size={20} />
              <p>Login</p>
            </Link>
            <Link
              href="/auth/register"
              className="px-6 py-4 flex items-center gap-x-2  blue-gradient text-white rounded-md"
            >
              <FaRegCirclePlay size={20} />
              <p>Register</p>
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 w-full h-full bg-black/30"></div>
    </div>
  );
};

export default Hero;
