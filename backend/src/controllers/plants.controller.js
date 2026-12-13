import db from '../config/database.js';

const fields = [
    'name',
    'scientific_name',
    'family',
    'origin',
    'description',
    'habitat',
    'height',
    'particularities',
    'medicinal_uses',
    'properties',
    'flowering_period',
    'fruits',
    'ecological_importance',
    'image_url'
];

const validId = (id) => /^\d+$/.test(id) && Number(id) > 0;

// GET : récupérer toutes les plantes
export const getAllPlants = async (req, res) => {
    try {
        const [plants] = await db.query(
            'SELECT * FROM plants ORDER BY name ASC'
        );

        res.json(plants);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// GET : récupérer une plante par ID
export const getPlantById = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const [plants] = await db.execute(
            'SELECT * FROM plants WHERE id = ?',
            [req.params.id]
        );

        if (plants.length === 0) {
            return res.status(404).json({ message: 'Plante introuvable.' });
        }

        res.json(plants[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// POST : ajouter une plante
export const createPlant = async (req, res) => {
    try {
        const name = typeof req.body.name === 'string'
            ? req.body.name.trim()
            : '';

        if (!name) {
            return res.status(400).json({
                message: 'Le nom de la plante est obligatoire.'
            });
        }

        const values = fields.map(field =>
            field === 'name' ? name : (req.body[field] ?? null)
        );

        const placeholders = fields.map(() => '?').join(', ');

        const [result] = await db.execute(
            `INSERT INTO plants (${fields.join(', ')})
             VALUES (${placeholders})`,
            values
        );

        res.status(201).json({
            message: 'Plante ajoutée avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de l’ajout.' });
    }
};

// PUT : remplacer toutes les informations
export const updatePlant = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const name = typeof req.body.name === 'string'
            ? req.body.name.trim()
            : '';

        if (!name) {
            return res.status(400).json({
                message: 'Le nom de la plante est obligatoire.'
            });
        }

        const values = fields.map(field =>
            field === 'name' ? name : (req.body[field] ?? null)
        );

        const assignments = fields.map(field => `${field} = ?`).join(', ');

        const [result] = await db.execute(
            `UPDATE plants SET ${assignments} WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Plante introuvable.' });
        }

        res.json({ message: 'Plante modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// PATCH : modifier uniquement les champs envoyés
export const patchPlant = async (req, res) => {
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
            `UPDATE plants SET ${assignments} WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Plante introuvable.' });
        }

        res.json({ message: 'Plante modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// DELETE : supprimer une plante
export const deletePlant = async (req, res) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        const [result] = await db.execute(
            'DELETE FROM plants WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Plante introuvable.' });
        }

        res.json({ message: 'Plante supprimée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression.' });
    }
};

