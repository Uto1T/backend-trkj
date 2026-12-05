import express from 'express';
import { getYudisium } from '../controllers/yudisiumController.js';

const router = express.Router();

router.get('/', getYudisium);

export default router;