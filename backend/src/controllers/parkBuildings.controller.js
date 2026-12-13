import pool from '../config/database.js';

const allowedFields = [
    'park_id',
    'building_id',
    'zone_id',
    'notes',
    'map_x',
    'map_y',
    'map_z'
];

const validId = (id) => Number.isInteger(Number(id)) && Number(id) > 0;

// Vérifier les relations entre parc, bâtiment et zone
const validateRelations = async (data) => {
    const [parks] = await pool.query(
        'SELECT id FROM parks WHERE id = ?',
        [data.park_id]
    );

    if (parks.length === 0) {
        return 'Parc introuvable.';
    }

    const [buildings] = await pool.query(
        'SELECT id FROM buildings WHERE id = ?',
        [data.building_id]
    );

    if (buildings.length === 0) {
        return 'Bâtiment introuvable.';
    }

    if (data.zone_id !== null && data.zone_id !== undefined) {
        const [zones] = await pool.query(
            'SELECT id FROM zones WHERE id = ? AND park_id = ?',
            [data.zone_id, data.park_id]
        );

        if (zones.length === 0) {
            return 'Zone introuvable ou ne appartenant pas à ce parc.';
        }
    }

    return null;
};

// GET : toutes les associations
export const getAllParkBuildings = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT
                pb.*,
                p.name AS park_name,
                b.name AS building_name,
                z.name AS zone_name
            FROM park_buildings pb
            JOIN parks p ON pb.park_id = p.id
            JOIN buildings b ON pb.building_id = b.id
            LEFT JOIN zones z ON pb.zone_id = z.id
            ORDER BY pb.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des associations.' });
    }
};

// GET : associations d'un parc
export const getBuildingsByPark = async (req, res) => {
    try {
        const { parkId } = req.params;

        if (!validId(parkId)) {
            return res.status(400).json({ message: 'ID du parc invalide.' });
        }

        const [rows] = await pool.query(`
            SELECT
                pb.*,
                b.name AS building_name,
                z.name AS zone_name
            FROM park_buildings pb
            JOIN buildings b ON pb.building_id = b.id
            LEFT JOIN zones z ON pb.zone_id = z.id
            WHERE pb.park_id = ?
            ORDER BY pb.id DESC
        `, [parkId]);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des bâtiments du parc.' });
    }
};

// GET : une association par ID
export const getParkBuildingById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM park_buildings WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Association introuvable.' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération de l’association.' });
    }
};

// POST : créer une association
export const createParkBuilding = async (req, res) => {
    try {
        const data = {};

        for (const field of allowedFields) {
            data[field] = req.body[field] ?? null;
        }

        if (!validId(data.park_id) || !validId(data.building_id)) {
            return res.status(400).json({
                message: 'park_id et building_id doivent être des identifiants valides.'
            });
        }

        const relationError = await validateRelations(data);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const [result] = await pool.query(
            `INSERT INTO park_buildings
            (park_id, building_id, zone_id, notes, map_x, map_y, map_z)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                data.park_id,
                data.building_id,
                data.zone_id,
                data.notes,
                data.map_x,
                data.map_y,
                data.map_z
            ]
        );

        res.status(201).json({
            message: 'Bâtiment associé au parc avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la création de l’association.' });
    }
};

// PUT : remplacer complètement une association
export const updateParkBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const data = {};

        for (const field of allowedFields) {
            data[field] = req.body[field] ?? null;
        }

        if (!validId(data.park_id) || !validId(data.building_id)) {
            return res.status(400).json({
                message: 'park_id et building_id doivent être des identifiants valides.'
            });
        }

        const relationError = await validateRelations(data);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const [result] = await pool.query(`
            UPDATE park_buildings
            SET park_id = ?, building_id = ?, zone_id = ?,
                notes = ?, map_x = ?, map_y = ?, map_z = ?
            WHERE id = ?
        `, [
            data.park_id,
            data.building_id,
            data.zone_id,
            data.notes,
            data.map_x,
            data.map_y,
            data.map_z,
            id
        ]);

        if (result.affectedRows === 0) {
            const [existing] = await pool.query(
                'SELECT id FROM park_buildings WHERE id = ?',
                [id]
            );

            if (existing.length === 0) {
                return res.status(404).json({ message: 'Association introuvable.' });
            }
        }

        res.json({ message: 'Association modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification de l’association.' });
    }
};

// PATCH : modifier partiellement une association
export const patchParkBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM park_buildings WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Association introuvable.' });
        }

        const data = { ...rows[0] };

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                data[field] = req.body[field];
            }
        }

        if (!validId(data.park_id) || !validId(data.building_id)) {
            return res.status(400).json({
                message: 'park_id et building_id doivent être des identifiants valides.'
            });
        }

        const relationError = await validateRelations(data);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        const fields = allowedFields.filter(field =>
            Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (fields.length === 0) {
            return res.status(400).json({ message: 'Aucun champ valide à modifier.' });
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const values = fields.map(field => data[field]);

        await pool.query(
            `UPDATE park_buildings SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        res.json({ message: 'Association modifiée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification de l’association.' });
    }
};

// DELETE : supprimer une association
export const deleteParkBuilding = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [result] = await pool.query(
            'DELETE FROM park_buildings WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Association introuvable.' });
        }

        res.json({ message: 'Association supprimée avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression de l’association.' });
    }
};
