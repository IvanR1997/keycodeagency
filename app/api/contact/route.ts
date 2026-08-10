import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(1).max(50),
  company: z.string().trim().max(200).optional().or(z.literal("")),
  service: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Neispravan zahtev." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Neka polja nisu ispravno popunjena.", errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, email, phone, company, service, message } = parsed.data;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error(
      "Contact form submission received, but SMTP_HOST/SMTP_USER/SMTP_PASS are not configured. See .env.example."
    );
    return NextResponse.json(
      {
        ok: false,
        message:
          "Slanje poruka trenutno nije podešeno na serveru. Molimo kontaktirajte nas direktno na " +
          siteConfig.email,
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT ? Number(SMTP_PORT) : 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Key Code Agency — sajt" <${SMTP_USER}>`,
      to: CONTACT_TO_EMAIL || siteConfig.email,
      replyTo: email,
      subject: `Novi upit sa sajta — ${service}`,
      text: [
        `Ime: ${name}`,
        `Email: ${email}`,
        `Telefon: ${phone}`,
        `Kompanija: ${company || "-"}`,
        `Usluga: ${service}`,
        "",
        "Poruka:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true, message: "Upit je uspešno poslat." });
  } catch (error) {
    console.error("Failed to send contact form email:", error);
    return NextResponse.json(
      { ok: false, message: "Došlo je do greške prilikom slanja. Pokušajte ponovo kasnije." },
      { status: 500 }
    );
  }
}
