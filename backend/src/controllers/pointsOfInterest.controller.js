import db from '../config/database.js';

const fields = [
    'park_id',
    'zone_id',
    'name',
    'type',
    'description',
    'latitude',
    'longitude',
    'map_x',
    'map_y',
    'map_z',
    'image_url'
];

const validId = id => /^\d+$/.test(String(id ?? '')) && Number(id) > 0;

const validateRelations = async (park_id, zone_id) => {
    const [parks] = await db.query(
        'SELECT id FROM parks WHERE id = ?',
        [park_id]
    );

    if (parks.length === 0) {
        return 'Le parc indiqué n’existe pas.';
    }

    if (zone_id !== null && zone_id !== undefined) {
        const [zones] = await db.query(
            'SELECT id FROM zones WHERE id = ? AND park_id = ?',
            [zone_id, park_id]
        );

        if (zones.length === 0) {
            return 'La zone indiquée n’existe pas dans ce parc.';
        }
    }

    return null;
};

// GET - Récupérer tous les points d'intérêt
export const getAllPointsOfInterest = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT poi.*, p.name AS park_name, z.name AS zone_name
            FROM points_of_interest poi
            INNER JOIN parks p ON poi.park_id = p.id
            LEFT JOIN zones z ON poi.zone_id = z.id
            ORDER BY poi.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des points d’intérêt.'
        });
    }
};

// GET - Récupérer un point par ID
export const getPointOfInterestById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [rows] = await db.query(`
            SELECT poi.*, p.name AS park_name, z.name AS zone_name
            FROM points_of_interest poi
            INNER JOIN parks p ON poi.park_id = p.id
            LEFT JOIN zones z ON poi.zone_id = z.id
            WHERE poi.id = ?
        `, [id]);

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Point d’intérêt introuvable.'
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération du point d’intérêt.'
        });
    }
};

// POST - Ajouter un point d'intérêt
export const createPointOfInterest = async (req, res) => {
    try {
        const { park_id, zone_id, name } = req.body;

        if (!validId(park_id) || typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Un park_id valide et un nom sont obligatoires.'
            });
        }

        if (zone_id != null && !validId(zone_id)) {
            return res.status(400).json({
                message: 'Identifiant de zone invalide.'
            });
        }

        const relationError = await validateRelations(park_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const data = fields.map(field =>
            field === 'name' ? name.trim() : req.body[field] ?? null
        );

        const [result] = await db.query(
            `INSERT INTO points_of_interest (${fields.join(', ')})
             VALUES (${fields.map(() => '?').join(', ')})`,
            data
        );

        res.status(201).json({
            message: 'Point d’intérêt ajouté avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de l’ajout du point d’intérêt.'
        });
    }
};

// PUT - Remplacer les informations d'un point
export const updatePointOfInterest = async (req, res) => {
    try {
        const { id } = req.params;
        const { park_id, zone_id, name } = req.body;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        if (!validId(park_id) || typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                message: 'Un park_id valide et un nom sont obligatoires.'
            });
        }

        if (zone_id != null && !validId(zone_id)) {
            return res.status(400).json({
                message: 'Identifiant de zone invalide.'
            });
        }

        const relationError = await validateRelations(park_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const data = fields.map(field =>
            field === 'name' ? name.trim() : req.body[field] ?? null
        );

        const [result] = await db.query(
            `UPDATE points_of_interest
             SET ${fields.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...data, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Point introuvable ou aucune modification effectuée.'
            });
        }

        res.json({ message: 'Point d’intérêt modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification du point d’intérêt.'
        });
    }
};

// PATCH - Modifier uniquement les champs envoyés
export const patchPointOfInterest = async (req, res) => {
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
            ('park_id' in req.body && !validId(req.body.park_id)) ||
            ('zone_id' in req.body &&
                req.body.zone_id != null && !validId(req.body.zone_id))
        ) {
            return res.status(400).json({
                message: 'Nom, parc ou zone invalide.'
            });
        }

        const [current] = await db.query(
            'SELECT park_id, zone_id FROM points_of_interest WHERE id = ?',
            [id]
        );

        if (current.length === 0) {
            return res.status(404).json({
                message: 'Point d’intérêt introuvable.'
            });
        }

        const park_id = req.body.park_id ?? current[0].park_id;
        const zone_id = Object.prototype.hasOwnProperty.call(req.body, 'zone_id')
            ? req.body.zone_id
            : current[0].zone_id;

        const relationError = await validateRelations(park_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const values = updates.map(field =>
            field === 'name' ? req.body[field].trim() : req.body[field]
        );

        const [result] = await db.query(
            `UPDATE points_of_interest
             SET ${updates.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...values, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Point introuvable ou aucune modification effectuée.'
            });
        }

        res.json({ message: 'Point d’intérêt modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la modification du point d’intérêt.'
        });
    }
};

// DELETE - Supprimer un point d'intérêt
export const deletePointOfInterest = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [result] = await db.query(
            'DELETE FROM points_of_interest WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Point d’intérêt introuvable.'
            });
        }

        res.json({ message: 'Point d’intérêt supprimé avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression du point d’intérêt.'
        });
    }
};
