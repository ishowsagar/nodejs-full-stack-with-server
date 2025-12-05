import sanitizeHtml from "sanitize-html";
export function sanitizedInput(inputData) {
  const sanitizedData = {};
  //   ! making an object from dataArr
  for (const [key, val] of Object.entries(inputData)) {
    if (typeof val === "string") {
      sanitizedData[key] = sanitizeHtml(val, {
        //* making a new OBJECT BY TAKING EACH KEY OF DATA ARRAY WE MADE FROM ARRAY,
        //* taking each key --> giving it value from sanitizing each value ( input basically as key is field)
        allowedTags: ["b"],
        allowedAttributes: {},
      });
    } else {
      sanitizedData[key] = val;
    }
  }
  return sanitizedData;
}
