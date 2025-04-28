import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json(); // Use req.json() to parse the body
  const zapierWebhookUrl =
    "https://hooks.zapier.com/hooks/catch/22694945/2pd8jit/"; // Replace with your Zapier URL

  console.log("Inside the request");
  await fetch(zapierWebhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  return NextResponse.json({ message: "Signup received" }); // Use NextResponse to return the response
}
