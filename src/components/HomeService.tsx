import { LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoIosAdd } from "react-icons/io";

const services = [
  {
    title: "Our Mission",
    subTitle:
      "Creating financial and technology solutions to move our customers and partners toward their goals, on their terms.",
    img: "/service1.png",
  },
  {
    title: "Our Values",
    subTitle:
      "Our values mark our past, inform our actions every day, and inspire our future.",
    img: "/service2.png",
  },
  {
    title: "Banking anywhere, anytime.",
    subTitle:
      "Doing more for you online in the Western Smart Finance Bank keep you in control no matter what.",
    img: "/service3.png",
  },
  {
    title: "It's all about you.",
    subTitle:
      "Convenient, feature-rich checking accounts simplify your money management.",
    img: "/service4.png",
  },
  {
    title: "More power to the purchaser.",
    subTitle:
      "Explore our family of competitive, feature-rich credit cards well-balanced to meet your wants and needs.",
    img: "/service5.png",
  },
];

const HomeService = () => {
  return (
    <section className="pt-[100px] pb-[70px] px-3 lg:px-20 bg-[#faf2fe]">
      <div className="grid grid-col-1 gap-5 lg:grid-cols-3 md:grid-cols-2">
        <div className="flex flex-col items-center md:items-start gap-y-9">
          <h1 className="md:text-5xl md:text-left text-center text-4xl font-sans">
            Entirely providing best services
          </h1>
          <p className="text-slate-600 md:text-left text-center font-sans font-medium">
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
        {services.map((item, i) => (
          <div
            key={i}
            className="flex flex-col bg-white p-8 gap-y-5 items-center justify-center"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={250}
              height={100}
              className="object-contain"
            />
            <h1 className="text-xl font-semibold text-center ">{item.title}</h1>
            <p className="text-slate-600 text-sm font-medium font-sans text-center">
              {item.subTitle}
            </p>
            <Link
              className="hover:text-orange-500 text-blue-500 flex gapx-3 items-center transition-colors"
              href={"/auth/register"}
            >
              <p>Read More</p>
              <IoIosAdd />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeService;
