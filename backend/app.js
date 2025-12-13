import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import cors from "cors";
import dbconnect from "./db/dbs.js";
import userroutes from './router/userroute.js';
import subjectRoute from './router/subjectrouter.js';
import topicRoute from './router/topicrouter.js'
import schedulerRouter from './router/schedulerrouter.js'
const app = express();
dotenv.config({ path: './config.env' });

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

dbconnect();

// Mount Routes
app.use('/api/v1/user', userroutes);
app.use("/api/v1/subject", subjectRoute);
app.use("/api/v1/topic", topicRoute); 
app.use("/api/v1/scheduler", schedulerRouter);

export default app;