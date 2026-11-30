import express from 'express';
import { handleWebinarSSO } from '../../controller/sso/successStories.controller.js';

const router = express.Router();

// Final endpoint: GET /api/stories/sso?token=VAAVE_TOKEN
router.get('/sso', handleWebinarSSO);
router.post('/sso', handleWebinarSSO);

export default router;
