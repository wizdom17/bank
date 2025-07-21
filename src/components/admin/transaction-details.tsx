"use client";

import { useState } from "react";
import { format } from "date-fns";
import axios from "axios";
import toast from "react-hot-toast";

import { Trx } from "@/actions/user";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Props = {
  transaction: Trx;
};

export default function TransactionPreview({ transaction }: Props) {
  const {
    id,
    amount,
    status,
    type,
    userEmail,
    createdAt,
    updatedAt,
    sender,
    beneficiary,
  } = transaction;

  const [loadingAction, setLoadingAction] = useState<"accept" | "decline" | null>(null);

  const statusColor =
    status === "successfull"
      ? "text-green-600"
      : status === "pending"
        ? "text-yellow-600"
        : status === "processing"
          ? "text-blue-600"
          : "text-red-600";

  const isActionDisabled =
    status === "successfull" || status === "declined" || loadingAction !== null;

  const handleAction = async (action: "accept" | "decline") => {
    try {
      setLoadingAction(action);
      const res = await axios.post("/api/admin/process-transaction", {
        id,
        action,
      });
      if (res.status === 200) {
        toast.success(`Transaction ${action}ed successfully!`);
        window.location.reload();
      } else {
        throw new Error("Request failed");
      }
    } catch (error) {
      toast.error(`Failed to ${action} transaction. Please try again.`);
      console.error(`Error on ${action}:`, error);
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-5 border">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Transaction Details
      </h2>

      <div className="space-y-3 text-sm">
        <Detail label="Transaction ID" value={id} />
        <Detail label="Amount" value={`$${amount}`} />
        <Detail
          label="Status"
          value={<span className={statusColor}>{status}</span>}
        />
        <Detail label="Type" value={type} />
        <Detail label="User Email" value={userEmail} />
        <Detail label="Sender" value={sender || "—"} />
        <Detail label="Beneficiary" value={beneficiary || "—"} />
        <Detail
          label="Created At"
          value={format(new Date(createdAt), "dd MMM yyyy, hh:mm a")}
        />
        <Detail
          label="Last Updated"
          value={format(new Date(updatedAt), "dd MMM yyyy, hh:mm a")}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t mt-4">
        {/* Decline Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="destructive"
              disabled={isActionDisabled}
            >
              {loadingAction === "decline" ? "Declining..." : "Decline"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Decline</DialogTitle>
            </DialogHeader>
            <p>Are you sure you want to decline this transaction?</p>
            <DialogFooter className="mt-4">
              <Button variant="outline">Cancel</Button>
              <Button
                variant="destructive"
                onClick={() => handleAction("decline")}
                disabled={loadingAction === "decline"}
              >
                {loadingAction === "decline" ? "Processing..." : "Yes, Decline"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Accept Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button disabled={isActionDisabled}>
              {loadingAction === "accept" ? "Accepting..." : "Accept"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Acceptance</DialogTitle>
            </DialogHeader>
            <p>Are you sure you want to accept this transaction?</p>
            <DialogFooter className="mt-4">
              <Button variant="outline">Cancel</Button>
              <Button
                onClick={() => handleAction("accept")}
                disabled={loadingAction === "accept"}
              >
                {loadingAction === "accept" ? "Processing..." : "Yes, Accept"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-start">
      <span className="text-gray-600 font-medium">{label}:</span>
      <span className="text-gray-800 text-right">{value}</span>
    </div>
  );
}
