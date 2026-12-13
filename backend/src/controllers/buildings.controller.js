import db from '../config/database.js';

const fields = [
    'name',
    'category',
    'description',
    'function',
    'image_url'
];

const validId = id => /^\d+$/.test(id) && Number(id) > 0;

// GET - Récupérer tous les bâtiments
export const getAllBuildings = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM buildings ORDER BY id DESC'
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des bâtiments.'
        });
    }
};

// GET - Récupérer un bâtiment par ID
export const getBuildingById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [rows] = await db.query(
            'SELECT * FROM buildings WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Bâtiment introuvable.'
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération du bâtiment.'
        });
    }
};

// POST - Ajouter un bâtiment
export const createBuilding = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: 'Le nom du bâtiment est obligatoire.'
            });
        }

        const data = fields.map(field =>
            field === 'name'
                ? name.trim()
                : req.body[field] ?? null
        );

        const [result] = await db.query(
            `INSERT INTO buildings (${fields.join(', ')})
             VALUES (${fields.map(() => '?').join(', ')})`,
            data
        );

        res.status(201).json({
            message: 'Bâtiment ajouté avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de l’ajout du bâtiment.'
        });
    }
};

// PUT - Remplacer les informations d'un bâtiment
export const updateBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: 'Le nom du bâtiment est obligatoire.'
            });
        }

        const data = fields.map(field =>
            field === 'name'
                ? name.trim()
                : req.body[field] ?? null
        );

        const [result] = await db.query(
            `UPDATE buildings
             SET ${fields.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...data, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Bâtiment introuvable.'
            });
        }

        res.json({
            message: 'Bâtiment modifié avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification du bâtiment.'
        });
    }
};

// PATCH - Modifier uniquement les champs envoyés
export const patchBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const updates = fields.filter(field =>
            Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (updates.length === 0) {
            return res.status(400).json({
                message: 'Aucune information à modifier.'
            });
        }

        if (
            Object.prototype.hasOwnProperty.call(req.body, 'name') &&
            (typeof req.body.name !== 'string' || !req.body.name.trim())
        ) {
            return res.status(400).json({
                message: 'Le nom du bâtiment ne peut pas être vide.'
            });
        }

        const values = updates.map(field =>
            field === 'name'
                ? req.body[field].trim()
                : req.body[field]
        );

        const [result] = await db.query(
            `UPDATE buildings
             SET ${updates.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...values, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Bâtiment introuvable ou aucune modification effectuée.'
            });
        }

        res.json({
            message: 'Bâtiment modifié avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification du bâtiment.'
        });
    }
};

// DELETE - Supprimer un bâtiment
export const deleteBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [result] = await db.query(
            'DELETE FROM buildings WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Bâtiment introuvable.'
            });
        }

        res.json({
            message: 'Bâtiment supprimé avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression du bâtiment.'
        });
    }
};
