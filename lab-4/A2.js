// 2.	Create a program that joins "users", "arjun", "documents", "project" into a single path using path.join().

const path = require("path");
const join = path.join("user", "arjun", "document", "project");

console.log(join);
