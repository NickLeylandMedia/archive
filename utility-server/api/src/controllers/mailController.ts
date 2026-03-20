/* Import Express Middleware */
import { Request, Response, NextFunction } from "express";

/* Import Helper Libraries/Modules */
import nodemailer from "nodemailer";
import { google } from "googleapis";
import dotenv from "dotenv";
import winstonlogger from "./winstonLogController";
import {
  encryptAndLog,
  decryptAndReturn,
  systemLogEncryptRequest,
} from "./emailLogController";
import fs from "fs";
/* Initialize DotENV */
dotenv.config();

/* Controller Functions */
const user = process.env.GMAIL_USER;
const keyFile = "/home/nick/env/utility.json"; // Hardcoded path to the service account key file

// winstonlogger.info(`Key file: ${keyFile}`);

// if (!fs.existsSync(keyFile)) {
//   winstonlogger.error(`Key file not found at path: ${keyFile}`);
//   process.exit(1);
// } else {
//   winstonlogger.info(`Key file found at path: ${keyFile}`);
// }

// Initialize JWT client
const auth = new google.auth.GoogleAuth({
  keyFile: keyFile,
  scopes: ["https://www.googleapis.com/auth/gmail.send"],
});

const sendMessage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authClient = await auth.getClient();
    const accessTokenResponse = await authClient.getAccessToken();
    const accessToken = accessTokenResponse.token;

    if (!accessToken) {
      throw new Error("Failed to get access token");
    }

    // Create Mail Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: user,
        accessToken: accessToken,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
      },
    });

    // Set Mail Options
    const mailOption = {
      from: req.body.name,
      to: user,
      subject: `Contact Form Submission - ${req.body.source}`,
      text: `${req.body.message} - reply to: ${req.body.email}`,
    };

    if (!req.body.source) {
      // Return Error Message
      return res.status(500).json({ error: "Source Required!" });
    }

    // Send Email
    transporter.sendMail(mailOption, (err, data) => {
      if (err) {
        // Log Error if Email Fails to Send
        systemLogEncryptRequest(
          "ERROR",
          "Failed to send email",
          "ERROR",
          JSON.stringify(req.body),
          JSON.stringify(err)
        );
        // Return Error Message
        return res.status(500).json({ error: `Failed to send - ${err}` });
      }
      // Log Success Message
      systemLogEncryptRequest(
        "INFO",
        "Email Sent!",
        "INFO",
        JSON.stringify(req.body),
        JSON.stringify({ message: "Email Sent!", data: data })
      );
      // Encrypt and Log Email Data
      encryptAndLog(
        req.body.source,
        req.body.message,
        req.body.email,
        `Contact Form Submission - ${req.body.source}`
      );
      // Return Success Message
      return res.send({ message: "Email Sent!" });
    });
  } catch (error) {
    // Log Error if Email Fails to Send
    systemLogEncryptRequest(
      "ERROR",
      "Failed to send email",
      "ERROR",
      JSON.stringify(req.body),
      JSON.stringify(error)
    );
    // Return Error Message
    return res.status(500).json({ error: error });
  }
};

// Get Email Data from DB by ID
const getMessageFromDB = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Decrypt and Return Email Data
    const query = await decryptAndReturn(req.params.id);
    // Return Decrypted Email Data
    return res.json({ message: "Email Retrieved!", data: query });
  } catch (err) {
    // Log Error if Email Fails to Retrieve
    winstonlogger.error(`Failed to retrieve email: ${err}`);
    // Return Error Message
    return res.status(500).json({ error: err });
  }
};

/* End Controller Functions */

/* Export Controller Functions */
export default {
  sendMessage,
  getMessageFromDB,
};
