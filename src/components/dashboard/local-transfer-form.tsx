"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { User } from "@/actions/user";
import toast from "react-hot-toast";
import axios from "axios";

// Form validation schema
const formSchema = z.object({
  bank: z.string().min(2, "Bank name is required"),
  accountType: z.string().min(1, "Please select an account type"),
  accountNumber: z
    .string()
    .min(8, "Account number must be atleast 8 digits"),
  amount: z
    .string()
    .refine((val) => !isNaN(Number(val)), {
      message: "Amount must be a number",
    })
    .refine((val) => Number(val) >= 100, {
      message: "Amount must be at least 100",
    }),
  pin: z.string().length(4, "pin must be 4 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function LocalTransfer({ user }: { user: User | undefined }) {
  // Initialize form with react-hook-form and zod validation
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bank: "",
      accountType: "",
      accountNumber: "",
      pin: "",
    },
  });

  const [loading, setLoading] = useState(false);

  async function onSubmit(values: FormValues) {
    if (values.pin !== user?.transactionPin) {
      toast.error("Invalid transaction pin");
      return;
    }
    if (user?.status === "banned") {
      toast.error("Your account is suspended, please contact support");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("/api/local-transfer", {
        ...values,
        user,
      });

      if (res.status === 200) {
        toast.success("Transfer submited successful");
        form.reset();
        window.location.href = "/account/dashboard/";
      } else {
        toast.error(res.data.message || "Transfer failed");
      }
    } catch (error) {
      console.error("Transfer error:", error);
      const message =
        axios.isAxiosError(error) &&
        typeof error.response?.data?.message === "string"
          ? error.response.data.message
          : "An error occurred while processing the transfer";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full bg-white shadow-lg shadow-black/10 mx-auto p-6">
      <h2 className="text-lg font-medium text-gray-500 mb-6">LOCAL TRANSFER</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="bank"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500 text-sm">
                  Receiver&apos;s Bank
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter Bank Name"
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
                <FormLabel className="text-gray-500 text-sm">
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
            name="accountNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500 text-sm">
                  Account Number
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter Account Number"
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
                    type="number"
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
                    maxLength={4}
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
  );
}
