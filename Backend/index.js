const express = require("express");
const server = express();
const mongoose = require("mongoose");
const dotEnv = require("dotenv");
dotEnv.config();
const port = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;
const userroute = require("./Routes/usersroute");
const transactionroute = require("./Routes/transactionroutes");
server.use(express.json());
server.use("/users", userroute);
server.use("/transactions", transactionroute);

mongoose
  .connect(MONGO_URL)
  .then(
    server.listen(port, () => {
      console.log("Listening at port", port);
    }),
  )
  .catch((err) => {
    console.error("Error connecting to DB", err);
  });
