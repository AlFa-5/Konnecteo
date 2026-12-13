import express from 'express';

import {
    getAllParks,
    getParkById,
    createPark,
    updatePark,
    patchPark,
    deletePark
} from '../controllers/parks.controller.js';

const router = express.Router();

router.get('/', getAllParks);
router.get('/:id', getParkById);
router.post('/', createPark);
router.put('/:id', updatePark);
router.patch('/:id', patchPark);
router.delete('/:id', deletePark);

export default router;
