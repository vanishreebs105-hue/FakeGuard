

"""
Email service — sends OTP codes via Gmail SMTP using Python's built-in smtplib.
No external email dependencies — avoids version conflicts.
"""
import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.utils import formataddr

from app.config import settings
import os
import json
import urllib.request


def _build_html_body(otp: str, purpose: str) -> str:
    return f"""
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px;">
      <div style="text-align: center; padding-bottom: 20px; border-bottom: 1px solid #ece7db;">
        <h1 style="margin: 0; font-size: 22px; color: #0f3a3f; letter-spacing: -0.02em;">
          FakeGuard
        </h1>
        <p style="margin: 4px 0 0; font-size: 12px; color: #767a83;">
          Account Intelligence
        </p>
      </div>

      <div style="padding: 28px 0;">
        <h2 style="font-size: 18px; color: #14161a; margin: 0 0 12px;">
          Your verification code
        </h2>
        <p style="font-size: 14px; color: #4a4d55; line-height: 1.6; margin: 0 0 24px;">
          Use the code below to {purpose}. This code will expire in
          {settings.otp_expire_minutes} minutes.
        </p>

        <div style="background: #f7f5ef; border: 1px solid #e4dfd2; border-radius: 10px; padding: 20px; text-align: center;">
          <div style="font-family: 'Courier New', monospace; font-size: 32px; letter-spacing: 8px; font-weight: 700; color: #0f3a3f;">
            {otp}
          </div>
        </div>

        <p style="font-size: 13px; color: #767a83; margin: 24px 0 0; line-height: 1.6;">
          If you did not request this code, you can safely ignore this email.
        </p>
      </div>

      <div style="border-top: 1px solid #ece7db; padding-top: 16px; text-align: center;">
        <p style="font-size: 11px; color: #a3a6ae; margin: 0;">
          FakeGuard · Account Intelligence Platform
        </p>
        <p style="font-size: 11px; color: #a3a6ae; margin: 4px 0 0;">
          This is an automated message — please do not reply.
        </p>
      </div>
    </div>
    """


def send_otp_email(
    to_email: str,
    otp: str,
    purpose: str = "verify your account"
) -> None:

    api_key = os.environ["BREVO_API_KEY"]
    sender_email = os.environ["BREVO_SENDER_EMAIL"]

    payload = {
        "sender": {
            "name": "FakeGuard Team",
            "email": sender_email
        },
        "to": [{"email": to_email}],
        "subject": "FakeGuard — Your verification code",
        "htmlContent": _build_html_body(otp, purpose)
    }

    request = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        method="POST"
    )

    with urllib.request.urlopen(request, timeout=20):
        pass