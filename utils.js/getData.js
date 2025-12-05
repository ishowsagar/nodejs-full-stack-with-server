import path from "node:path";
import fs from "node:fs/promises";
export async function getData() {
  try {
    const filePath = path.join("data", "data.json");
    // ! parsing data here because once dat will be posted we willl parse to show that content there.
    const ParsedData = JSON.parse(await fs.readFile(filePath, "utf8"));
    return ParsedData;
  } catch (err) {
    console.error(err);
    // ! don't want to send a res of undefined or error but empty array
    return [];
  }
}
// ! how filePath worked correctly to target jsonfile even we did not account for full path with base directory we did prev
// as we already in server --> means parent/root directory to all dir/files
// --> so we declare a relative path --> as we in root --> navigate to data --> data.json file
