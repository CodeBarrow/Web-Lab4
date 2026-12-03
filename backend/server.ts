import express, {type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import "dotenv/config";
import User from "./models/user";
import { request } from "node:http";
import user from "./models/user";

const server: Express = express();
const port: number = 3000;
const {MONGO_URI, JWT_SECRET} = process.env;

server.use(express.urlencoded({extended: true}));
server.use(express.json());
server.use(cors());

if(!MONGO_URI || !JWT_SECRET) {
    throw new Error("Mongo URI or JWT secret not found in .env");
}

mongoose.connect(MONGO_URI)
.then(() => server.listen(port, 
    () => console.log("Connecting to port ${port}")))
    .catch((error) => console.log(error));


server.get("/", (request, response) => {
    response.redirect("/users");
});

server.get("/users", async (request, response) => {
    try {
        const users = await User.find();
        response.status(200).send(users);
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

server.post("/register", async(request, response) => {
    const{username, password} = request.body;
    try {
        const hashedPass = await bcrypt.hash(password, 10);
        const newUser = new User({username, password: hashedPass});
        response.status(200).send({message: "User ${username} has been created"});
    } catch (error) {
        if(error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
            return response.status(409).send({message: "The username already exists"});
        }
    }
});

server.post("/login", async(request, response) => {
    const {username, password} = request.body;
    try {
        const loginUser = await user.findOne({username});
        if (!loginUser) {
            return response.status(400).send({message: "Incorrect username or password"});
        }
        const matchPassword = await bcrypt.compare(password, loginUser.password);
        if (!matchPassword) {
            return response.status(400).send({message: "Incorrect username or password"});
        
        }
        const jwtToken = jwt.sign({id: loginUser._id, username}, JWT_SECRET, {expiresIn: "1h"});
        return response.status(200).send({message: "User is Authenticated", token: jwtToken})
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});