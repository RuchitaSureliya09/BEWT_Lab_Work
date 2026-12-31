// 1.	Write a Node.js program that prints the directory name, file name, file extension, and full path of the code file.

const path = require("path");
const fullpath = __filename;

console.log("Full Path : ", fullpath);
console.log("Directory : ", path.dirname(fullpath));
console.log("File : ", path.basename(fullpath));
console.log("Extention : ", path.extname(fullpath));
