import express from 'express';

import {
    getAllAnimals,
    getAnimalById,
    createAnimal,
    updateAnimal,
    patchAnimal,
    deleteAnimal
} from '../controllers/animals.controller.js';

const router = express.Router();

// GET : tous les animaux
router.get('/', getAllAnimals);

// GET : un animal par ID
router.get('/:id', getAnimalById);

// POST : ajouter un animal
router.post('/', createAnimal);

// PUT : remplacer toutes les informations
router.put('/:id', updateAnimal);

// PATCH : modifier certains champs
router.patch('/:id', patchAnimal);

// DELETE : supprimer un animal
router.delete('/:id', deleteAnimal);

export default router;