const http = require("http");
const logger = require("./logger");

const PORT = process.env.PORT || 3000;
const ACCESS_CODE = "QkbpxH";

const sendJson = (res, statusCode, data) => {
    res.writeHead(statusCode, {
        "Content-Type": "application/json",
    });
    res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
    logger(req, res, () => {
        const url = new URL(req.url, `http://${req.headers.host}`);

        if (req.method === "GET" && url.pathname === "/test") {
            const accessCode =
                url.searchParams.get("accessCode") || req.headers["x-access-code"];

            if (accessCode !== ACCESS_CODE) {
                return sendJson(res, 401, {
                    error: "Invalid access code",
                    expected: ACCESS_CODE,
                });
            }

            return sendJson(res, 200, {
                message: "Logger middleware request received",
                accessCode,
            });
        }

        sendJson(res, 404, {
            error: "Route not found",
            availableRoute: `/test?accessCode=${ACCESS_CODE}`,
        });
    });
});

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
    console.log(`Use /test?accessCode=${ACCESS_CODE}`);
});
