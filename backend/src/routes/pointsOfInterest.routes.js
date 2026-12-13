import express from 'express';

import {
    getAllPointsOfInterest,
    getPointOfInterestById,
    createPointOfInterest,
    updatePointOfInterest,
    patchPointOfInterest,
    deletePointOfInterest
} from '../controllers/pointsOfInterest.controller.js';

const router = express.Router();

router.get('/', getAllPointsOfInterest);
router.get('/:id', getPointOfInterestById);
router.post('/', createPointOfInterest);
router.put('/:id', updatePointOfInterest);
router.patch('/:id', patchPointOfInterest);
router.delete('/:id', deletePointOfInterest);

export default router;
