const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const employeeRoute = require("./routes/userRoutes.js");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/employees", employeeRoute);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});