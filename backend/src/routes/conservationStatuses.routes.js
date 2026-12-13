import express from 'express';

import {
    getAllConservationStatuses,
    getConservationStatusById,
    getConservationStatusByCode
} from '../controllers/conservationStatuses.controller.js';

const router = express.Router();

router.get('/', getAllConservationStatuses);
router.get('/code/:code', getConservationStatusByCode);
router.get('/:id', getConservationStatusById);

export default router;
