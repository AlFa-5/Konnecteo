import express from 'express';

import {
    getAllParkBuildings,
    getBuildingsByPark,
    getParkBuildingById,
    createParkBuilding,
    updateParkBuilding,
    patchParkBuilding,
    deleteParkBuilding
} from '../controllers/parkBuildings.controller.js';

const router = express.Router();

router.get('/', getAllParkBuildings);
router.get('/park/:parkId', getBuildingsByPark);
router.get('/:id', getParkBuildingById);
router.post('/', createParkBuilding);
router.put('/:id', updateParkBuilding);
router.patch('/:id', patchParkBuilding);
router.delete('/:id', deleteParkBuilding);

export default router;

