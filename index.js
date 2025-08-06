const http = require("http");
const qs = require("querystring");

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === "/" && method === "GET") {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <form method="POST" action="/submit">
                Username: <input type="text" name="username"><br>
                Phone Number: <input type="number" name="phone"><br>
                <button type="submit">Submit</button>
            </form>
        `);
    } else if (url === "/submit" && method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const parsedData = qs.parse(body);
            console.log("Form Data:", parsedData);

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(`Hello, ${parsedData.username}. Your phone number is ${parsedData.phone}.`);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end("Not Found");
    }
});

server.listen(8000, (error) => {
    if (error) {
        console.log("Error starting server:", error);
    } else {
        console.log("Server running at http://localhost:8000");
    }
});
