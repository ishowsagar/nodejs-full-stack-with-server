import path from "node:path";
import fs from "node:fs/promises";
import { getContentType } from "./getContentType.js";
import { sendResponse } from "./sendResponse.js";

export async function serveStatic(baseDir, req, res) {
  //* - Store index.html as a buffer in a const ‘content’.
  const publicPath = path.join(baseDir, "public");
  const filePath = path.join(
    publicPath,
    req.url === "/" ? "index.html" : req.url
  );
  const contentTypesExtensions = path.extname(filePath);
  const contentType = getContentType(contentTypesExtensions);
  try {
    const contentToDisplay = await fs.readFile(filePath);
    sendResponse(res, 200, contentType, contentToDisplay);
  } catch (err) {
    const Error_File_Path = path.join(baseDir, "public", "404.html");
    if (err.code === "ENOENT") {
      const contentToDisplay = await fs.readFile(Error_File_Path);
      sendResponse(res, 404, "text/html", contentToDisplay);
    } else {
      sendResponse(
        res,
        500,
        "text/html",
        ` <html>
          <h1>Server Error: ${err.code}</h1>
        </html>`
      );
    }
    console.error(err.code);
  }
}
