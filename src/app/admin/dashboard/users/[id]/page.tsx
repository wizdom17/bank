"use server";
import React from "react";
import { fetchUser } from "@/actions/admin";
import UserProfile from "@/components/admin/UserProfile";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const userId = (await params).id;
  const { user } = await fetchUser(userId);

  return <>{user && <UserProfile user={user} />}</>;
};

export default page;
