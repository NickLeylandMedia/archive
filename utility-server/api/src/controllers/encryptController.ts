/* Import Node Crypto */
import crypto from "crypto";

/* Import Express Middleware */
import { Request, Response, NextFunction } from "express";

/* Import DotENV */
import dotenv from "dotenv";

/* Import Access Key Controller */
import accessKeyController from "./accessKeyController";

/* Initialize DotENV */
dotenv.config();

//Initialize Encryption Variables
const algorithm = "aes-256-cbc";
const key = Buffer.from(String(process.env.ENCRYPTION_KEY), "hex"); // 256-bit key for AES-256

/* Encryption Functions */
//Function to generate a key
function generateKey() {
  return crypto.randomBytes(32).toString("hex");
}

//Function to encrypt data
function encrypt(text: string) {
  const iv = crypto.randomBytes(16); // 128-bit IV for AES
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return { iv: iv.toString("hex"), encryptedData: encrypted.toString("hex") };
}

//Function to decrypt data
function decrypt(data: { iv: string; encryptedData: string }) {
  if (!data.iv || !data.encryptedData) {
    return;
  }
  const ivBuffer = Buffer.from(data.iv, "hex");
  const encryptedText = Buffer.from(data.encryptedData, "hex");
  const decipher = crypto.createDecipheriv(algorithm, key, ivBuffer);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}
/* End Encryption Functions */

/* API Encryption Functions */
//Function to generate a key aand send it as an API response
function generateAndSendKey(req: Request, res: Response, next: NextFunction) {
  try {
    //Generate A Key
    const key = generateKey();
    //Return Key as API Response
    return res.status(200).json({ key });
  } catch (err) {
    //Return Error if Key Generation Fails
    return res.status(500).json({ error: "Failed to generate key" });
  }
}

//Function to encrypt data and send it as an API response
function encryptDataAndSend(req: Request, res: Response, next: NextFunction) {
  try {
    //JSON Convert and Encrypt Data
    const data = encrypt(JSON.stringify(req.body));
    //Return Encrypted Data as API Response
    return res.status(200).json(data);
  } catch (error) {
    //Return Error if Encryption Fails
    return res.status(500).json({ error: "Failed to encrypt data" });
  }
}

//Function to decrypt data and send it as an API response
async function decryptDataAndSend(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    //Get the access key from the request
    let key: any = null;
    if (
      req.headers["access-key"] ||
      req.body["access-key"] ||
      req.body.accessKey ||
      req.body.key
    ) {
      key = String(
        req.headers["access-key"] ||
          req.body["access-key"] ||
          req.body.accessKey ||
          req.body.key
      );
    }
    //Throw an error if no key is found
    if (!key) {
      res
        .status(400)
        .json({ error: "Access key is required but not provided." });
    }
    //Get the user from the request
    let user: any = null;
    if (
      req.headers["User"] ||
      req.headers["user"] ||
      req.body["user"] ||
      req.body["User"]
    ) {
      user = String(
        req.headers["User"] ||
          req.headers["user"] ||
          req.body["user"] ||
          req.body["User"]
      );
    }
    //Throw an error if no user is found
    if (!user) {
      return res
        .status(400)
        .json({ error: "User is required but not provided." });
    }
    //Verify the access key
    const verification = await accessKeyController.verifyAccessKey(user, key);
    if (!verification) {
      return res.status(401).json({ error: "Access key is invalid." });
    }
    //Decrypt Data
    const data = decrypt(req.body);
    //Return Decrypted Data as API Response
    return res.status(200).json(data);
  } catch (error) {
    //Return Error if Decryption Fails
    return res.status(500).json({ error: "Failed to decrypt data" });
  }
}
/* End API Encryption Functions */

export default {
  encrypt,
  decrypt,
  generateKey,
  generateAndSendKey,
  encryptDataAndSend,
  decryptDataAndSend,
};
