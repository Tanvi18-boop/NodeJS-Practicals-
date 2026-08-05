const fs = require("fs");

fs.writeFileSync("demo.txt", "Welcome to Node.js");

let data = fs.readFileSync("demo.txt", "utf8");
console.log(data);

let buffer = Buffer.from("Hello");
console.log(buffer);

const readStream = fs.createReadStream("demo.txt");

readStream.on("data", (chunk) => {
    console.log(chunk.toString());
});