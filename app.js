const http = require("http");
const config = require("./config");
const logger = require("./logger");

const server = http.createServer((req, res) => {

    if (req.url === "/health" && req.method === "GET") {

        const data = {
            pid: process.pid,
            nodeVersion: process.version,
            platform: process.platform,
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage()
        };

        res.writeHead(200, {"Content-Type":"application/json"});
        res.end(JSON.stringify(data));

        if (config.NODE_ENV === "development")
            logger.log("INFO", req.method, req.url, 200);

        return;
    }

    res.writeHead(404);
    res.end("Not Found");

    logger.log("ERROR", req.method, req.url, 404);
});

server.listen(config.PORT, config.HOSTNAME, () => {
    console.log(`Server started: http://${config.HOSTNAME}:${config.PORT}`);
});

function gracefulShutdown(signal) {

    console.log(`Received ${signal}`);

    const timeout = setTimeout(() => {
        console.log("Force shutdown");
        process.exit(1);
    }, 10000);

    server.close(() => {
        clearTimeout(timeout);
        console.log("Server closed");
        process.exit(0);
    });
}

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

process.on("uncaughtException", err => {
    console.error(err);
    gracefulShutdown("uncaughtException");
});

process.on("unhandledRejection", err => {
    console.error(err);
    gracefulShutdown("unhandledRejection");
});