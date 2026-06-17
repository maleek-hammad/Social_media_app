"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailTemplete = void 0;
const emailTemplete = ({ title = "OTP Verification", otp = "123456" }) => {
    return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>${title}</title>
  </head>

  <body style="margin:0; padding:0; background: #f4f7fb; font-family: Arial, sans-serif;">

    <table width="100%" style="padding:40px 0;">
      <tr>
        <td align="center">

          <table width="420" style="background:#ffffff; border-radius:16px; padding:30px; box-shadow:0 10px 30px rgba(0,0,0,0.1);">

            <!-- Logo -->
            <tr>
              <td align="center" style="padding-bottom:20px;">
                <h2 style="margin:0; color:#4F46E5;">SARAHA_APP</h2>
              </td>
            </tr>

            <!-- Title -->
            <tr>
              <td align="center">
                <h1 style="margin:0; font-size:22px; color:#111827;">${title}</h1>
                <p style="color:#6B7280; font-size:14px; margin-top:10px;">
                  Use the following code to continue
                </p>
              </td>
            </tr>

            <!-- OTP -->
            <tr>
              <td align="center" style="padding:25px 0;">
                <div style="
                  display:inline-block;
                  padding:15px 30px;
                  font-size:28px;
                  letter-spacing:6px;
                  font-weight:bold;
                  color:#fff;
                  background: linear-gradient(135deg, #4F46E5, #06B6D4);
                  border-radius:12px;
                ">
                  ${otp}
                </div>
              </td>
            </tr>

            <!-- Info -->
            <tr>
              <td align="center">
                <p style="color:#6B7280; font-size:13px;">
                  This code will expire in 2 minutes.
                </p>
              </td>
            </tr>

            <!-- Button -->
            <tr>
              <td align="center" style="padding:20px 0;">
                <a href="#" style="
                  text-decoration:none;
                  padding:12px 25px;
                  background:#4F46E5;
                  color:#fff;
                  border-radius:8px;
                  font-size:14px;
                  display:inline-block;
                ">
                  Verify Account
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td align="center" style="padding-top:20px;">
                <p style="font-size:12px; color:#9CA3AF;">
                  If you didn’t request this, you can ignore this email.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};
exports.emailTemplete = emailTemplete;
