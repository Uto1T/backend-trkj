import express from 'express';
import { getPedoman } from '../controllers/pedomanController.js';

const router = express.Router();

router.get('/', getPedoman);

export default router;