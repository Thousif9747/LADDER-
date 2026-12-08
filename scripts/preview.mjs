import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".css": "text/css", ".js": "text/javascript", ".xml": "application/xml",
  ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".woff2": "font/woff2", ".woff": "font/woff",
};

try {
  await stat(resolve(root, "index.html"));
} catch {
  console.error("Run npm run build before starting the static preview.");
  process.exit(1);
}

createServer(async (request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  let file = resolve(root, "." + pathname);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(404).end();
    return;
  }
  let status = 200;
  try {
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: pathname + "/" }).end();
        return;
      }
      file = resolve(file, "index.html");
      await stat(file);
    }
  } catch {
    status = 404;
    file = resolve(root, "404.html");
  }
  response.writeHead(status, { "Content-Type": types[extname(file)] || "application/octet-stream" });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file).on("error", () => response.end()).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Preview at http://127.0.0.1:${port}/`));
