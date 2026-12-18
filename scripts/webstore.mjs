// Chrome Web Store API v2 helper: `node scripts/webstore.mjs status | upload | publish | cancel`.
//   status   prints the live version and any submission under review (read-only)
//   upload   uploads dist/new-tab-next-to-current.zip as a draft (run `npm run package` first)
//   publish  submits the draft for review; it goes live automatically once approved
//   cancel   withdraws the submission that is under review (the draft stays)
// Needs CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN and CWS_PUBLISHER_ID in the environment
// (see https://developer.chrome.com/docs/webstore/using-api). Never prints the credentials.
import { readFile } from "node:fs/promises";

const API = "https://chromewebstore.googleapis.com";
const ITEM_ID = process.env.CWS_ITEM_ID || "ecckhadadhcehnjhnhjojpojendecmji";
const ZIP = new URL("../dist/new-tab-next-to-current.zip", import.meta.url);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const command = process.argv[2];
if (!["status", "upload", "publish", "cancel"].includes(command)) {
  console.error("Usage: node scripts/webstore.mjs status|upload|publish|cancel");
  process.exit(2);
}
const missing = ["CWS_CLIENT_ID", "CWS_CLIENT_SECRET", "CWS_REFRESH_TOKEN", "CWS_PUBLISHER_ID"].filter(
  (name) => !process.env[name],
);
if (missing.length) {
  console.error(`Missing ${missing.join(", ")} in the environment.`);
  process.exit(2);
}
const item = `publishers/${process.env.CWS_PUBLISHER_ID}/items/${ITEM_ID}`;

async function request(url, options) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const reason = body.error?.message ?? body.error_description ?? body.error ?? "";
    throw new Error(`${options.method} ${new URL(url).pathname} failed: HTTP ${response.status} ${reason}`);
  }
  return body;
}

async function accessToken() {
  const body = await request("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: process.env.CWS_CLIENT_ID,
      client_secret: process.env.CWS_CLIENT_SECRET,
      refresh_token: process.env.CWS_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  return body.access_token;
}

const describe = (revision) =>
  revision ? `${revision.state} ${(revision.distributionChannels ?? []).map((c) => c.crxVersion).join(", ")}`.trim() : "none";

async function status(auth) {
  const body = await request(`${API}/v2/${item}:fetchStatus`, { method: "GET", headers: auth });
  return {
    live: describe(body.publishedItemRevisionStatus),
    submitted: describe(body.submittedItemRevisionStatus),
    lastUpload: body.lastAsyncUploadState ?? "none",
    takenDown: Boolean(body.takenDown),
  };
}

try {
  const auth = { Authorization: `Bearer ${await accessToken()}` };
  if (command === "status") {
    console.log(JSON.stringify(await status(auth), null, 2));
  } else if (command === "upload") {
    let body = await request(`${API}/upload/v2/${item}:upload`, {
      method: "POST",
      headers: auth,
      body: await readFile(ZIP),
    });
    for (let i = 0; body.uploadState === "IN_PROGRESS" && i < 20; i++) {
      await sleep(3000);
      body = { uploadState: (await status(auth)).lastUpload, crxVersion: body.crxVersion };
    }
    if (body.uploadState !== "SUCCEEDED") throw new Error(`upload ended as ${body.uploadState}`);
    console.log(`Uploaded version ${body.crxVersion ?? "(processing)"} as a draft.`);
  } else if (command === "cancel") {
    await request(`${API}/v2/${item}:cancelSubmission`, { method: "POST", headers: auth });
    console.log(`Cancelled. Now: ${JSON.stringify(await status(auth))}`);
  } else {
    const body = await request(`${API}/v2/${item}:publish`, { method: "POST", headers: auth });
    console.log(`Submitted: ${body.state}`);
    for (const warning of body.warningInfo?.warnings ?? []) console.log(`Warning: ${warning.description}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
