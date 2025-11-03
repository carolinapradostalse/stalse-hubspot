import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { properties } = await req.json();

    const response = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.HUBSPOT_API_KEY}`,
      },
      body: JSON.stringify({ properties }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Erro ao enviar para HubSpot:", error);
      return NextResponse.json({ error }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Erro no servidor:", error);
    return NextResponse.json({ error: "Erro interno ao enviar dados" }, { status: 500 });
  }
}
