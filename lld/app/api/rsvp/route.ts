import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const esc = (s: string) =>
  s
    .replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string)
    .replace(/[^\x00-\x7F]/g, (c) => `&#x${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()};`);

function html(noms: string, mail: string, presence: string, rows: [string, string][], message: string) {
  const ok = presence.startsWith("Oui");
  const badge = ok
    ? "background:#e9f4e9;border:1px solid #b9dcb9;color:#2e7d32"
    : "background:#fdeaea;border:1px solid #ecc0c0;color:#b3202a";
  const trs = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid #f0ebe2;color:#9b111e;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;vertical-align:top;width:42%">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #f0ebe2;color:#2a2525;font-size:15px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("");
  const bloc = message
    ? `<div style="margin-top:20px;padding:14px 18px;background:#faf7f0;border-left:3px solid #9b111e;border-radius:4px;color:#4a4442;font-style:italic;font-size:15px">${esc(message).replace(/\n/g, "<br>")}</div>`
    : "";
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#f5f1ea">
<div style="background:#f5f1ea;padding:36px 14px;font-family:Georgia,'Times New Roman',serif">
  <div style="max-width:540px;margin:0 auto;background:#ffffff;border:1px solid #e4ddd0;border-radius:12px;overflow:hidden">
    <div style="background:#6e0d16;padding:24px;text-align:center">
      <p style="margin:0;font-size:26px;color:#f5f1ea;font-style:italic">Laetitia &amp; Damien</p>
      <p style="margin:8px 0 0;font-size:11px;letter-spacing:4px;color:#e6c7ca">26 . 06 . 2027</p>
    </div>
    <div style="padding:26px 30px">
      <p style="margin:0 0 14px;font-size:18px;color:#171313">Vous avez re&ccedil;u une r&eacute;ponse de <b>${esc(noms)}</b></p>
      <p style="margin:0 0 18px"><span style="display:inline-block;padding:5px 16px;border-radius:999px;font-size:14px;${badge}">${esc(presence)}</span></p>
      <table style="width:100%;border-collapse:collapse"><tr><td style="padding:10px 0;border-bottom:1px solid #f0ebe2;color:#9b111e;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;width:42%;vertical-align:top">E-mail</td><td style="padding:10px 0;border-bottom:1px solid #f0ebe2;font-size:15px"><a href="mailto:${esc(mail)}" style="color:#9b111e">${esc(mail)}</a></td></tr>${trs}</table>
      ${bloc}
    </div>
  </div>
  <p style="text-align:center;font-size:12px;color:#a39a90;margin:16px 0 0">R&eacute;ponse envoy&eacute;e depuis votre faire-part</p>
</div>
</body></html>`;
}

export async function POST(req: Request) {
  const f = await req.formData();
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const noms = get("noms"), mail = get("mail"), presence = get("presence"), message = get("message");
  if (!noms || !mail) return NextResponse.json({ error: "missing fields" }, { status: 400 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.RSVP_TO || user;
  if (!user || !pass || !to) return NextResponse.json({ error: "email not configured" }, { status: 500 });

  const rows: [string, string][] = [
    ["Présence", presence],
    ["Nombre d'adultes", get("a")],
    ["Enfants (nombre et âges)", get("e")],
    ["Régimes et allergies", get("r")],
    ["Besoin d'un hébergement ?", get("hebergement")],
  ];

  try {
    const t = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await t.sendMail({
      from: `"Mariage Laetitia & Damien" <${user}>`,
      to,
      replyTo: mail,
      subject: `Vous avez reçu une réponse de ${noms}`,
      html: html(noms, mail, presence, rows, message).replace(/[^\x00-\x7F]/g, (c) => `&#x${(c.codePointAt(0) ?? 0).toString(16).toUpperCase()};`),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "send failed" }, { status: 500 });
  }
}
