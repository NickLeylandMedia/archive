/* Import Express Middleware */
import express from "express";

/* Import Controller Functions */
import mailController from "../controllers/mailController";

import mailControllerV2 from "../controllers/mailControllerV2";

import mailControllerV3 from "../controllers/mailControllerV3";

//Initialize Router
const router = express.Router();

/* API Routes */
//Route to Send Email
router.post("/api/mail", mailControllerV3.sendEmail);
//Route to Get Email Data
router.get("/api/mail/:id", mailController.getMessageFromDB);
/* End API Routes */

export default router;
