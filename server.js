const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.post("/message", (req, res) => {
    const { username, text } = req.body;

    console.log("Message received:");
    console.log(username + ": " + text);

    res.sendStatus(200);
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});