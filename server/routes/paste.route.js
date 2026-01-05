import { Router } from "express";
import { createPaste, getHealth, getPaste } from "../controllers/paste.controller.js";

const router = Router()

router.get('/healthz', getHealth)
router.get('/pastes/:id', getPaste)
router.post('/pastes', createPaste)

export default router