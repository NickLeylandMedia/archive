import sgMail from "@sendgrid/mail";

//import dotenv
import dotenv from "dotenv";

//import express req/res/next
import { Request, Response, NextFunction } from "express";

/* Initialize DotENV */
dotenv.config();

async function sendMail(req: Request, res: Response, next: NextFunction) {
  sgMail.setApiKey(String(process.env.SENDGRID_API_KEY));

  const msg: any = {
    to: req.body.destination, // Change to your recipient
    from: req.body.from, // Change to your verified sender
    subject: req.body.subject,
    text: req.body.text,
    html: "<strong>and easy to do anywhere, even with Node.js</strong>",
  };

  sgMail
    .send(msg)
    .then((response: any) => {
      return res.json({ message: "Email Sent!", data: response });
    })
    .catch((error: any) => {
      return res.json(error);
    });
}

// Send Email
export default { sendMail };
