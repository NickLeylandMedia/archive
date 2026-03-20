/* Import Express Middleware */
import express from "express";

/* Import Controller Functions */
import encryptionController from "../controllers/encryptController";

//Initialize Router
const router = express.Router();

/* API Routes */
//Route to Get Encryption Key
router.get("/api/encrypt/keys", encryptionController.generateAndSendKey);
//Route to Encrypt Data
router.post("/api/encrypt/data", encryptionController.encryptDataAndSend);
//Route to Decrypt Data
router.post("/api/decrypt/data", encryptionController.decryptDataAndSend);
/* End API Routes */

export default router;
