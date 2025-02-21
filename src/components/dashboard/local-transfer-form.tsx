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

// Form validation schema
const formSchema = z.object({
  bank: z.string().min(2, "Bank name is required"),
  accountType: z.string().min(1, "Please select an account type"),
  accountNumber: z
    .string()
    .min(10, "Account number must be at least 10 digits"),
  amount: z.string().min(1, "Amount is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function LocalTransfer() {
  // Initialize form with react-hook-form and zod validation
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bank: "",
      accountType: "",
      accountNumber: "",
      amount: "",
      password: "",
    },
  });

  function onSubmit(values: FormValues) {
    // Handle form submission
    console.log(values);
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
                <FormLabel className="text-gray-500 text-sm">Account Number</FormLabel>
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
                  <Input className="bg-[#F8FAFC] border-blue-200" {...field} />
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
                <FormLabel className="text-gray-500 text-sm">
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

          <Button
            type="submit"
            className="w-32 bg-[#00A3E0] hover:bg-[#0093CC]"
          >
            TRANSFER
          </Button>
        </form>
      </Form>
    </div>
  );
}
