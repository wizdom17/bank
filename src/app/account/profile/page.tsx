import { fetchUser } from "@/actions/user";
import Profile from "@/components/dashboard/Profile";


// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;


const Page = async () => {
  const {user} = await fetchUser()
  return (
    <Profile user={user} />
  );
};

export default Page;
