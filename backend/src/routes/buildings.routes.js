import express from 'express';

import {
    getAllBuildings,
    getBuildingById,
    createBuilding,
    updateBuilding,
    patchBuilding,
    deleteBuilding
} from '../controllers/buildings.controller.js';

const router = express.Router();

router.get('/', getAllBuildings);
router.get('/:id', getBuildingById);
router.post('/', createBuilding);
router.put('/:id', updateBuilding);
router.patch('/:id', patchBuilding);
router.delete('/:id', deleteBuilding);

export default router;
