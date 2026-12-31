// 4.	Write a program that parses the given URL, Print protocol, hostname, pathname, and query parameters separately.

const { URL } = require("url");
const myURL = new URL("https://www.example.com:2026/admin?id=128&name=Ruchita");

console.log("Protocol = ", myURL.protocol);
console.log("Hostname = ", myURL.hostname);
console.log("Pathname = ", myURL.pathname);
console.log("Id = ", myURL.searchParams.get("id"));
console.log("Name = ", myURL.searchParams.get("name"));
