import { getData } from "./getData.js";
import path from "node:path";
import fs from "fs/promises";
export async function addNewSighting(newSighting) {
  // * pushing new obj to dataArray to display while mappingg &
  // * writing it too to actually add data by writing it over
  try {
    const dataArr = await getData();
    //* pushing the object chunk data got from POST req
    dataArr.push(newSighting);
    const stringifiedData = JSON.stringify(dataArr, null, 2);
    // ! relative path ( from root/parent dir) to (target)file where we wanna write to
    const relative_path = path.join("data", "data.json");
    // * note --> null,2 is just for indentation purpose
    await fs.writeFile(relative_path, stringifiedData, "utf8");
  } catch (err) {
    throw new Error(err);
  }
}
// POST BODY CHUNK OBJECT --> {
//   location: 'sdgf3v',
//   timeStamp: '4 December 2025 at 16:09',
//   text: '345ct35ct3',
//   title: 'wc'
// }
