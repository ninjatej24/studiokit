import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContactBody = {
  venueName?: string;
  studioName?: string;
  email?: string;
  message?: string;
};

type ApiRequest = {
  method?: string;
  body?: ContactBody | string;
};

type ApiResponse = {
  status: (code: number) => {
    json: (body: Record<string, unknown>) => void;
  };
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Missing RESEND_API_KEY");
    return res.status(500).json({ error: "Server misconfigured" });
  }

  try {
    const body: ContactBody =
      typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};

    const studioName = body.studioName || body.venueName || "";
    const email = body.email || "";
    const message = body.message || "";

    if (!studioName || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const { data, error } = await resend.emails.send({
      from: "StudioKit <onboarding@resend.dev>",
      to: ["tjmath24@gmail.com"],
      subject: `New StudioKit Enquiry from ${studioName}`,
      reply_to: email,
      html: `
        <h2>New StudioKit Enquiry</h2>
        <p><strong>Studio / Brand:</strong> ${studioName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(500).json({ error: "Email failed to send" });
    }

    console.log("Email sent:", data);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}
