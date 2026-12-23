import "dotenv/config";

import express from "express";

import cors from "cors";

import aiRoutes from "./routes/aiRoutes.js";


const app = express();

const PORT = process.env.PORT || 5000;


const allowedOrigins = [

    `chrome-extension://${process.env.EXTENSION_ID}`

];


app.use(cors({

    origin: (origin, callback) => {

        if (
            !origin ||
            allowedOrigins.includes(origin)
        ) {

            return callback(null, true);

        }

        const error = new Error("Origin not allowed");

        error.status = 403;

        return callback(error);

    }

}));


app.use(express.json({

    limit: "256kb"

}));


app.get("/api/health", (req, res) => {

    res.json({

        success: true,

        message: "ApplyPilot backend is running"

    });

});


app.use("/api/ai", aiRoutes);


app.use((error, req, res, next) => {

    const status = error.status || 500;

    res.status(status).json({

        success: false,

        message: status === 403
            ? "Origin not allowed"
            : status === 413
                ? "Request body too large"
                : status === 400
                    ? "Invalid request"
                    : "Server error"

    });

});


app.listen(PORT, "127.0.0.1", () => {

    console.log(
        `ApplyPilot server running at http://127.0.0.1:${PORT}`
    );

});