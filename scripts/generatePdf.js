// Turns dist/**/print.html into public/**/resume.pdf, one per language, with the
// Brave browser on this Mac. Set BROWSER to the path of another Chromium browser
// to use that. It talks to the browser over the DevTools protocol, because
// Brave's own --print-to-pdf option never finishes.
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { LANGUAGES } = require("../src/content.js");

const browser =
  process.env.BROWSER ||
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const root = path.resolve(__dirname, "..");
// A throwaway profile, so this never touches the one you browse with.
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));

const child = spawn(
  browser,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
const exited = new Promise((resolve) => child.once("close", resolve));

function browserAddress() {
  return new Promise((resolve, reject) => {
    let log = "";
    child.once("error", reject);
    child.once("exit", () => reject(new Error(`The browser quit: ${log}`)));
    child.stderr.on("data", (data) => {
      log += data;
      const match = log.match(/DevTools listening on (ws:\S+)/);
      if (match) resolve(match[1]);
    });
  });
}

async function connect(address) {
  const socket = new WebSocket(address);
  const replies = new Map();
  const listeners = new Set();
  let lastId = 0;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
      for (const listener of listeners) listener(message);
      return;
    }
    const { resolve, reject } = replies.get(message.id);
    replies.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  };
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error("Could not reach the browser"));
  });
  return {
    send: (method, params, sessionId) =>
      new Promise((resolve, reject) => {
        lastId += 1;
        replies.set(lastId, { resolve, reject });
        socket.send(JSON.stringify({ id: lastId, method, params, sessionId }));
      }),
    once: (method) =>
      new Promise((resolve) => {
        const listener = (message) => {
          if (message.method !== method) return;
          listeners.delete(listener);
          resolve();
        };
        listeners.add(listener);
      }),
  };
}

async function generate() {
  const { send, once } = await connect(await browserAddress());
  const { targetId } = await send("Target.createTarget", {
    url: "about:blank",
  });
  const { sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  await send("Page.enable", {}, sessionId);

  for (const lang of LANGUAGES) {
    const folder = lang === LANGUAGES[0] ? "" : lang;
    const input = path.join(root, "dist", folder, "print.html");
    const output = path.join(root, "public", folder, "resume.pdf");
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: pathToFileURL(input).href }, sessionId);
    await loaded;
    await send(
      "Runtime.evaluate",
      {
        expression: "document.fonts.ready.then(() => true)",
        awaitPromise: true,
      },
      sessionId,
    );
    const { data } = await send(
      "Page.printToPDF",
      {
        printBackground: true,
        preferCSSPageSize: true,
        generateTaggedPDF: true,
        generateDocumentOutline: true,
      },
      sessionId,
    );
    const pdf = Buffer.from(data, "base64");
    const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g).length;
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, pdf);
    console.log(`${path.relative(root, output)}: ${pages} pages`);
    if (pages !== 2) {
      console.warn("  Expected 2 pages. Shorten the text or adjust print.css.");
    }
  }
}

const timeout = setTimeout(() => {
  console.error("The browser took too long");
  process.exitCode = 1;
  child.kill("SIGKILL");
}, 45_000);

Promise.race([
  generate(),
  exited.then(() => {
    throw new Error("The browser quit before the PDFs were done");
  }),
])
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    clearTimeout(timeout);
    child.kill();
    if (child.pid) await exited;
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    process.exit();
  });
