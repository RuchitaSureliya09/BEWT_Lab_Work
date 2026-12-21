const path = require("path");
const invalid = "//folder//subfolder////file.txt";
const valid = path.normalize(invalid);

console.log(valid);
