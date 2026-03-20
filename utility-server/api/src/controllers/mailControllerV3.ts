//Postmark Import
import { ServerClient } from "postmark";

//Express Middleware
import { Request, Response, NextFunction } from "express";

//Import Validator
import { validateMail } from "../validators/mailValidator";

//Import Email Loggers
import { encryptAndLog } from "./emailLogController";

// Send an email:
var client = new ServerClient("e6104609-fefb-4a6f-b5e5-bed219ef4620");

function sendEmail(req: Request, res: Response, next: NextFunction) {
  //Validate Request Body
  if (!validateMail(req.body)) {
    //Throw Error if Invalid
    return res.status(400).json({ error: "Invalid Request Body" });
  }
  //Send Email if Valid
  client
    .sendEmail({
      From: "nick@nick-leyland.com",
      To: "nick@nick-leyland.com",
      Subject: `Contact Form Submission - ${req.body.source}`,
      HtmlBody: `<div>
    <h1>New Contact Form Submission</h1><br>
    <p>Source: ${req.body.source}</p><br>
    <p>From: ${req.body.from}</p><br>
    <p>Subject: ${req.body.subject}</p><br>
    <p>Message: ${req.body.message}</p><br>
</div>`,
      MessageStream: "contact-form-main-site",
    })
    .then((response: any) => {
      encryptAndLog(
        req.body.source,
        req.body.message,
        req.body.from,
        req.body.subject
      );
      return res.json({ message: "Email Sent!", data: response });
    })
    .catch((error: any) => {
      return res.json({ error: "Failed to send email", data: error });
    });
}

export default { sendEmail };
