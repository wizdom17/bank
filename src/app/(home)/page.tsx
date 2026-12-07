import Counter from "@/components/Counter";
import Hero from "@/components/Hero";
import HomeContact from "@/components/HomeContact";
import HomeService from "@/components/HomeService";
import PaymentGateway from "@/components/PaymentGateway";
import Values from "@/components/Values";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  return (
    <div className="text-[#0b2154]">
      <Hero />
      <section className="mx-auto shadow-xl z-[5] shadow-slate-100 p-10 px-3 md:pt-10 pt-24 lg:px-20">
        <div className="flex  relative w-full gap-y-8">
          <div className="flex flex-wrap md:w-[80%] w-full gap-y-8">
            <div className="flex gap-x-5 md:px-3 px-0 w-full lg:w-fit">
              <img
                src="/envelop.png"
                alt="envelope"
                width={60}
                height={50}
                className="object-contain md:w-[60px] md:h-[50px] w-[40px] h-[50px]"
              />
              <div className="flex flex-col justify-center">
                <p className="font-medium text-lg">
                  support@bancocredi.com
                </p>
                <p className="text-slate-500">Support 24/7</p>
              </div>
            </div>
            <div className="flex gap-x-5 md:px-3 px-0 w-full lg:w-fit">
              <img
                src="/phone.png"
                alt="envelope"
                className="object-contain md:w-[60px] md:h-[50px] w-[40px] h-[50px]"
              />
              <div className="flex flex-col justify-center">
                <p className="text-slate-500">Free Consultation</p>
              </div>
            </div>
            <div className="flex gap-x-5 md:px-3 px-0 w-full lg:w-fit">
              <img
                src="/map.png"
                alt="envelope"
                className="object-contain md:w-[60px] md:h-[50px] w-[40px] h-[50px]"
              />
              <div className="flex flex-col w-[200px] justify-center">
                <p className="font-medium text-lg">
                  1470 S Washington St, North Attleboro MA 2760
                </p>
              </div>
            </div>
            <div className="flex absolute flex-col md:w-[300px] w-full gap-x-5 md:px-3 px-0 flex-1 md:right-[2%] -top-[90%] sm:-top-[80%] md:-top-24">
              <div className=" md:h-[190px] h-fit p-8 w-full shadow-xl shadow-slate-100 bg-white z-10  bottom-0">
                <div className="flex gap-x-2">
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                </div>
                <p className="text-slate-600 my-3">
                  Come bank with us as you take total control of your funds
                </p>
                <Image
                  src={"/logo_s.png"}
                  alt="logo"
                  width={150}
                  height={70}
                  className="object-fit"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Values />
      <Counter />
      <HomeService />
      <PaymentGateway />
      <HomeContact />
    </div>
  );
}
