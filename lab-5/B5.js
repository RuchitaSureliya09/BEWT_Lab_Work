// 5.	Create a new URL object with base, then append pathname and query, also print the final URL.

// const myURL = new URL()
const myURL = new URL("https://www.example2.com");

myURL.pathname = "/myurl";
console.log("Pathname = ", myURL.pathname);

myURL.searchParams.append("id", "128");
myURL.searchParams.append("username", "Ruchita");

console.log("Id = ", myURL.searchParams.get("id"));

myURL.searchParams.set("id", "120");
myURL.searchParams.set("pass", "12345");

myURL.searchParams.delete("username", "Ruchita");
console.log("URL = ", myURL.href);
