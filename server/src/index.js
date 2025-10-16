import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.send("it works");
});

app.listen(3030, () => console.log("Server is listening on port 3030..."));
