const express = require("express");
const app = express();

// 🔥 IMPORTANT: parse JSON
app.use(express.json());

// 🔥 LOG EVERY REQUEST (very useful)
app.use((req, res, next) => {
    console.log("=== INCOMING REQUEST ===");
    console.log("Time:", new Date().toISOString());
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    next();
});

// ✅ Test route (open in browser)
app.get("/", (req, res) => {
    console.log("Root endpoint hit");
    res.send("Server is running");
});

// ✅ MAIN ENDPOINT (Roblox should hit this)
app.post("/message", (req, res) => {
    console.log("=== /message HIT ===");

    console.log("Headers:", req.headers);
    console.log("Body:", req.body);

    const username = req.body?.username;
    const text = req.body?.text;

    if (!username || !text) {
        console.log("❌ Missing data!");
        return res.status(400).send("Missing username or text");
    }

    console.log("✅ Parsed message:");
    console.log(username + ": " + text);

    res.sendStatus(200);
});

// 🔥 Catch ALL unknown routes
app.all("*", (req, res) => {
    console.log("❌ UNKNOWN ROUTE HIT");
    console.log("Tried:", req.method, req.url);
    res.status(404).send("Not Found");
});

// 🔥 IMPORTANT for Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("🚀 Server started on port " + PORT);
});
