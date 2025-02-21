import { fetchUser } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React from "react";

const Page = async () => {
  const {user} = await fetchUser()
  return (
    <div className="flex flex-col lg:flex-row gap-y-5 gap-x-5">
      <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-lg shadow-black/10">
        <h2 className="text-xl font-medium text-gray-500 mb-6">MY PROFILE</h2>
        <div className="space-y-8">
          {/* Name Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-gray-500">First Name</label>
              <Input
                value={user?.firstName}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Middle Name</label>
              <Input
                value={user?.middleName}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Last Name</label>
              <Input
                value={user?.lastName}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
          </div>

          {/* Address Section */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="space-y-2 md:col-span-2">
              <label className="text-gray-500">Address</label>
              <Input
                value={user?.residentialAddress}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">City</label>
              <Input
                value={user?.city}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">State</label>
              <Input
                value={user?.state}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Zip Code</label>
              <Input
                value={user?.zipCode}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Country</label>
              <Input disabled value={user?.nationality} className="bg-[#F8FAFC] border-gray-200" />
            </div>
          </div>

          {/* Contact/Personal Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="space-y-2 md:col-span-2">
              <label className="text-gray-500">Email</label>
              <Input
                value={user?.email}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Phone</label>
              <Input
                value={user?.phoneNumber}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Date of Birth</label>
              <Input
                value={user?.dateOfBirth}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-500">Gender</label>
              <Input
                value={user?.gender}
                disabled
                className="bg-[#F8FAFC] border-gray-200"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[400px] sm:w-[300px] w-full shadow-lg shadow-black/10 col-span-1 rounded-lg p-8 flex flex-col items-center justify-center gap-y-5 green-gradient">
        <div className="rounded-full border-[4px] border-white">
          <Image
            src={"/user.png"}
            alt="user"
            width={130}
            height={130}
            className="object-contain"
          />
        </div>
        <p className="text-sm">Welcome!</p>
        <p className="font-sans uppercase">{user?.firstName}{" "}{user?.lastName}</p>
        <Input type="file"/>
        <Button className="uppercase p-4 py-2 text-sm bg-[#424346] rounded-lg">
          Upload Passport
        </Button>
      </div>
    </div>
  );
};

export default Page;
