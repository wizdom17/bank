import Info from "@/components/email-templates/Info";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.NEXT_PUBLIC_RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const { user, subject, message } = await req.json();
  if (!user) {
    return NextResponse.json(
      { error: "Please provide an email" },
      { status: 400 }
    );
  } else {
    try {
      const { data, error } = await resend.emails.send({
        from: "SericaCapital <info@teslaglobalorbits.com>",
        to: [user.email],
        subject: subject,
        react: Info({ name: user.firstname, message: message }),
      });

      if (error) {
        return NextResponse.json({ error }, { status: 500 });
      }

      return NextResponse.json(data);
    } catch (error) {
      return NextResponse.json({ error }, { status: 500 });
    }
  }
}
