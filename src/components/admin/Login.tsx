"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";
import Image from "next/image";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

export function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/admin-login", {
        email,
        password,
      });
      if (res.status === 200) {
        setLoading(false);
        router.push("/admin/dashboard");
      }
    } catch (error: any) {
      if (error.response.data.errorCode === "auth/invalid-credential") {
        toast.error("invalid credentials");
      } else {
        toast.error(error.response.data.message);
      }
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border border-muted-300 text-light mx-auto mt-32">
      <div className="flex items-center justify-center mx-auto mt-7 mb-4">
        <Link className="" href={"/"}>
          <Image
            alt="app logo"
            src="/logo_s.png"
            width={150}
            height={90}
            objectFit="contain"
          />
        </Link>
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-bold text-center">
          Admin Login
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              className="focus:ring-2 ring-indigo-500  dark:bg-muted-50 border-muted-300 outline-none"
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              className="focus:ring-2 ring-indigo-500  dark:bg-muted-50 border-muted-300 outline-none"
              onChange={(e) => setPassword(e.target.value)}
              id="password"
              name="password"
              type="password"
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          {loading ? (
            <Button
              disabled
              className="w-full flex gap-x-2 hover:bg-blue-600 bg-blue-600"
            >
              <LoaderCircle className="animate-spin" size={20} />
              <p>Login</p>
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full hover:bg-blue-400 bg-blue-600"
            >
              Login
            </Button>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
