require("dotenv").config();

const express = require("express");
const dbConnection = require("./config/db");

const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(express.json());

app.use("/api/notes", noteRoutes);

dbConnection()
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log("Server running on port", process.env.PORT);
        });
    });