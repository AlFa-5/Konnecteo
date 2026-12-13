import express from 'express';

import {
    getAllAnimalAnecdotes,
    getAnecdotesByAnimal,
    getAnimalAnecdoteById,
    createAnimalAnecdote,
    updateAnimalAnecdote,
    patchAnimalAnecdote,
    deleteAnimalAnecdote
} from '../controllers/animalAnecdotes.controller.js';

const router = express.Router();

router.get('/', getAllAnimalAnecdotes);
router.get('/animal/:animalId', getAnecdotesByAnimal);
router.get('/:id', getAnimalAnecdoteById);

router.post('/', createAnimalAnecdote);
router.put('/:id', updateAnimalAnecdote);
router.patch('/:id', patchAnimalAnecdote);
router.delete('/:id', deleteAnimalAnecdote);

export default router;

