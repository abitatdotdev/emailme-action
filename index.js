import core from "@actions/core";

const secret = core.getInput("secret", { required: true });
const subject = core.getInput("subject", { required: true });
const type = core.getInput("type") || "text";
const text = core.getInput("text");
const html = core.getInput("html");

const payload = { type, subject, ...(text && { text }), ...(html && { html }) };

try {
  const res = await fetch("https://emailabitat.val.run/", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Secret": secret },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => res.statusText);
    core.setFailed(`emailme: ${res.status} ${body}`);
  }
} catch (err) {
  core.setFailed(err.message);
}
