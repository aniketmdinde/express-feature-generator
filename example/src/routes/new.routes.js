import { Router } from "express";
import { testNew } from "../controllers/new.controller.js";

const router = Router();

router.get("/test", testNew);

export default router;