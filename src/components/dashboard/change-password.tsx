"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import axios from "axios";
import { User } from "@/actions/user";
import toast from "react-hot-toast";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";

const formSchema = z.object({
  newPassword: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must not exceed 50 characters"),
  newPin: z
    .string()
    .min(4, "PIN must be at least 4 digits")
    .max(8, "PIN must not exceed 8 digits"),
  oldPassword: z.string().min(8, "Password must be at least 8 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ChangePasswordForm({
  user,
}: {
  user: User | undefined;
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      newPin: "",
      oldPassword: "",
    },
  });

  const [loading, setLoading] = useState(false);

  async function onSubmit(values: FormValues) {
    setLoading(true);
    try {
      const res = await axios.post("/api/password-change", {
        currentPassword: values.oldPassword,
        transactionPin: values.newPin,
        user: user,
        newPassword: values.newPassword,
      });
      if (res.status === 200) {
        setLoading(false);
        toast.success("password updated successfully");
      }
    } catch (error) {
      console.log(error);
      toast.error("an error occured");
      setLoading(false);
    }
  }

  return (
    <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-lg shadow-black/10">
      <h2 className="text-xl font-medium text-gray-500 mb-6">
        CHANGE ACCOUNT PASSWORD AND TRANSACTION PIN
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">Change Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    className="bg-white border-gray-200"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newPin"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">Change Pin</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    className="bg-white border-gray-200"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="oldPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-500">Old Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter your previous password"
                    className="bg-white border-gray-200"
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
              SUBMIT
            </Button>
          )}
        </form>
      </Form>
    </div>
  );
}
