import express from 'express';

import {
    getAllParkPlants,
    getPlantsByPark,
    getParkPlantById,
    createParkPlant,
    updateParkPlant,
    patchParkPlant,
    deleteParkPlant
} from '../controllers/parkPlants.controller.js';

const router = express.Router();

router.get('/', getAllParkPlants);
router.get('/park/:parkId', getPlantsByPark);
router.get('/:id', getParkPlantById);

router.post('/', createParkPlant);
router.put('/:id', updateParkPlant);
router.patch('/:id', patchParkPlant);
router.delete('/:id', deleteParkPlant);

export default router;
