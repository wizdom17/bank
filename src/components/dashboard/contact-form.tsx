"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { User } from "@/actions/user";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm({ user }: { user: User | undefined }) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user?.firstName + " " + user?.lastName,
      email: user?.email,
      subject: "",
      message: "",
    },
  });

  const [loading, setLoading] = useState(false);

  async function onSubmit(values: FormValues) {
    setLoading(true);
    const res = await axios.post("/api/contact-us", {
      user: user,
      message: values.message,
      subject: values.subject,
    });
    if (res.status === 200) {
      toast.success("message sent successfully");
      setLoading(false);
    }
  }

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-lg shadow-black/10">
      <h2 className="text-xl font-medium text-gray-500 mb-4">CONTACT US</h2>

      <div className="space-y-2 mb-8 text-sm text-gray-600">
        <p>Do you have questions to ask or want to make inquiries?</p>
        <p>Kindly contact us using the email below.</p>
        <p>We will be glad to assist you.</p>
      </div>

      <div className="mb-8">
        <span className="text-gray-600 font-medium">Email : </span>
        <a
          href="mailto:Support@surestfinanceplcs.com"
          className="text-gray-600"
        >
          Support@surestfinanceplcs.com
        </a>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500">Your name</FormLabel>
                  <FormControl>
                    <Input
                      disabled
                      className="bg-[#F8FAFC] border-gray-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500">Email address</FormLabel>
                  <FormControl>
                    <Input
                      disabled
                      type="email"
                      className="bg-[#F8FAFC] border-gray-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">Subject</FormLabel>
                <FormControl>
                  <Input className="bg-[#F8FAFC] border-gray-200" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">Write message</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Your message"
                    className="bg-[#F8FAFC] border-gray-200 min-h-[150px] resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {loading ? (
            <Button disabled className="w-32 bg-[#00A3E0] hover:bg-[#0093CC]">
              <LoaderCircle className="animate-spin" />
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-32 bg-[#00A3E0] hover:bg-[#0093CC]"
            >
              SEND
            </Button>
          )}
        </form>
      </Form>
    </div>
  );
}
