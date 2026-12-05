import express from 'express';
import { getProfil } from '../controllers/profilController.js';

const router = express.Router();

router.get('/', getProfil);

export default router;