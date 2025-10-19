import express from 'express';
const router = express.Router();
import { getAllUsers, createUser } from './index.js';

router.get('/api/data', getAllUsers);
router.post('/api/data', createUser);
export default router;