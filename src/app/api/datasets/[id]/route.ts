import { NextResponse } from "next/server";
import { datasetsDB } from "@/lib/db";

export async function GET(request: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const dataset = datasetsDB.find((ds) => ds.id === id);

    if (!dataset) {
      return NextResponse.json({ error: "Dataset not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, dataset });
  } catch (err) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
