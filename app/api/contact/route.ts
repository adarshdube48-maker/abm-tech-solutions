import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const message = formData.get("message")?.toString() || "";
    const cv = formData.get("cv");

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email and message are required.",
        },
        { status: 400 }
      );
    }

    // Prepare CV attachment
    const attachments = [];

    if (cv instanceof File && cv.size > 0) {
      const buffer = Buffer.from(await cv.arrayBuffer());

      attachments.push({
        filename: cv.name,
        content: buffer,
      });
    }

    // Send email
    const { data, error } = await resend.emails.send({
      from: "ABM Tech Solutions <onboarding@resend.dev>",
      to: [process.env.RESEND_TO_EMAIL!],
      replyTo: email,
      subject: `New Contact Form Submission - ${name}`,

      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2 style="color: #2563eb;">
            New Contact Form Submission
          </h2>

          <p>
            <strong>Name:</strong> ${name}
          </p>

          <p>
            <strong>Email:</strong> ${email}
          </p>

          <p>
            <strong>Message:</strong>
          </p>

          <div
            style="
              padding: 15px;
              background: #f8fafc;
              border-radius: 8px;
              white-space: pre-wrap;
            "
          >
            ${message}
          </div>

          ${
            cv instanceof File && cv.size > 0
              ? `<p><strong>CV:</strong> ${cv.name}</p>`
              : `<p><strong>CV:</strong> No CV attached</p>`
          }

          <hr />

          <p style="color: #64748b; font-size: 13px;">
            This message was submitted through the ABM Tech Solutions website.
          </p>
        </div>
      `,

      attachments,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to send email.",
        },
        { status: 500 }
      );
    }

    console.log("EMAIL SENT SUCCESSFULLY:", data);

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    );
  }
}