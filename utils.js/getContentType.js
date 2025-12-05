//  todo -
// *get a hold of directory containing index.html file✅
// *udate target file to use that parent dir we gotten held of✅
// *check , only set target filePath to index.html --> if, url is / ,
// *otherwise account for all url paths that client would redirect using homepage✅
// * get all dynamicTypes using path.extname(targetFullFilePath)✅
// *set the content-type --> get dynamic type by passing name --> will look for that key
// * return that type

export function getContentType(ext) {
  const types = {
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
  };

  return types[ext.toLowerCase()] || "text/html";
}
