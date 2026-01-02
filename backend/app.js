const express = require("express");
const cors = require("cors");
const { connectToMongoDB } = require("./model/connection");
const cookieparser = require("cookie-parser");

const app = express();
app.use(
  cors({
    origin: ["http://localhost:5174","http://localhost:5173"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieparser());

// conncteing to mongo db
connectToMongoDB();

// user modules
const mainRouter = require("./routes/index");

app.use("/api/v1", mainRouter);

app.listen(3000, (req, res) => {
  console.log("The app is running at loscal host 3000");
});
