"use server";

import { Resend } from "resend";
import twilio from "twilio";
import { companyInfo } from "@/lib/landing-data";

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const sendgridKey = process.env.SENDGRID_API_KEY;

const twilioAccountSid = process.env.TWILIO_ACCOUNT_SID;
const twilioApiKey = process.env.TWILIO_API_KEY;
const twilioApiSecret = process.env.TWILIO_API_SECRET;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const twilioSmsTo = process.env.TWILIO_SMS_TO;

const twilioClient =
  twilioApiKey && twilioApiSecret && twilioAccountSid
    ? twilio(twilioApiKey, twilioApiSecret, {
        accountSid: twilioAccountSid,
      })
    : null;

async function sendSmsNotification(message: string) {
  if (!twilioClient || !twilioPhoneNumber || !twilioSmsTo) {
    return;
  }

  try {
    await twilioClient.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to: twilioSmsTo,
    });
  } catch (smsError) {
    console.error("contact action Twilio error", smsError);
  }
}

function normalize(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContact(formData: FormData) {
  const name = normalize(formData.get("name"));
  const company = normalize(formData.get("company"));
  const email = normalize(formData.get("email"));
  const phone = normalize(formData.get("phone"));
  const country = normalize(formData.get("country"));
  const need = normalize(formData.get("need"));
  const projectType = normalize(formData.get("projectType"));
  const lod = normalize(formData.get("lod"));
  const field = normalize(formData.get("field"));
  const projectDetails = normalize(formData.get("projectDetails"));
  const captcha = normalize(formData.get("captcha"));
  const captchaAnswer = normalize(formData.get("captchaAnswer"));
  const honeypot = normalize(formData.get("website"));

  if (honeypot) {
    // silently ignore spam submissions
    return;
  }

  if (captchaAnswer && captcha !== captchaAnswer) {
    // captcha provided but incorrect — ignore and return
    return;
  }

  // Captcha is optional for server-rendered forms. If provided, validate it,
  // but do not reject submissions simply because no captcha was sent.

  if (!name || !email || !phone || !projectDetails) {
    // missing required fields
    return;
  }

  try {
    const html = `
      <h2>New enquiry from the website</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Company:</strong> ${company || "N/A"}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Country:</strong> ${country || "N/A"}</p>
      <p><strong>Need:</strong> ${need || "N/A"}</p>
      <p><strong>Project Type:</strong> ${projectType || "N/A"}</p>
      <p><strong>LOD:</strong> ${lod || "N/A"}</p>
      <p><strong>Field:</strong> ${field || "N/A"}</p>
      <p><strong>Project Details:</strong> ${projectDetails}</p>
    `;

    const smsBody = `New enquiry from ${name}\nEmail: ${email}\nPhone: ${phone}\nNeed: ${need || "N/A"}\nProject type: ${projectType || "N/A"}`;
    let emailSent = false;

    if (sendgridKey) {
      const payload = {
        personalizations: [
          {
            to: [{ email: companyInfo.email }],
            subject: `New enquiry from ${name}`,
          },
        ],
        from: { email: "no-reply@digitaltwinstudios.com", name: companyInfo.name },
        content: [{ type: "text/html", value: html }],
      };

      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sendgridKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`SendGrid error ${response.status}: ${errorText}`);
      }

      emailSent = true;
    } else if (resend) {
      await resend.emails.send({
        from: `${companyInfo.name} <onboarding@resend.dev>`,
        to: [companyInfo.email],
        subject: `New enquiry from ${name}`,
        html,
      });
      emailSent = true;
    } else {
      throw new Error("No email provider configured. Please set SENDGRID_API_KEY or RESEND_API_KEY.");
    }

    await sendSmsNotification(smsBody);

    return emailSent;
  } catch (err) {
    console.error("contact action error", err);
    throw err;
  }
}
