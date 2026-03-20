/* Import Express Middleware */
import { Request, Response, NextFunction } from "express";

/* Import DotENV */
import dotenv from "dotenv";

/* Import DB Connection */
import db from "../db";

/* Import Crypto Controller */
import encryption from "./encryptController";

/*Import Logger */
import winstonLogger from "./winstonLogController";

/* Initialize DotENV */
dotenv.config();

/* Access Key Functions */
//Function to create a new user with an access key
async function createUser(req: Request, res: Response) {
  try {
    //Extract the user and key from the request
    const { key, user } = await extractCredentials(req);
    //Throw an error if no user is found
    if (!user) {
      winstonLogger.error("User is required but not provided.");
      return res
        .status(400)
        .json({ error: "User is required but not provided." });
    }
    //Throw an error if no key is found
    if (!key) {
      winstonLogger.error("Access key is required but not provided.");
      return res
        .status(400)
        .json({ error: "Access key is required but not provided." });
    }
    //Verify the access key
    const verification = await verifyAccessKey(user, key);
    if (!verification) {
      winstonLogger.error("Access key is invalid.");
      return res.status(401).json({ error: "Access key is invalid." });
    }
    //If the key is verified, create the user
    if (verification) {
      //Assign new username to a variable
      let name: any = null;
      //Get the username from the request
      if (req.body.name || req.body.username) {
        name = String(req.body.name || req.body.username);
      }
      //Throw an error if no username is found
      if (!name) {
        winstonLogger.error("Username is required but not provided.");
        return res
          .status(400)
          .json({ error: "Username is required but not provided." });
      }
      //Get the user access level from the request
      let accessLevel: any = null;
      if (req.body.level || req.body.accessLevel) {
        accessLevel = String(req.body.level || req.body.accessLevel);
      }
      //Throw an error if no access level is found
      if (!accessLevel) {
        winstonLogger.error("Access level is required but not provided.");
        return res
          .status(400)
          .json({ error: "Access level is required but not provided." });
      }

      //Generate a new key
      const rawKey = encryption.generateKey();
      //Format the key for storage
      const encryptedKey = encryption.encrypt(JSON.stringify({ key: rawKey }));
      //Add the data to the database
      const query = await db.query(
        "INSERT INTO access_keys (username, key, level) VALUES ($1, $2, $3) RETURNING *",
        [name, encryptedKey, accessLevel]
      );
      //Log Successful Result
      winstonLogger.info({
        message: "User created successfully.",
        data: query.rows[0],
      });
      //Return the new user data
      return res
        .status(200)
        .json({ message: "User Created Successfully.", data: query.rows[0] });
    }
  } catch (error) {
    //Log an error if something goes wrong
    winstonLogger.error({ error });
    //Return an error if something goes wrong
    return res.status(500).json({ error: error });
  }
}

//Function to verify an access key
async function verifyAccessKey(user: string, key: string) {
  /* Retrieve Keys */
  //Pull all keys from the database
  const query = await db.query(
    "SELECT * FROM access_keys where username = $1",
    [user]
  );
  //If no keys are found, return an error
  if (!query.rows.length) {
    throw new Error("Error retrieving keys.");
  }
  /* End Retrieve Keys */

  /* Check Keys */
  //Array to store results of key checks
  const results: any = [];
  //If keys are found, check them
  if (query.rows.length > 0) {
    //Check each key for match,push result to results array
    query.rows.forEach((row: any) => {
      //Assign the raw key data to a variable
      const rawData = row.key;
      //Decrypt the key data and parse it
      const decryptedKey = JSON.parse(String(encryption.decrypt(rawData))).key;
      //Check if the key matches the decrypted key
      if (key === decryptedKey) {
        //Push true if the key matches
        results.push(true);
      } else {
        //Push false if the key does not match
        results.push(false);
      }
    });
  }
  /* End Check Keys */

  /* Return Results */
  //Check the results array for a true value
  if (results.includes(true)) {
    //Return a success message if a true value is found
    return true;
  } else {
    //Return an error message if no true value is found
    return false;
  }
  /* End Return Results */
}

//Function to extract credentials from a request
async function extractCredentials(req: Request) {
  //Get the access key from the request
  let key: any = null;
  if (
    req.headers["access-key"] ||
    req.body["access-key"] ||
    req.body.accessKey ||
    req.body.key
  ) {
    //Set key on any of the valid headers or body fields
    key = String(
      req.headers["access-key"] ||
        req.body["access-key"] ||
        req.body.accessKey ||
        req.body.key
    );
  }
  //Get the user from the request
  let user: any = null;
  if (
    req.headers["User"] ||
    req.headers["user"] ||
    req.body["user"] ||
    req.body["User"]
  ) {
    //Set user on any of the valid headers or body fields
    user = String(
      req.headers["User"] ||
        req.headers["user"] ||
        req.body["user"] ||
        req.body["User"]
    );
  }
  //Return the key and user
  return { key, user };
}

//Function to receive an access key and verify it
async function receiveAccessKey(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    //Extract the user and key from the request
    const { key, user } = await extractCredentials(req);
    //Throw an error if no user is found
    if (!user) {
      winstonLogger.error("User is required but not provided.");
      return res
        .status(400)
        .json({ error: "User is required but not provided." });
    }
    //Throw an error if no key is found
    if (!key) {
      winstonLogger.error("Access key is required but not provided.");
      return res
        .status(400)
        .json({ error: "Access key is required but not provided." });
    }

    //Verify the access key
    const verification = await verifyAccessKey(user, key);

    //Return a success message if the key is verified
    if (verification) {
      winstonLogger.info("Access key verified.");
      return res.status(200).json(true);
    } else {
      winstonLogger.error("Access key is invalid.");
      //Return a failure message if the key is not verified
      return res.status(200).json(false);
    }
  } catch (error: any) {
    //Log an error if something goes wrong
    winstonLogger.error({ error });
    //Return an error if something goes wrong
    return res.status(500).json({ error: error.message });
  }
}
/* End Access Key Functions */

export default {
  verifyAccessKey,
  createUser,
  receiveAccessKey,
  extractCredentials,
};
