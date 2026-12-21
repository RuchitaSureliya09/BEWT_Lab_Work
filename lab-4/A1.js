const path = require("path");
const fullpath = __filename;

console.log("Full Path : ", fullpath);
console.log("Directory : ", path.dirname(fullpath));
console.log("File : ", path.basename(fullpath));
console.log("Extention : ", path.extname(fullpath));
