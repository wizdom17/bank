"use client";

import type React from "react";

import { useState } from "react";
import { Shield, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";

export default function VerificationPage() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate verification delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    toast.error("Invalid verification code.");
  };

  const isValidCode = code.length === 6 && /^\d+$/.test(code);

  return (
    <div className="flex items-center justify-center p-4 bg-slate-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="w-full flex justify-center mb-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-xl text-center">
          International Monetary Fund (IMF) Code Required
          </CardTitle>
          <CardDescription className="text-center mt-4">
            Please enter the verification code sent to your registered mobile
            number ending in ****1234
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  id="code"
                  placeholder="Enter 6-digit code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.slice(0, 6))}
                  maxLength={6}
                  className="text-center text-lg tracking-[0.5em] font-mono"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                />
              </div>
              {/* <div className="text-sm text-muted-foreground">
                <p>Transfer Details:</p>
                <p>Amount: $1,000.00</p>
                <p>To: John Doe</p>
                <p>Account: ****5678</p>
              </div> */}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              disabled={!isValidCode || isLoading}
              type="submit"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Verifying...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Proceed with Transfer
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
