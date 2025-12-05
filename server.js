import http from "node:http";
import { serveStatic } from "./utils.js/serveStatic.js";
import { handlePost } from "./handlers/handleRoutes.js";
import { handleGet } from "./handlers/handleRoutes.js";
import { handleNews } from "./handlers/handleRoutes.js";

const PORT = 8000;

// current directory module --> path/location of index.html
//todo - path of resource --> where we want data to flow

const __dirname = import.meta.dirname;

const server = http.createServer(async (req, res) => {
  // ! we are accounting for route  that would stars with http.../api
  if (req.url === "/api") {
    // * and if that is route (endPoint route), client makes a "GET" req of api call
    if (req.method === "GET") {
      return await handleGet(res, req);
    }

    // * and if on same route but client makes a "POST" request to send data
    else if (req.method === "POST") {
      handlePost(req, res);
    }
  }
  //* handle live-update of news
  else if (req.url === "/api/news") {
    return await handleNews(req, res);
  }
  //* when client does not make req of api
  else if (!req.url.startsWith("api")) {
    await serveStatic(__dirname, req, res);
  }
});
server.listen(PORT, () => console.log(`server is running on : ${PORT} `));

//  netstat -ano | findstr :3000
