// 3.	Write a program to fix the path="//folder//subfolder////file.txt" using path.normalize() and display the clean normalised path.

const path = require("path");
const invalid = "//folder//subfolder////file.txt";
const valid = path.normalize(invalid);

console.log(valid);
