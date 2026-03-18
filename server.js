const express = require("express");
const app = express();

// SAFE JSON PARSE
app.use(express.json());

// LOG EVERYTHING
app.use((req, res, next) => {
    try {
        console.log("=== REQUEST ===");
        console.log(req.method, req.url);
        next();
    } catch (err) {
        console.error("Middleware error:", err);
        next();
    }
});

// ROOT
app.get("/", (req, res) => {
    res.send("Server is running");
});

// MAIN ENDPOINT
app.get("/sendtest", (req, res) => {
    console.log("=== TEST FROM BROWSER ===");

    const username = "BROWSER";
    const text = "HELLO_FROM_BROWSER";

    console.log(username + ": " + text);

    res.send("Test sent! Check logs.");
});
app.post("/message", (req, res) => {
    try {
        console.log("=== MESSAGE RECEIVED ===");

        console.log("Body:", req.body);

        const username = req.body && req.body.username;
        const text = req.body && req.body.text;

        console.log("Parsed:", username, text);

        res.sendStatus(200);
    } catch (err) {
        console.error("Route error:", err);
        res.status(500).send("Server error");
    }
});

// CATCH ALL
app.use((req, res) => {
    console.log("Unknown route:", req.method, req.url);
    res.status(404).send("Not found");
});

// 🔥 RENDER PORT FIX
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
