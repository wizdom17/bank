"use server";

import { db } from "@/firebase";
import { decrypt } from "@/lib/session";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { cookies } from "next/headers";

export const fetchUser = async () => {
  const cookie = await cookies();
  const token = cookie.get("token")?.value;

  if (!token) {
    return { error: "No token found" };
  }

  const { decoded } = await decrypt(token as string);
  try {
    const userDoc = await getDoc(doc(db, "users", decoded?.userId as string));

    if (userDoc.exists()) {
      const userData = userDoc.data() as User;
      return { user: userData };
    } else {
      return { error: "User not found" };
    }
  } catch (error: any) {
    return { error: error?.message };
  }
};

export const fetchTransactions = async () => {
  try {
    const cookie = await cookies();
    const token = cookie.get("token")?.value;
    if (!token) {
      return { error: "No token found" };
    }

    const { decoded } = await decrypt(token as string);
    if (!decoded?.userId) {
      return { error: "Invalid token" };
    }

    const transactionsQuery = query(
      collection(db, "transactions"),
      where("userId", "==", decoded.userId as string),
      orderBy("createdAt", "desc") // Ensure transactions are ordered by createdAt in descending order
    );

    const transactionsSnapshot = await getDocs(transactionsQuery);
    const trx: Trx[] = [];

    transactionsSnapshot.forEach((doc) => {
      trx.push(doc.data() as Trx);
    });

    return { transactions: trx };
  } catch (error: any) {
    console.error("Error fetching transactions:", error); // Log the full error for debugging
    return { error: error?.message || "An error occurred" };
  }
};

export const fetchTransactionById = async (id: string) => {
  try {
    const transactionDoc = await getDoc(doc(db, "transactions", id));
    if (transactionDoc.exists()) {
      return { transaction: transactionDoc.data() as Trx };
    } else {
      return { error: "Transaction not found" };
    }
  } catch (error: any) {
    return { error: error?.message || "An error occurred while fetching the transaction" };
  }
};

export type Trx = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "successfull" | "declined";
  type: string;
  userId: string;
  userEmail: string;
  createdAt: number;
  updatedAt: number;
  sender?: string;
  beneficiary?: string;
};

export type User = {
  accountNumber: string;
  firstName: string;
  middleName: string;
  lastName: string;
  residentialAddress: string;
  city: string;
  state: string;
  zipCode: string;
  nationality: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  employmentStatus: string;
  accountType: string;
  currency: string;
  transactionPin: string;
  nextOfKin: string;
  nextOfKinAddress: string;
  relationship: string;
  nextOfKinPhone: string;
  nextOfKinEmail: string;
  balance: number;
  createdAt: number;
  id: string;
  role: "user";
  status: "active" | "banned";
  tax?: boolean;
  transactionFee?: boolean;
  passportUrl: "";
};
