import express from "express";
import userRoutes from "./routes/user.routes.js"
import authRoutes from "./routes/auth.routes.js"
import newRoutes from "./routes/new.routes.js"

const app = express();

app.use(express.json());

// ROUTES
app.use("/new", newRoutes)
app.use("/auth", authRoutes)
app.use("/user", userRoutes)

export {app};