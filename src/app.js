import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();

//Basic Configurations
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: true, limit: "32kb" }));
app.use(express.static("public"));
app.use(cookieParser());


//CORS Configurations
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", 'OPTIONS'],
        allowedHeaders: ["Content-Type", "Authorization"],
    }));

//Import the routes
import healthCheckRouter from "./routes/healthcheck.routes.js";
import authRouter from "./routes/auth.routes.js";

app.use("/api/v1/healthCheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);


app.get('/', (req, res) => {
    res.send('Home Page');
})

export default app;