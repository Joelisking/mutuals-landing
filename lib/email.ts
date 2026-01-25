import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string): Promise<boolean> {
  try {
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Mutuals+ <noreply@mutualsplus.com>",
      to: email,
      subject: "You're tapped in.",
      html: getWelcomeEmailHtml(),
    });

    if (error) {
      console.error("Failed to send welcome email:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error sending welcome email:", error);
    return false;
  }
}

function getWelcomeEmailHtml(): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>You're tapped in</title>
</head>
<body>
  <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #333;">
    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      You're in early — appreciate you.
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      We're behind the scenes tuning the signal — building, refining, and lining things up the right way.
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      When we go live, you'll hear it first.
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-top: 30px;">
      Talk soon.<br/>
      — <strong>Mutuals+</strong>
    </p>
  </div>
</body>
</html>
  `.trim();
}
