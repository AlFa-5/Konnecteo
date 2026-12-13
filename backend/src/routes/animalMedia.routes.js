import express from 'express';

import {
    getAllAnimalMedia,
    getMediaByAnimal,
    getAnimalMediaById,
    createAnimalMedia,
    updateAnimalMedia,
    patchAnimalMedia,
    deleteAnimalMedia
} from '../controllers/animalMedia.controller.js';

const router = express.Router();

router.get('/', getAllAnimalMedia);
router.get('/animal/:animalId', getMediaByAnimal);
router.get('/:id', getAnimalMediaById);

router.post('/', createAnimalMedia);
router.put('/:id', updateAnimalMedia);
router.patch('/:id', patchAnimalMedia);
router.delete('/:id', deleteAnimalMedia);

export default router;

