import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, subject, message } = body;

        if (!name || !email || !phone || !subject || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // TODO: In production, send email notification
        console.log("📬 New contact message:", { name, email, phone, subject, message });

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Contact error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
