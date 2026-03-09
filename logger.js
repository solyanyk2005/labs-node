function formatDate() {
    const d = new Date();

    const pad = n => n.toString().padStart(2, "0");

    return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ` +
           `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function log(level, method, url, status) {
    console.log(`[${formatDate()}] [${level}] --> ${method} ${url} | Status: ${status}`);
}

module.exports = { log };