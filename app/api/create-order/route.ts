import { NextRequest, NextResponse } from "next/server";
import RazorPay from "razorpay";

export async function POST(req: NextRequest) {
  const razorpay = new RazorPay({
    key_id: "rzp_test_RY6TCkjC1RItQD",
    key_secret: "O1Y2YCL1rUyNlTjJf4FRP7lO",
  });

  const { amount } = await req.json();

  if (!amount) {
    return NextResponse.json({ error: "Amount required." }, { status: 400 });
  }

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "order_rec",
    });

    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
