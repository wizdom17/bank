import { fetchUser } from "@/actions/user";
import Profile from "@/components/dashboard/Profile";


const Page = async () => {
  const {user} = await fetchUser()
  return (
    <Profile user={user} />
  );
};

export default Page;
