import pool from '../config/database.js';

const validId = (id) =>
    Number.isInteger(Number(id)) && Number(id) > 0;

// GET : toutes les anecdotes
export const getAllAnimalAnecdotes = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT aa.*, a.name AS animal_name
            FROM animal_anecdotes aa
            JOIN animals a ON aa.animal_id = a.id
            ORDER BY aa.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des anecdotes.' });
    }
};

// GET : anecdotes d'un animal
export const getAnecdotesByAnimal = async (req, res) => {
    try {
        const { animalId } = req.params;

        if (!validId(animalId)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM animal_anecdotes WHERE animal_id = ? ORDER BY id DESC',
            [animalId]
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des anecdotes.' });
    }
};

// GET : une anecdote par ID
export const getAnimalAnecdoteById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM animal_anecdotes WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Anecdote introuvable.' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération de l’anecdote.' });
    }
};

// POST : créer une anecdote
export const createAnimalAnecdote = async (req, res) => {
    try {
        const { animal_id, title, content } = req.body;

        if (!validId(animal_id)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        if (typeof title !== 'string' || !title.trim() ||
            typeof content !== 'string' || !content.trim()) {
            return res.status(400).json({ message: 'Le titre et le contenu sont obligatoires.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const [result] = await pool.query(
            'INSERT INTO animal_anecdotes (animal_id, title, content) VALUES (?, ?, ?)',
            [animal_id, title.trim(), content.trim()]
        );

        res.status(201).json({
            message: 'Anecdote créée avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la création de l’anecdote.' });
    }
};

// PUT : remplacer complètement une anecdote
export const updateAnimalAnecdote = async (req, res) => {
    try {
        const { id } = req.params;
        const { animal_id, title, content } = req.body;

        if (!validId(id) || !validId(animal_id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        if (typeof title !== 'string' || !title.trim() ||
            typeof content !== 'string' || !content.trim()) {
            return res.status(400).json({ message: 'Le titre et le contenu sont obligatoires.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const [result] = await pool.query(
            'UPDATE animal_anecdotes SET animal_id = ?, title = ?, content = ? WHERE id = ?',
            [animal_id, title.trim(), content.trim(), id]
        );

        if (result.affectedRows === 0) {
            const [existing] = await pool.query(
                'SELECT id FROM animal_anecdotes WHERE id = ?',
                [id]
            );

            if (existing.length === 0) {
                return res.status(404).json({ message: 'Anecdote introuvable.' });
            }
        }

        res.json({ message: 'Anecdote modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification de l’anecdote.' });
    }
};

// PATCH : modifier partiellement une anecdote
export const patchAnimalAnecdote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM animal_anecdotes WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Anecdote introuvable.' });
        }

        const allowedFields = ['animal_id', 'title', 'content'];
        const fields = allowedFields.filter(field =>
            Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (fields.length === 0) {
            return res.status(400).json({ message: 'Aucun champ valide à modifier.' });
        }

        const data = { ...rows[0], ...req.body };

        if (!validId(data.animal_id)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        if (typeof data.title !== 'string' || !data.title.trim() ||
            typeof data.content !== 'string' || !data.content.trim()) {
            return res.status(400).json({ message: 'Le titre et le contenu sont obligatoires.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [data.animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const values = fields.map(field => data[field].trim
            ? data[field].trim()
            : data[field]
        );

        await pool.query(
            `UPDATE animal_anecdotes SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        res.json({ message: 'Anecdote modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification de l’anecdote.' });
    }
};

// DELETE : supprimer une anecdote
export const deleteAnimalAnecdote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [result] = await pool.query(
            'DELETE FROM animal_anecdotes WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Anecdote introuvable.' });
        }

        res.json({ message: 'Anecdote supprimée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression de l’anecdote.' });
    }
};

