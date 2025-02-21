import Link from "next/link";
import React from "react";
import { FaRegAddressBook } from "react-icons/fa6";

const HomeContact = () => {
  return (
    <section className="py-[80px] relative text-white px-5 md:px-10 lg:px-20 blue-gradient">
      <div className="flex flex-col items-center gap-y-4">
        <h1 className="lg:text-5xl text-2xl md:text-3xl">Create your bank account now</h1>
        <div className="flex flex-col sm:flex-row items-center font-sans text-lg gap-x-2">
          <p>What’s next in Western Smart Finance Bank?</p>
          <Link className="underline" href={"/register"}>
            Learn More
          </Link>
        </div>
        <Link
          href="/auth/register"
          className="px-6 py-5 flex items-center gap-x-2 orange-gradient text-white rounded-md"
        >
          <FaRegAddressBook size={20} />
          <p>Create Your Account</p>
        </Link>
      </div>
      <div className="home-contact-bg-circle">
        <div className="home-contact-circle-item">
          <img className="w-full" src="/lg-circle-1.png" alt="circle" />
        </div>
        <div className="home-contact-circle-item">
          <img src="/lg-circle-1.png" alt="circle" />
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
