"use client"

import { useState } from "react"
import {
  FileText,
  DollarSign,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Briefcase,
  PiggyBank,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: FileText,
    title: "High Yield Savings (HYS)",
    description: "Earn interest and access cash via online, and more.",
  },
  {
    icon: DollarSign,
    title: "Certificates Of Deposit (CDs)",
    description: "$2,000 minimum opening deposit Lock in your rate today and make your money work for you.",
  },
  {
    icon: Megaphone,
    title: "Instant Transactions",
    description:
      "Check balances, transfer funds, or deposit checks from almost anywhere, 24/7. That's banking in sync with you.",
  },
  {
    icon: CreditCard,
    title: "Credit Cards",
    description: "Earn rewards on everyday purchases with our range of credit card options.",
  },
  {
    icon: Briefcase,
    title: "Business Banking",
    description: "Tailored solutions for small businesses and corporations.",
  },
  {
    icon: PiggyBank,
    title: "Retirement Savings",
    description: "Plan for your future with our IRA and 401(k) options.",
  },
  { icon: FileText, title: "Online Statements", description: "Access your account statements anytime, anywhere." },
]

export default function BankingFeaturesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % features.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + features.length) % features.length)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="relative mb-8 overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
        >
          {features.map((feature, index) => (
            <div key={index} className="w-full md:w-1/3 flex-shrink-0 px-2 cursor-pointer">
              <div className="relative overflow-hidden group bg-white shadow-lg shadow-slate-100 rounded-lg h-full">
                <div className="absolute inset-0 bg-gradient-to-l from-yellow-400 to-orange-500 -translate-x-full transition-transform duration-500 ease-in-out group-hover:translate-x-0" />
                <div className="relative z-10 flex flex-col items-center text-center p-6 transition-colors duration-300 group-hover:text-white h-full">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 transition-colors group-hover:bg-white/20">
                    <feature.icon className="w-8 h-8 text-blue-500 transition-colors group-hover:text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-[#2a1b6d] mb-4 transition-colors group-hover:text-white">
                    {feature.title}
                  </h2>
                  <p className="text-gray-600 mb-6 transition-colors group-hover:text-white/90 flex-grow">
                    {feature.description}
                  </p>
                  <Button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white transition-all group-hover:bg-white group-hover:text-orange-500">
                    Read More +
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={prevSlide}
          className="w-10 h-10 rounded-full border border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-50 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-10 h-10 rounded-full border border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-50 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}

