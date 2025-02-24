"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { User } from "@/actions/user";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";

// Form validation schema
const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  accountNumber: z
    .string()
    .min(10, "Account number must be at least 10 digits"),
  accountType: z.string().min(1, "Please select an account type"),
  bankName: z.string().min(2, "Bank name is required"),
  bankAddress: z.string().min(5, "Bank address is required"),
  bankCountry: z.string().min(1, "Please select a country"),
  ibanOrRouting: z.string().min(8, "IBAN or routing number is required"),
  amount: z.string().min(1, "Amount is required"),
  reason: z.string().min(5, "Please provide a reason for transfer"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function InternationalTransfer({
  user,
}: {
  user: User | undefined;
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      accountNumber: "",
      accountType: "",
      bankName: "",
      bankAddress: "",
      bankCountry: "",
      ibanOrRouting: "",
      amount: "",
      reason: "",
      password: "",
    },
  });

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(values: FormValues) {
    if (values.password !== user?.transactionPin) {
      toast.error("Invalid transaction pin");
      return;
    }
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    router.push("/account/local-transfer/verify-imf");
    setLoading(false);
  }

  return (
    <div className="w-full bg-white shadow-lg shadow-black/10 mx-auto p-6">
      <h2 className="text-lg font-medium text-gray-500 mb-6">
        INTERNATIONAL TRANSFER
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Fullname
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Receiver's Full Name"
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
            name="accountNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Account Number
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Receiver's Account Number"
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
            name="accountType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Account Type
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-white border-gray-200">
                      <SelectValue placeholder="Select Account Type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="savings">Savings Account</SelectItem>
                    <SelectItem value="current">Current Account</SelectItem>
                    <SelectItem value="checking">Checking Account</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bankName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Bank Name
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Receiver's Bank Name"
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
            name="bankAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Bank Address
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Receiver's Bank Address"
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
            name="bankCountry"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Receiver&apos;s Bank Country
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="bg-white border-gray-200">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                    {/* Add more countries as needed */}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="ibanOrRouting"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Account IBAN or Routing Number
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="IBAN or Routing Number"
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
                <FormLabel className="text-gray-500">
                  Amount To Transfer
                </FormLabel>
                <FormControl>
                  <Input className="bg-[#F8FAFC] border-blue-200" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Reason For Transfer
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Please Enter Reason For Transfer"
                    className="bg-[#F8FAFC] border-blue-200 resize-none min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">
                  Transaction Password
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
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
  );
}
