import { Router } from "express";
import * as authservice from "./auth.service.js";

const router = Router();

router.post("/signup", authservice.singnup);
router.post("/login", authservice.login);

export default router;