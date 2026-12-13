import express from 'express';

import {
    getAllParkAnimals,
    getAnimalsByPark,
    getParkAnimalById,
    createParkAnimal,
    updateParkAnimal,
    patchParkAnimal,
    deleteParkAnimal
} from '../controllers/parkAnimals.controller.js';

const router = express.Router();

router.get('/', getAllParkAnimals);
router.get('/park/:parkId', getAnimalsByPark);
router.get('/:id', getParkAnimalById);

router.post('/', createParkAnimal);
router.put('/:id', updateParkAnimal);
router.patch('/:id', patchParkAnimal);
router.delete('/:id', deleteParkAnimal);

export default router;
