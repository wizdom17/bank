import type { Metadata } from "next";
import "../../globals.css";
import { fetchUser } from "@/actions/user";
import Sidebar from "@/components/admin/SideBar";
import Header from "@/components/admin/Header";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard",
};

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = await fetchUser();
  return (
    <main className="flex h-screen overflow-y-hidden">
      <Sidebar />
      <div className="w-full bg-[#f3f3f3] overflow-y-auto">
        <div className="w-[100%] overflow-x-hidden">
          <iframe
            src="//www.exchangerates.org.uk/widget/ER-LRTICKER.php?w=1300&s=1&mc=GBP&mbg=F0F0F0&bs=yes&bc=000044&f=verdana&fs=10px&fc=000044&lc=000044&lhc=FE9A00&vc=FE9A00&vcu=008000&vcd=FF0000&"
            width="1300"
            height="30"
            className="w-full"
          />
        </div>
        <Header user={user} />
        <div className="p-10 px-5 sm:px-10">{children}</div>
      </div>
    </main>
  );
}
