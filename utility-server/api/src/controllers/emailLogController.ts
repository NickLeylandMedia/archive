import encryption from "./encryptController";

import winstonLogger from "./winstonLogController";

import db from "../db";

/* Controller Functions */
//Function to Encrypt and Log Email Data
async function encryptAndLog(
  source: string,
  message: string,
  replyTo: string,
  subject: string
) {
  try {
    //Check for Required Data, Throw Error if Missing
    if (!source || !message || !replyTo || !subject) {
      return winstonLogger.error("Missing Required Data");
    }
    //Encrypt Data
    const encryptedSource = encryption.encrypt(source);
    const encryptedMessage = encryption.encrypt(message);
    const encryptedReplyTo = encryption.encrypt(replyTo);
    const encryptedSubject = encryption.encrypt(subject);

    // Add Encryped Data to DB
    await db.query(
      "INSERT INTO email_log (source, message, reply_address, subject) VALUES ($1, $2, $3, $4) RETURNING *",
      [encryptedSource, encryptedMessage, encryptedReplyTo, encryptedSubject]
    );
    //Return Success Message
    return winstonLogger.info("Email Logged Successfully");
  } catch (error) {
    //Return Error if Encryption or Logging Fails
    return winstonLogger.error({
      error: "Logging Request Failed",
      info: error,
    });
  }
}

function systemLogEncryptRequest(
  event_type: string,
  message: string,
  level: string,
  request: string,
  response: string
) {
  try {
    const encryptedRequest = encryption.encrypt(request);
    const encryptedResponse = encryption.encrypt(response);
    // Add Encryped Data to DB
    db.query(
      "INSERT INTO email_server_log (event_type, message, level, request, response) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [event_type, message, level, encryptedRequest, encryptedResponse]
    );
    //Return Success Message
    return winstonLogger.info(
      "System Log Request Encrypted and Logged Successfully"
    );
  } catch (error) {
    //Return Error if Encryption or Logging Fails
    return winstonLogger.error({
      error: "Logging Request Failed",
      info: error,
    });
  }
}

//Function to Decrypt and Return Email Data
async function decryptAndReturn(id: string) {
  try {
    //Get Encrypted Data from DB
    const query = await db.query(
      "SELECT source, message, reply_address, subject FROM email_log WHERE id = $1",
      [id]
    );
    //Assign Decrypted Data to Variable
    const data = query.rows[0];

    //Decrypt Data
    const decryptedSource =
      data && data.source ? encryption.decrypt(data.source) : null;
    const decryptedMessage =
      data && data.message ? encryption.decrypt(data.message) : null;
    const decryptedReply =
      data && data.reply_address
        ? encryption.decrypt(data.reply_address)
        : null;
    const decryptedSubject =
      data && data.subject ? encryption.decrypt(data.subject) : null;

    //Return Decrypted Data
    return {
      source: decryptedSource,
      message: decryptedMessage,
      reply_address: decryptedReply,
      subject: decryptedSubject,
    };
  } catch (error) {
    return winstonLogger.error({
      message: "Failed to Retrieve/Decrypt Email",
      data: error,
    });
  }
}
/* End Controller Functions */

export { decryptAndReturn, encryptAndLog, systemLogEncryptRequest };
