import { Router } from 'express';
import { createReport, getAllReports, deleteReport } from '../controllers/reports.controller.js';

const router = Router();

router.post('/', createReport);
router.get('/', getAllReports);
router.delete('/', deleteReport);

export default router;