import { db } from "@/firebase";
import { decrypt } from "@/lib/session";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { cookies } from "next/headers";
import { Trx, User } from "./user";

export const fetchAdmin = async () => {
  const cookie = await cookies();
  const token = cookie.get("token")?.value;

  if (!token) {
    return { error: "No token found" };
  }

  const { decoded } = await decrypt(token as string);
  try {
    const userDoc = await getDoc(doc(db, "users", decoded?.userId as string));

    if (userDoc.exists()) {
      const userData = userDoc.data() as Admin;
      return { user: userData };
    } else {
      return { error: "User not found" };
    }
  } catch (error: any) {
    return { error: error?.message };
  }
};

export const fetchUser = async (id: string) => {
  try {
    const userDoc = await getDoc(doc(db, "users", id));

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

export const fetchUsers = async () => {
  const cookie = await cookies();
  const token = cookie.get("token")?.value;

  if (!token) {
    return { error: "No token found" };
  }
  try {
    const users: User[] = [];
    const querySnapshot = await getDocs(
      query(collection(db, "users"), orderBy("createdAt", "desc"))
    );
    querySnapshot.forEach((doc) => {
      users.push(doc.data() as User);
    });
    return { users };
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

export type Admin = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "admin";
};
