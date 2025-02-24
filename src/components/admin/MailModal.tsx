import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";
import axios from "axios";
import { User } from "@/actions/user";
import toast from "react-hot-toast";

const MailModal = ({
  open,
  setOpen,
  user,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  user: User;
}) => {
  const [loading, setLoading] = useState(false);
  const [messaage, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("/api/admin/email", {
        user,
        subject,
        messaage,
      });
      if (res.status === 200) {
        setLoading(false);
        setOpen(false);
        setSubject("");
        setMessage("");
        toast.success("Mail sent successful");
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
      toast.error("Mail failed to send");
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[350px] rounded-md border-none bg-white text-light">
        <DialogHeader>
          <DialogTitle>Send Mail to user</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} action="">
          <div className="">
            <label htmlFor="subject" className="text-muted-400">
              Subject
            </label>
            <input
              required
              onChange={(e) => setSubject(e.target.value)}
              type="text"
              name="subject"
              id="subject"
              className="w-full px-2 mt-2 h-10 border border-muted-300 outline-none rounded-md bg-inherit focus:ring-2 ring-indigo-500"
            />{" "}
          </div>
          <div className="mt-5">
            <label htmlFor="amount" className="text-muted-400">
              Message
            </label>
            <textarea
              onChange={(e) => setMessage(e.target.value)}
              placeholder="write messaage here..."
              className="w-full p-2 mt-2 border border-muted-300 outline-none rounded-md bg-inherit focus:ring-2 ring-indigo-500"
            />
          </div>
          {loading ? (
            <Button
              className="bg-indigo-500 mt-5 hover:bg-indigo-500 w-full"
              disabled
            >
              <LoaderCircle className="animate-spin" />
            </Button>
          ) : (
            <Button
              className="bg-indigo-500 mt-5 hover:bg-indigo-500 w-full"
              type="submit"
            >
              Send
            </Button>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default MailModal;
