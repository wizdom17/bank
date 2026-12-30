"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import axios from "axios";
import { User } from "@/actions/user";
import toast from "react-hot-toast";

const TransactionFee = ({
  open,
  setOpen,
  user,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  user: User;
}) => {
  const [loading, setLoading] = useState(false);
  const isEnabled = user.transactionFee === true;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/admin/transaction-fee", {
        userId: user.id,
      });
      setOpen(false);
      toast.success(res.data.message);
      window.location.reload();
    } catch (error) {
      console.error("Updating transaction fee requirement failed:", error);
      const message =
        axios.isAxiosError(error) &&
        typeof error.response?.data?.message === "string"
          ? error.response.data.message
          : "Failed to update transaction fee requirement";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[350px] rounded-md border-none bg-white text-light">
        <DialogHeader>
          <DialogTitle>
            {isEnabled ? "Disable transaction fee error" : "Enable transaction fee error"}
          </DialogTitle>
        </DialogHeader>
        <p>
          {isEnabled
            ? "Allow this user's transfers to proceed past the transaction-fee check?"
            : "Show the transaction-fee error for this user's transfers?"}
        </p>
        <Button
          className="mt-2 bg-[#35449C] hover:bg-[#35449C]"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : isEnabled ? (
            "Disable transaction fee error"
          ) : (
            "Enable transaction fee error"
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionFee;
