"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { User } from "@/actions/user";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import axios from "axios";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  accountNumber: z
    .string()
    .min(8, "Account number must be atleast 8 digits"),
  amount: z.string().min(1, "Amount is required"),
  pin: z.string().min(4, "Pin must be at least 4 characters"),
});

type FormValues = z.infer<typeof formSchema>;

const DomesticTransfer = ({ user }: { user: User | undefined }) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountNumber: "",
      amount: "",
      pin: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(values: FormValues) {
    if (values.pin !== user?.transactionPin) {
      toast.error("Transfer pin in not correct");
      return;
    }
    if (user?.balance === undefined || Number(values.amount) > user.balance) {
      toast.error("insufficient balance");
      return;
    }
    if (values.accountNumber === user.accountNumber) {
      toast.error("can't transfer to your account");
      return;
    }
    if (user?.state !== "active") {
      toast.error("Your account is suspended, please contact support");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("/api/domestic-transfer", {
        amount: Number(values.amount),
        beneficiary: values.accountNumber,
        user: user,
      });
      if (res.status === 200) {
        setLoading(false);
        toast.success("Transfer was successfull");
        router.push("/account/dashboard");
      }
    } catch (error) {
      console.log(error);
      const message =
        axios.isAxiosError(error) &&
        typeof error.response?.data?.message === "string"
          ? error.response.data.message
          : "An error occurred while processing the transfer";
      toast.error(message);
      setLoading(false);
    }
  }
  return (
    <div className="flex flex-col lg:flex-row gap-y-5 gap-x-5">
      <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-lg shadow-black/10">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500 text-sm">
                    Account Number
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Beneficiary (Account Number)"
                      className="bg-[#F8FAFC] border-blue-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500 text-sm">
                    Amount To Tranfer
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="bg-[#F8FAFC] border-blue-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-500 text-sm">
                    Transaction Pin
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••"
                      className="bg-[#F8FAFC] border-blue-200"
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
                TRANSFER
              </Button>
            )}
          </form>
        </Form>
      </div>
      <div className="h-[400px] sm:w-[300px] w-full shadow-lg shadow-black/10 col-span-1 rounded-lg p-8 flex flex-col items-center justify-center gap-y-5 green-gradient">
        <div className="rounded-full border-[4px] border-white">
          <Image
            src={"/user.png"}
            alt="user"
            width={130}
            height={130}
            className="object-contain"
          />
        </div>
        <p className="text-sm">Welcome!</p>
        <p className="font-sans uppercase">
          {user?.firstName} {user?.lastName}
        </p>
        <Link
          href={"/account/profile"}
          className="uppercase p-4 py-2 text-sm bg-[#424346] rounded-lg"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DomesticTransfer;
