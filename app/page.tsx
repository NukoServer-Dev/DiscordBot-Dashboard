import { auth } from "@/lib/auth";
import { LoginButton } from "./components/auth/LoginButton";
import { headers } from "next/headers";
import LogoutButton from "./components/auth/LogoutButton";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className="flex flex-col">
      <h1 className="text-4xl text-white mb-10 flex items-center gap-2">
        <img className="w-10 h-10 rounded-full" src={session?.user?.image ?? "https://cdn.discordapp.com/embed/avatars/0.png"} />
        {session ? session.user.name : "ログインが必要です。"}
      </h1>

      {!session ? <LoginButton /> : <LogoutButton />}
    </div>
  );
}
