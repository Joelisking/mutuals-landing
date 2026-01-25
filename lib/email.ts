import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string): Promise<boolean> {
  try {
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Mutuals+ <noreply@mutualsplus.com>",
      to: email,
      subject: "Welcome to the Mutuals+ Community!",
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
  <title>Welcome to Mutuals+</title>
</head>
<body>
  <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #333;">
    <h1 style="font-size: 24px; font-weight: 500; margin-bottom: 30px; color: #000;">
      Mutuals<span style="color: #1ecbe1;">+</span>
    </h1>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      You're on the list!
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      Thanks for joining the Mutuals+ community. We're building something extraordinary — where culture meets community — and you'll be among the first to experience it.
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
      We'll keep you updated on our launch and share exclusive content along the way.
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-bottom: 10px;">
      While you're here, stay connected:
    </p>

    <ul style="font-size: 16px; line-height: 1.8; padding-left: 0; list-style: none; margin-bottom: 30px;">
      <li style="margin-bottom: 8px;">🎧 Curated sounds: <a href="https://open.spotify.com/user/31tc2jki3w4bc7dzmbiwxwui6g7m" style="color: #1ecbe1; text-decoration: none;">Explore Playlists</a></li>
      <li style="margin-bottom: 8px;">📲 Follow us on Instagram & X: <a href="https://instagram.com/mutualsplus" style="color: #1ecbe1; text-decoration: none;">@mutualsplus</a></li>
      <li style="margin-bottom: 8px;">🎬 Subscribe on YouTube: <a href="https://www.youtube.com/@mutualsplus" style="color: #1ecbe1; text-decoration: none;">@mutualsplus</a></li>
    </ul>

    <p style="font-size: 16px; line-height: 1.6; margin-top: 30px;">
      With love,<br/>
      <strong>Mutuals+</strong>
    </p>

    <p style="font-size: 12px; color: #999; margin-top: 40px;">
      &copy; ${new Date().getFullYear()} Mutuals+. All rights reserved.
    </p>
  </div>
</body>
</html>
  `.trim();
}
