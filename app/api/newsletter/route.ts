import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: "Invalid email" }, { status: 400 });
        }

        // TODO: In production, add to email list (Mailchimp, ConvertKit, etc.)
        console.log("📧 Newsletter subscription:", email);

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Newsletter error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
