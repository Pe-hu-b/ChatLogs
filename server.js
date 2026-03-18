const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.post("/message", (req, res) => {
    console.log("=== NEW REQUEST ===");
    console.log("Body:", req.body);

    const username = req.body.username;
    const text = req.body.text;

    console.log(username + ": " + text);

    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});
