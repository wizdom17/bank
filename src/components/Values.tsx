import Image from "next/image";
import React from "react";
import BankingFeaturesCarousel from "./banking-features-carousel";

const Values = () => {
  return (
    <section className="py-20 bg-[#fdfdfd]">
      <div className="">
        <h1 className="md:text-6xl text-4xl font-sans text-center">Our valuable features</h1>
        <p className="text-slate-600 text-center text-lg my-7 md:max-w-[650px] max-w-[80%] mx-auto">
          Experience Easy Banking online with award-winning Western Smart
          Finance Bank Savings.
        </p>
        <BankingFeaturesCarousel/>
      </div>
    </section> 
  );
};

export default Values;
