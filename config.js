const fs = require("fs");

function loadEnv() {
    const data = fs.readFileSync(".env", "utf8");
    const lines = data.split("\n");

    lines.forEach(line => {
        const [key, value] = line.split("=");
        if (key && value) {
            process.env[key.trim()] = value.trim();
        }
    });
}

loadEnv();

const { PORT, HOSTNAME, NODE_ENV } = process.env;

if (!PORT || !HOSTNAME || !NODE_ENV) {
    console.error("Environment variables missing");
    process.exit(1);
}

if (!["development", "production"].includes(NODE_ENV)) {
    console.error("NODE_ENV must be development or production");
    process.exit(1);
}

module.exports = {
    PORT: Number(PORT),
    HOSTNAME,
    NODE_ENV
};