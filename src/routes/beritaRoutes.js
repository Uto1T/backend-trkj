import express from 'express';
import { getBerita } from '../controllers/beritaController.js';

const router = express.Router();

router.get('/', getBerita);

export default router;