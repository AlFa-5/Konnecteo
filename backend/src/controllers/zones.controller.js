import db from '../config/database.js';

const fields = [
    'park_id',
    'name',
    'description',
    'category',
    'map_x',
    'map_z',
    'radius_x',
    'radius_z'
];

const validId = id => /^\d+$/.test(id) && Number(id) > 0;

// GET - Récupérer toutes les zones
export const getAllZones = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT z.*, p.name AS park_name
             FROM zones z
             INNER JOIN parks p ON z.park_id = p.id
             ORDER BY z.id DESC`
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des zones.'
        });
    }
};

// GET - Récupérer une zone par ID
export const getZoneById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [rows] = await db.query(
            `SELECT z.*, p.name AS park_name
             FROM zones z
             INNER JOIN parks p ON z.park_id = p.id
             WHERE z.id = ?`,
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Zone introuvable.'
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération de la zone.'
        });
    }
};

// POST - Ajouter une zone
export const createZone = async (req, res) => {
    try {
        const { park_id, name } = req.body;

        if (
            !validId(String(park_id ?? '')) ||
            typeof name !== 'string' ||
            !name.trim()
        ) {
            return res.status(400).json({
                message: 'Un park_id valide et un nom sont obligatoires.'
            });
        }

        const [parks] = await db.query(
            'SELECT id FROM parks WHERE id = ?',
            [park_id]
        );

        if (parks.length === 0) {
            return res.status(400).json({
                message: 'Le parc indiqué n’existe pas.'
            });
        }

        const data = fields.map(field =>
            field === 'name'
                ? req.body[field].trim()
                : req.body[field] ?? null
        );

        const [result] = await db.query(
            `INSERT INTO zones (${fields.join(', ')})
             VALUES (${fields.map(() => '?').join(', ')})`,
            data
        );

        res.status(201).json({
            message: 'Zone ajoutée avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de l’ajout de la zone.'
        });
    }
};

// PUT - Remplacer les informations d'une zone
export const updateZone = async (req, res) => {
    try {
        const { id } = req.params;
        const { park_id, name } = req.body;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        if (
            !validId(String(park_id ?? '')) ||
            typeof name !== 'string' ||
            !name.trim()
        ) {
            return res.status(400).json({
                message: 'Un park_id valide et un nom sont obligatoires.'
            });
        }

        const [parks] = await db.query(
            'SELECT id FROM parks WHERE id = ?',
            [park_id]
        );

        if (parks.length === 0) {
            return res.status(400).json({
                message: 'Le parc indiqué n’existe pas.'
            });
        }

        const data = fields.map(field =>
            field === 'name'
                ? req.body[field].trim()
                : req.body[field] ?? null
        );

        const [result] = await db.query(
            `UPDATE zones
             SET ${fields.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...data, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Zone introuvable ou aucune modification effectuée.'
            });
        }

        res.json({
            message: 'Zone modifiée avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification de la zone.'
        });
    }
};

// PATCH - Modifier uniquement les champs envoyés
export const patchZone = async (req, res) => {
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
            ('name' in req.body &&
                (typeof req.body.name !== 'string' || !req.body.name.trim())) ||
            ('park_id' in req.body &&
                !validId(String(req.body.park_id)))
        ) {
            return res.status(400).json({
                message: 'Le nom ou le park_id fourni est invalide.'
            });
        }

        if ('park_id' in req.body) {
            const [parks] = await db.query(
                'SELECT id FROM parks WHERE id = ?',
                [req.body.park_id]
            );

            if (parks.length === 0) {
                return res.status(400).json({
                    message: 'Le parc indiqué n’existe pas.'
                });
            }
        }

        const values = updates.map(field =>
            field === 'name'
                ? req.body[field].trim()
                : req.body[field]
        );

        const [result] = await db.query(
            `UPDATE zones
             SET ${updates.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...values, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Zone introuvable ou aucune modification effectuée.'
            });
        }

        res.json({
            message: 'Zone modifiée avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification de la zone.'
        });
    }
};

// DELETE - Supprimer une zone
export const deleteZone = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [result] = await db.query(
            'DELETE FROM zones WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Zone introuvable.'
            });
        }

        res.json({
            message: 'Zone supprimée avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression de la zone.'
        });
    }
};