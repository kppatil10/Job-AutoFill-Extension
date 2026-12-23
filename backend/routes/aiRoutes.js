import express from "express";

import rateLimit from "express-rate-limit";

import {
    parseResume
} from "../controllers/aiController.js";


const router = express.Router();


const aiLimiter = rateLimit({

    windowMs: 60 * 1000,

    limit: 5,

    standardHeaders: true,

    legacyHeaders: false,

    message: {

        success: false,

        message: "Too many AI requests. Try again later."

    }

});


router.post(
    "/parse-resume",
    aiLimiter,
    parseResume
);


export default router;