// import dependencies
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//import and configure dotenv
require("dotenv").config();

const goalRoutes = require("./routes/goalRoutes");
//initialize dependencies
const app = express();

// Define a port
const port = process.env.PORT;

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/goals", goalRoutes);

//Run the server
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DATABASE CONNECTED");
    app.listen(port, () => {
      console.log(`Server is running on Port ${port}`);
    });
  } catch (err) {
    console.error(err);
  }
};

start();

//ekewubas_db_user
//FnrbZt6hIJ4hMB88
//mongodb+srv://ekewubas_db_user:FnrbZt6hIJ4hMB88@cluster0.wuf5daa.mongodb.net/?appName=Cluster0
