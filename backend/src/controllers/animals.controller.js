import db from '../config/database.js';

const fields = [
    'name',
    'scientific_name',
    'category',
    'description',
    'origin',
    'habitat',
    'diet',
    'behavior',
    'conservation_status_id',
    'lifespan',
    'image_url'
];

// Vérifier l'identifiant
const validId = (id) => /^\d+$/.test(id) && Number(id) > 0;

// GET : tous les animaux
export const getAllAnimals = async (req, res) => {
    try {
        const [animals] = await db.query(`
            SELECT a.*, cs.code AS conservation_code
            FROM animals a
            LEFT JOIN conservation_statuses cs
            ON a.conservation_status_id = cs.id
            ORDER BY a.name ASC
        `);

        res.json(animals);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// GET : un animal
export const getAnimalById = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const [animals] = await db.execute(
            'SELECT * FROM animals WHERE id = ?',
            [req.params.id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        res.json(animals[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// POST : ajouter un animal
export const createAnimal = async (req, res) => {
    try {
        const name = typeof req.body.name === 'string'
            ? req.body.name.trim()
            : '';

        if (!name) {
            return res.status(400).json({
                message: 'Le nom de l’animal est obligatoire.'
            });
        }

        const values = fields.map(field => {
            if (field === 'name') return name;
            return req.body[field] ?? null;
        });

        const placeholders = fields.map(() => '?').join(', ');

        const [result] = await db.execute(
            `INSERT INTO animals (${fields.join(', ')})
             VALUES (${placeholders})`,
            values
        );

        res.status(201).json({
            message: 'Animal ajouté avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de l’ajout.' });
    }
};

// PUT : remplacer toutes les informations
export const updateAnimal = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const name = typeof req.body.name === 'string'
            ? req.body.name.trim()
            : '';

        if (!name) {
            return res.status(400).json({
                message: 'Le nom de l’animal est obligatoire.'
            });
        }

        const values = fields.map(field => {
            if (field === 'name') return name;
            return req.body[field] ?? null;
        });

        const assignments = fields.map(field => `${field} = ?`).join(', ');

        const [result] = await db.execute(
            `UPDATE animals SET ${assignments} WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        res.json({ message: 'Animal modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// PATCH : modifier uniquement les champs envoyés
export const patchAnimal = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const updates = Object.keys(req.body)
            .filter(field => fields.includes(field));

        if (updates.length === 0) {
            return res.status(400).json({
                message: 'Aucune donnée valide à modifier.'
            });
        }

        if ('name' in req.body &&
            (typeof req.body.name !== 'string' || !req.body.name.trim())) {
            return res.status(400).json({
                message: 'Le nom ne peut pas être vide.'
            });
        }

        const values = updates.map(field =>
            field === 'name' ? req.body[field].trim() : req.body[field]
        );

        const assignments = updates.map(field => `${field} = ?`).join(', ');

        const [result] = await db.execute(
            `UPDATE animals SET ${assignments} WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        res.json({ message: 'Animal modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// DELETE : supprimer un animal
export const deleteAnimal = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const [result] = await db.execute(
            'DELETE FROM animals WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        res.json({ message: 'Animal supprimé avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression.' });
    }
};

