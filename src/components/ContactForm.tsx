'use client'
import { FileText, Mail, Phone, SendHorizontal, User } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: false,
    phone: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form
    setErrors({
      name: !formData.name,
      phone: !formData.phone,
    });

    if (formData.name && formData.phone) {
      // Handle form submission
      console.log("Form submitted:", formData);
    }
  };
  return (
    <section className="bg-[#f5f7fd] py-[100px] lg:px-20 md:px-10 px-3">
      <div className="flex w-full flex-col lg:flex-row gap-y-9 items-center justify-between">
        <div className="w-full lg:w-[40%]">
          <img
            src="/contact-comment.png"
            alt="contact comment"
            width={"100%"}
            height={"auto"}
          />
        </div>
        <div className="w-full lg:w-1/2 p-10 px-3 lg:px-10 bg-white rounded-lg h-fit lg:h-[600px]">
          <h1 className="lg:text-4xl text-2xl font-bold text-center text-[#27235C] mb-8">
            Do You Have Any Question?
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="relative h-14">
                  <div className="absolute left-3 top-[17px] text-gray-400">
                    <User className="h-5 w-5" />
                  </div>
                  <Input
                    placeholder="Name*"
                    className="pl-10 h-full"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-[#FFA500]">
                    Please enter your name
                  </p>
                )}
              </div>

              <div className="relative h-14">
                <div className="absolute left-3 top-[17px] text-gray-400">
                  <Mail className="h-5 w-5" />
                </div>
                <Input
                  type="email"
                  placeholder="Email*"
                  className="pl-10 h-full"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <div className="relative h-14">
                  <div className="absolute left-3 top-[17px] text-gray-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <Input
                    placeholder="Phone*"
                    className="pl-10 h-full"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                {errors.phone && (
                  <p className="text-sm text-[#FFA500]">
                    Please enter your phone number
                  </p>
                )}
              </div>

              <div className="relative h-14">
                <div className="absolute left-3 top-[17px] text-gray-400">
                  <FileText className="h-5 w-5" />
                </div>
                <Input
                  placeholder="Subject*"
                  className="pl-10 h-full"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-3 top-[9px] text-gray-400">
                <Mail className="h-5 w-5" />
              </div>
              <Textarea
                placeholder="Your Message*"
                className="pl-10 min-h-[200px]"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            <div className="flex justify-center">
              <Button
                type="submit"
                className="px-8 py-6 h-14 text-lg bg-gradient-to-r from-[#FDB813] to-[#F26722] hover:opacity-90 transition-opacity"
              >
                <SendHorizontal className="mr-2 h-5 w-5" />
                Submit A Question
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
