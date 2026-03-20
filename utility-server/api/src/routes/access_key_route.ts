/* Import Express Middleware */
import express from "express";

/* Import Controller Functions */
import accessKeyController from "../controllers/accessKeyController";

//Initialize Router
const router = express.Router();

/* API Routes */
//Route to Generate Master Key
router.get("/api/keys/generate");
//Route to Create User
router.post("/api/keys/create", accessKeyController.createUser);
//Route to Verify Access Key
router.post("/api/keys/verify", accessKeyController.receiveAccessKey);

/* End API Routes */

export default router;
