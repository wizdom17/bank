"use client";
import { Globe, LoaderCircle } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Link from "next/link";
import { Checkbox } from "./ui/checkbox";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const carouselItems = [
  {
    title: "All In One Transfer Solutions",
    description:
      "Transfer fund accros countries in minutes and our fund transfer is instantly.",
    image: "/login.png",
  },
  {
    title: "Secure Banking Experience",
    description:
      "Bank with confidence using our state-of-the-art security measures.",
    image: "/login.png",
  },
  {
    title: "24/7 Customer Support",
    description: "Get help anytime, anywhere with our dedicated support team.",
    image: "/login.png",
  },
];

const LoginForm = () => {
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      if (res.status === 200) {
        window.location.href = "/account/dashboard";
        setLoading(false);
      }
    } catch (error: any) {
      console.log(error);
      if (error.response.data.errorCode === "auth/invalid-credential") {
        toast.error("invalid username or password");
      } else {
        toast.error("error authenticating!");
      }
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col-reverse lg:flex-row">
      <div className="relative lg:w-1/2 bg-[#2563EB] p-6 lg:p-12 flex flex-col justify-between">
        <Carousel
          setApi={setApi}
          className="w-full max-w-2xl mx-auto"
          opts={{
            loop: true,
            align: "start",
          }}
        >
          <CarouselContent>
            {carouselItems.map((item, index) => (
              <CarouselItem key={index} className="relative">
                <div className="space-y-8">
                  <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                  <div className="text-white">
                    <h1 className="text-3xl lg:text-4xl text-center font-bold mb-4">
                      {item.title}
                    </h1>
                    <p className="text-lg opacity-90 text-center">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Carousel Navigation Dots */}
        <div className="flex gap-2 justify-center mt-8">
          {carouselItems.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                current === index ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 p-6 lg:p-12">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between items-center mb-8">
            <Link href={"/"}>
              <Image
                src="/logo_s.png"
                alt="Serica Capital Funds"
                width={300}
                height={80}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <Globe className="w-4 h-4" />
              <span>EN</span>
            </button>
          </div>

          <div className="mb-12 mt-20">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Login Account
            </h1>
            <p className="text-gray-600">
              Fill the form below to login to your Serica Capital Funds
              account.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-gray-700 font-medium">Email Address</label>
              <Input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter Email Address"
                className="w-full h-[50px] rounded-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-gray-700 font-medium">Password</label>
              <Input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter Account Password"
                className="w-full h-[50px] rounded-full"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Remember Password
              </label>
            </div>
            {loading ? (
              <Button
                disabled
                className="w-full h-14 rounded-full bg-[#2563EB] hover:bg-blue-600"
              >
                <LoaderCircle className="animate-spin" />
              </Button>
            ) : (
              <Button
                type="submit"
                className="w-full h-14 rounded-full bg-[#2563EB] hover:bg-blue-600"
              >
                LOGIN
              </Button>
            )}

            <div className="text-center text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/auth/register"
                className="text-green-600 hover:underline"
              >
                Signup Now
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
