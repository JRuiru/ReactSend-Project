/**
 * Send a test email using a rendered React Email template.
 *
 * Usage:
 *   npm run test-send -- client-welcome you@email.com
 *   npm run test-send -- client-booking-reminder you@email.com
 */
import "dotenv/config";
import sgMail from "@sendgrid/mail";
import { render } from "@react-email/render";
import * as path from "path";
import { finishEmailHtml } from "./email-html";
import * as fs from "fs";

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
if (!SENDGRID_API_KEY) {
  console.error("Missing SENDGRID_API_KEY in .env");
  process.exit(1);
}

// You need a verified sender in SendGrid
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@seemyhealth.ai";

sgMail.setApiKey(SENDGRID_API_KEY);

// Load template map for subject lines
const MAP_PATH = path.resolve(__dirname, "../template-map.json");
const templateMap = JSON.parse(fs.readFileSync(MAP_PATH, "utf-8"));

// Test data for each template — SendGrid {{variables}} get replaced with these
const TEST_DATA: Record<string, Record<string, string>> = {
  "client-welcome": {
    first_name: "John",
    user_id: "test-user-123",
  },
  "client-booking-reminder": {
    first_name: "John",
    doctor_name: "Dr. Sarah Chen",
    doctor_specialty: "Cardiologist",
    appointment_date: "May 20, 2026",
    appointment_time: "10:30 AM",
    appointment_id: "appt-001",
    visit_type: "In-Person",
    location: "123 Health St, Suite 200, Nairobi",
    duration: "30 minutes",
    time_until: "24 hours",
  },
  "client-family-request": {
    first_name: "Sarah",
    inviter_name: "John",
    invite_id: "invite-001",
  },
  "client-health-report": {
    first_name: "John",
    report_period: "Apr 1 – Apr 30, 2026",
    report_period_label: "month",
    report_id: "report-001",
    avg_steps: "8,420",
    steps_change: "+12%",
    steps_trend: "up",
    avg_sleep: "7.2h",
    sleep_change: "+0.4h",
    sleep_trend: "up",
    avg_heart_rate: "68",
    hr_change: "-2 bpm",
    hr_trend: "down",
    avg_calories: "2,150",
    cal_change: "-5%",
    cal_trend: "down",
    avg_water: "2.1L",
    water_change: "+0.3L",
    water_trend: "up",
    workouts: "14",
    workout_change: "+3",
    workout_trend: "up",
    goal_1_name: "Daily Steps",
    goal_1_progress: "8,420",
    goal_1_target: "10,000",
    goal_1_percent: "84%",
    goal_2_name: "Sleep Duration",
    goal_2_progress: "7.2h",
    goal_2_target: "8h",
    goal_2_percent: "90%",
    goal_3_name: "Weekly Workouts",
    goal_3_progress: "3.5",
    goal_3_target: "4",
    goal_3_percent: "88%",
    avg_bp: "118/76",
    resting_hr: "62",
    avg_hrv: "45",
    avg_spo2: "97",
    current_weight: "74.2 kg",
    avg_mood_emoji: "😊",
    avg_mood: "Good",
    journal_count: "12",
    mood_streak: "8",
  },
};

function replacePlaceholders(html: string, data: Record<string, string>): string {
  let result = html;
  for (const [key, value] of Object.entries(data)) {
    result = result.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
  }
  return result;
}

async function main() {
  const templateKey = process.argv[2];
  const toEmail = process.argv[3];

  if (!templateKey || !toEmail) {
    console.log("\nUsage: npm run test-send -- <template> <email>\n");
    console.log("Available templates:");
    for (const key of Object.keys(templateMap)) {
      console.log(`  ${key}`);
    }
    console.log("\nExample: npm run test-send -- client-welcome john@example.com\n");
    process.exit(0);
  }

  if (!templateMap[templateKey]) {
    console.error(`Template "${templateKey}" not found in template-map.json`);
    process.exit(1);
  }

  const testData = TEST_DATA[templateKey];
  if (!testData) {
    console.error(`No test data defined for "${templateKey}" — add it to scripts/test-send.ts`);
    process.exit(1);
  }

  console.log(`\nRendering "${templateKey}"...`);

  const mod = await import(
    path.resolve(__dirname, `../emails/templates/${templateMap[templateKey].module}.tsx`)
  );
  const Component = mod.default;
  let html = finishEmailHtml(await render(Component()));

  // Replace SendGrid {{variables}} with test data
  html = replacePlaceholders(html, testData);

  // Also replace subject placeholders
  let subject = templateMap[templateKey].subject;
  subject = replacePlaceholders(subject, testData);

  console.log(`Sending to ${toEmail}...`);
  console.log(`Subject: ${subject}`);
  console.log(`From: ${FROM_EMAIL}`);

  try {
    await sgMail.send({
      to: toEmail,
      from: FROM_EMAIL,
      subject,
      html,
    });
    console.log(`\n✓ Sent! Check ${toEmail}\n`);
  } catch (err: any) {
    console.error("\n✗ Failed:", err?.response?.body || err.message);
    process.exit(1);
  }
}

main();
