import express from 'express';
import { getKarir } from '../controllers/karirController.js';

const router = express.Router();

router.get('/', getKarir);

export default router;