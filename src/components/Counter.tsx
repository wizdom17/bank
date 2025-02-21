import React from "react";
import { NumberTicker } from "./magicui/number-ticker";

const Counter = () => {
  return (
    <section className="pt-[100px] bg-counter-bg bg-cover bg-center pb-[70px] px-5 md:px-10 lg:px-20">
      <div className=" w-full">
        <div className="m-auto mb-[60px] text-center max-w-[610px]">
          <h1 className="md:text-[52px] md:text-4xl text-3xl font-sans">
            We always try to evaluate customers Values
          </h1>
        </div>
        <div className="flex flex-wrap text-blue-500 items-center justify-between">
          <div className="flex relative flex-col gap-y-3 items-center justify-center w-1/2 lg:w-1/4 mb-10 lg:mb-0">
            <div className="flex">
              <NumberTicker
                value={100}
                className="whitespace-pre-wrap  text-4xl md:text-6xl font-bold text-blue-500  tracking-tighter"
              />
              <p className=" text-4xl md:text-6xl font-bold">+</p>
            </div>
            <p className="text-lg">Contributors</p>
          </div>
          <div className="flex flex-col gap-y-3 items-center relative justify-center w-1/2 md:w-1/2 lg:w-1/4 mb-10 lg:mb-0">
            <div className="flex items-center">
              <NumberTicker
                value={40}
                className="whitespace-pre-wrap  text-4xl md:text-6xl font-bold text-blue-500  tracking-tighter"
              />
              <p className="md:text-5xl text-4xl  font-bold">K</p>
            </div>
            <p className="text-lg">Feedback</p>
            <div className="counter-loader">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="flex flex-col gap-y-3 items-center relative justify-center w-1/2 md:w-1/2 lg:w-1/4 mb-10 lg:mb-0">
            <div className="flex items-center">
              <NumberTicker
                value={1000}
                className="whitespace-pre-wrap  text-4xl md:text-6xl font-bold text-blue-500  tracking-tighter"
              />
              <p className="md:text-5xl text-4xl font-bold">K</p>
            </div>
            <p className="text-lg">Transactions</p>
            <div className="counter-loader md:block hidden">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="flex flex-col gap-y-3 items-center relative justify-center w-1/2 md:w-1/2 lg:w-1/4 mb-10 lg:mb-0">
            <div className="flex">
              <NumberTicker
                value={590}
                className="whitespace-pre-wrap  text-4xl md:text-6xl font-bold text-blue-500  tracking-tighter"
              />
              <p className=" text-4xl md:text-6xl font-bold">+</p>
            </div>
            <p className="text-lg">Workers</p>
            <div className="counter-loader">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;
