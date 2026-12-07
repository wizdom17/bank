import ContactForm from "@/components/ContactForm";
import HomeContact from "@/components/HomeContact";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const bankFaqs = [
  {
    id: "faq-1",
    question: "How do I open a bank account?",
    answer:
      "You can open an account by visiting our website or mobile app, providing the necessary personal details, and verifying your identity with a government-issued ID.",
  },
  {
    id: "faq-2",
    question: "What documents are required to open an account?",
    answer:
      "You’ll need a government-issued ID (passport, driver's license, or national ID) and proof of address (utility bill or bank statement). Additional documents may be required for business accounts.",
  },
  {
    id: "faq-3",
    question: "How can I reset my online banking password?",
    answer:
      "To reset your password, go to the login page and click 'Forgot Password.' Follow the instructions to verify your identity and set a new password.",
  },
  {
    id: "faq-4",
    question: "What should I do if I suspect fraud on my account?",
    answer:
      "Immediately contact our customer support to report any unauthorized transactions. You can also lock your card through the app to prevent further activity.",
  },
  {
    id: "faq-5",
    question: "Are my online transactions secure?",
    answer:
      "Yes, we use encryption, multi-factor authentication, and fraud detection systems to ensure your transactions are safe and secure.",
  },
  {
    id: "faq-6",
    question: "How can I increase my transaction limit?",
    answer:
      "You can request a limit increase via the app or by visiting a branch. Some increases may require additional verification or approval.",
  },
  {
    id: "faq-7",
    question: "How do I apply for a loan through the app?",
    answer:
      "Navigate to the 'Loans' section in the app, select the type of loan you need, fill in the required details, and submit your application for review.",
  },
];

const Page = () => {
  return (
    <div>
      <section className="pb-[120px] pt-[210px] flex items-center justify-center relative bg-faq-bg bg-cover bg-center w-full">
        <div className="flex z-[2] text-white flex-col items-center">
          <h1 className="text-5xl">FAQ</h1>
          <div className="flex gap-x-2">
            <Link href={"/"}>Home |</Link>
            <p>FAQ's</p>
          </div>
        </div>
        <div className="absolute inset-0 w-full h-full bg-black/20"></div>
      </section>
      <section className="text-[#0b2154] lg:p-20 md:px-10 px-5 py-24">
        <h1 className="md:text-5xl text-3xl text-center max-w-[500px] mx-auto">
          Frequently Asked Questions?
        </h1>
        <div className="container mx-auto px-4 py-12 mt-14 flex flex-col-reverse lg:flex-row gap-y-9 items-center justify-between">
          <div className="grid gap-6 grid-cols-1 w-full lg:w-[40%]">
            <div className="space-y-6">
              <Accordion type="single" collapsible className="space-y-6">
                {bankFaqs.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="border-none rounded-lg bg-gray-50 relative group overflow-hidden"
                  >
                    <AccordionTrigger className="px-6 py-4 hover:no-underline relative z-10 overflow-hidden">
                      {/* Overlay Effect */}
                      <div className="absolute inset-0 bg-gradient-to-l from-yellow-400 to-orange-500 -translate-x-full transition-transform duration-500 ease-in-out group-data-[state=open]:translate-x-0" />

                      {/* Question Text */}
                      <span className="relative z-20 text-base font-medium text-left group-data-[state=open]:text-white">
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 relative z-10">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <img src="/faq-img.png" alt="faq" width={"100%"} height={"auto"} />
          </div>
        </div>
      </section>
      <ContactForm/>
      <HomeContact/>
    </div>
  );
};

export default Page;
