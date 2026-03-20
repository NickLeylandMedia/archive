/*  Imports  */
//CORS
import cors from "cors";
//Express
import express from "express";
//DotENV
import dotenv from "dotenv";
//Winston Logger Import
import winstonLogger from "./controllers/winstonLogController";

/* API Routes */
//Route Imports
import mailRoute from "./routes/mail_route";
import encryptRoute from "./routes/encryption_route";
import accessKeyRoute from "./routes/access_key_route";

/* App Initialization */
const app = express();

/* ENV Initialization */
dotenv.config();

/* Env Variables */
const PORT = Number(process.env.PORT) || 3042;

/* Middleware Initialization */
//CORS
app.use(
  cors({
    origin: "*", // Replace with your allowed origin or use specific domains
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"], // Include POST method
    allowedHeaders: ["Content-Type", "user", "accessKey", "access-key", "User"], // Add custom headers
  })
);
//Enable CORS Preflight
app.options("*", cors());

//Logger Initialization (Requests)
app.use((req, res, next) => {
  winstonLogger.info(`Request: ${req.method} ${req.url}`);
  next();
});

//Logger Initialization (Errors)
app.use((err: any, req: any, res: any, next: any) => {
  winstonLogger.error(`Error: ${err}`);
  next();
});

//Express JSON
app.use(express.json());

//Routes
app.use("/", accessKeyRoute);
app.use("/", encryptRoute);
app.use("/", mailRoute);

//App Listener
app.listen(PORT, () => {
  winstonLogger.info(`Server initialized and running on port ${PORT}`);
});
