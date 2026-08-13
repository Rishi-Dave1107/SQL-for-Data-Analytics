import { NextResponse } from "next/server";

/**
 * Newsletter signup: forwards the email to Buttondown server-side so the
 * API key never reaches the browser. Reads BUTTONDOWN_API_KEY from env.
 */
export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body.email ?? "").trim();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const apiKey = process.env.BUTTONDOWN_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Newsletter is not configured" },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.buttondown.com/v1/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Token ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email_address: email, tags: ["governance-wire"] }),
  });

  // 201 created; 400 with "already subscribed" is treated as success so the
  // visitor never sees an error for double subscribing.
  if (res.ok) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  const detail = await res.text();
  if (res.status === 400 && detail.toLowerCase().includes("already")) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  return NextResponse.json({ error: "Subscribe failed" }, { status: 502 });
}
