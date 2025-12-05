import { getData } from "../utils.js/getData.js";
import { sendResponse } from "../utils.js/sendResponse.js";
import { parseJsonBody } from "../utils.js/parseJsonBody.js";
import { sanitizedInput } from "../utils.js/sanitizedInput.js";
import { addNewSighting } from "../utils.js/addNewSighting.js";
import { sightingEvents } from "../events/sightingEvents.js";
import { stories } from "../data/stories.js";

//* handleGet : handles when client makes an "GET" Req
export async function handleGet(res) {
  const parsedData = await getData();
  const stringifiedData = JSON.stringify(parsedData);
  sendResponse(res, 200, "application/json", stringifiedData);
}

//* handlePost : handles when client makes an "POST" Req
export async function handlePost(req, res) {
  //   console.log("POST REQUEST HAS BEEN RECIEVED!");
  try {
    // parseJSONBody() will collect and parse the incoming JSON✅
    const parsedBody = await parseJsonBody(req);
    // santizeData()✅
    const sanitizedBody = sanitizedInput(parsedBody);
    // addNewSighting() will do the donkey work of adding the data to our dataset✅
    await addNewSighting(sanitizedBody);
    // * we signaL here some event is emitted --> fire the funtionality that it triggers.
    sightingEvents.emit("sighting-added", sanitizedBody);
    sendResponse(res, 201, "application/json", JSON.stringify(sanitizedBody));
  } catch (err) {
    sendResponse(res, 400, "application/json", JSON.stringify({ error: err }));
  }
  // console.log(rawBody);
}
// sendResponse()✅

export async function handleNews(req, res) {
  // ! required set of setHeaders to make an open connection
  // * we send response with response as data & headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.statusCode = 200;

  setInterval(() => {
    let randomIndex = Math.floor(Math.random() * stories.length);

    res.write(
      `data: ${JSON.stringify({
        event: "news-update",
        story: stories[randomIndex],
      })}\n\n`
    );
  }, 3000);
}
