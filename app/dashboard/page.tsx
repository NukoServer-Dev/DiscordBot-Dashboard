import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { LoginButton } from "../components/auth/LoginButton";
import LogoutButton from "../components/auth/LogoutButton";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-4xl text-white mb-10">ログイン成功！</h1>

      {!session ? <LoginButton /> : <LogoutButton />}
    </div>
  );
}
