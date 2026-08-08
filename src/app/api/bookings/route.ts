import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, carModel, service, utmSource } = body;

    if (!name || !phone || !carModel) {
      return NextResponse.json(
        { error: "Name, phone, and car model are required" },
        { status: 400 }
      );
    }

    const [booking] = await db
      .insert(bookings)
      .values({
        name: name.trim(),
        phone: phone.trim(),
        carModel: carModel.trim(),
        service: service || null,
        utmSource: utmSource || null,
        status: "pending",
      })
      .returning();

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
