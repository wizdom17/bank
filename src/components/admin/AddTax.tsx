"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";
import axios from "axios";
import { User } from "@/actions/user";
import toast from "react-hot-toast";

const AddTax = ({
  open,
  setOpen,
  user,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  user: User;
}) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/admin/add-tax", {
        userId: user.id,
      });
      setOpen(false);
      toast.success(res.data.message);
      window.location.reload();
    } catch (error) {
      console.error(error);
      toast.error("Updating tax failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[350px] rounded-md border-none bg-white text-light">
        <DialogHeader>
          <DialogTitle>{user.tax === true ? "Remove Tax" : "Add Tax"}</DialogTitle>
        </DialogHeader>
        <p>
          {user.tax === true
            ? "Remove tax from this user?"
            : "Set this user's tax status to true?"}
        </p>
        <Button
          className="mt-2 bg-[#35449C] hover:bg-[#35449C]"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : user.tax === true ? (
            "Remove Tax"
          ) : (
            "Add Tax"
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default AddTax;
