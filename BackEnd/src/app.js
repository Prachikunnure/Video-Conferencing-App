import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose"; 
import cors from "cors";  //Enables communication between different origins.
import connectToSocket from "./controllers/socketManager.js";// creating io server
import usersRoute from "./routes/usersRoute.js";

const app = express();
app.use(cors());     
app.use(express.json({limit:"40kb"})); //cz there should not be any payload
app.use(express.urlencoded({limit:"40kb",extended:true}));
app.use("/api/v1/users", usersRoute); //Whenever a request starts with /api/v1/users, use usersRoute to handle it.
 


const server = createServer(app); // instance of app is passed here
const io =connectToSocket(server); // server instance passed into socket.io


app.set("port", process.env.PORT || 8000); // setting the port

app.get("/home", (req, res) => {
  return res.json({ hello: "world" });
});

const start = async () => {
  const connectionDb = await mongoose.connect(
    "mongodb+srv://prachikunnure998:vediocall@cluster0.5nbrpl6.mongodb.net/?retryWrites=true&w=majority"
  );

  console.log(`MongoDb connected  DB Host: ${connectionDb.connection.host}`);

  server.listen(app.get("port"), () => {  
    console.log("Listening on port 8000");
  });
};

start();
