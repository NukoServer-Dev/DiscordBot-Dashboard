import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
    const result = await auth.api.signOut({ headers: request.headers, asResponse: true });
    const response = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    for (const cookie of result.headers.getSetCookie()) {
        response.headers.append("set-cookie", cookie);
    }
    return response;
}