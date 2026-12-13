import express from 'express';

import {
    getAllPlants,
    getPlantById,
    createPlant,
    updatePlant,
    patchPlant,
    deletePlant
} from '../controllers/plants.controller.js';

const router = express.Router();

// GET : toutes les plantes
router.get('/', getAllPlants);

// GET : une plante par ID
router.get('/:id', getPlantById);

// POST : ajouter une plante
router.post('/', createPlant);

// PUT : remplacer toutes les informations
router.put('/:id', updatePlant);

// PATCH : modifier certains champs
router.patch('/:id', patchPlant);

// DELETE : supprimer une plante
router.delete('/:id', deletePlant);

export default router;