import { auth } from "@/lib/auth";
import { Trash } from "lucide-react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function PurgeMe() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  return (
    <div>
        <h1 className="text-4xl text-white mb-10 flex items-center gap-2">
            <img src="https://cdn.discordapp.com/avatars/1574720330579181608/0a3cc47acb646ee784d31631d4b94d88.png" className="w-10 h-10 rounded-full" />
            PurgeMe
        </h1>

        <p className="text-2xl mb-10">自分のメッセージを<br/>削除できるDiscordBotです。</p>

        <a
            href="https://canary.discord.com/oauth2/authorize?client_id=1574720330579181608" 
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
            導入する
        </a>
    </div>
  );
}
