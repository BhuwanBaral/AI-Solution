import express from 'express';
import { createCaptcha, validateCaptcha } from '../controllers/captcha.controller.js';

const router = express.Router();

router.post('/generate', createCaptcha);
router.post('/validate', validateCaptcha);

export default router;
