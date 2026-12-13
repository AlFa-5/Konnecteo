import db from '../config/database.js';

const fields = [
    'park_id',
    'plant_id',
    'zone_id',
    'quantity',
    'notes',
    'map_x',
    'map_y',
    'map_z'
];

const validId = id => /^\d+$/.test(String(id)) && Number(id) > 0;

// Vérifier les relations
const validateRelations = async (parkId, plantId, zoneId) => {
    const [parks] = await db.query(
        'SELECT id FROM parks WHERE id = ?',
        [parkId]
    );

    if (parks.length === 0) return 'Parc introuvable';

    const [plants] = await db.query(
        'SELECT id FROM plants WHERE id = ?',
        [plantId]
    );

    if (plants.length === 0) return 'Plante introuvable';

    if (zoneId !== null && zoneId !== undefined) {
        const [zones] = await db.query(
            'SELECT id FROM zones WHERE id = ? AND park_id = ?',
            [zoneId, parkId]
        );

        if (zones.length === 0) {
            return 'Zone introuvable ou ne appartenant pas à ce parc';
        }
    }

    return null;
};

// GET : toutes les associations
export const getAllParkPlants = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT pp.*, p.name AS park_name,
                   pl.name AS plant_name,
                   pl.scientific_name,
                   z.name AS zone_name
            FROM park_plants pp
            JOIN parks p ON pp.park_id = p.id
            JOIN plants pl ON pp.plant_id = pl.id
            LEFT JOIN zones z ON pp.zone_id = z.id
            ORDER BY pp.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// GET : plantes d'un parc
export const getPlantsByPark = async (req, res) => {
    try {
        const { parkId } = req.params;

        if (!validId(parkId)) {
            return res.status(400).json({ message: 'ID du parc invalide' });
        }

        const [rows] = await db.query(`
            SELECT pp.*, pl.name AS plant_name,
                   pl.scientific_name, z.name AS zone_name
            FROM park_plants pp
            JOIN plants pl ON pp.plant_id = pl.id
            LEFT JOIN zones z ON pp.zone_id = z.id
            WHERE pp.park_id = ?
            ORDER BY pp.id DESC
        `, [parkId]);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// GET : association par ID
export const getParkPlantById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide' });
        }

        const [rows] = await db.query(
            'SELECT * FROM park_plants WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Association introuvable' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// POST : associer une plante à un parc
export const createParkPlant = async (req, res) => {
    try {
        const {
            park_id,
            plant_id,
            zone_id = null,
            quantity = 1,
            notes = null,
            map_x = null,
            map_y = null,
            map_z = null
        } = req.body;

        if (!validId(park_id) || !validId(plant_id)) {
            return res.status(400).json({
                message: 'park_id et plant_id sont obligatoires et doivent être valides'
            });
        }

        if (zone_id !== null && !validId(zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(park_id, plant_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
            return res.status(400).json({ message: 'Quantité invalide' });
        }

        const [result] = await db.query(`
            INSERT INTO park_plants
            (park_id, plant_id, zone_id, quantity, notes, map_x, map_y, map_z)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [park_id, plant_id, zone_id, quantity, notes, map_x, map_y, map_z]);

        res.status(201).json({
            message: 'Plante associée au parc avec succès',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// PUT : remplacer une association
export const updateParkPlant = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            park_id,
            plant_id,
            zone_id = null,
            quantity = 1,
            notes = null,
            map_x = null,
            map_y = null,
            map_z = null
        } = req.body;

        if (!validId(id) || !validId(park_id) || !validId(plant_id)) {
            return res.status(400).json({ message: 'Données invalides' });
        }

        if (zone_id !== null && !validId(zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(park_id, plant_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
            return res.status(400).json({ message: 'Quantité invalide' });
        }

        const [result] = await db.query(`
            UPDATE park_plants
            SET park_id = ?, plant_id = ?, zone_id = ?,
                quantity = ?, notes = ?, map_x = ?, map_y = ?, map_z = ?
            WHERE id = ?
        `, [park_id, plant_id, zone_id, quantity, notes, map_x, map_y, map_z, id]);

        if (result.affectedRows === 0) {
            const [existing] = await db.query(
                'SELECT id FROM park_plants WHERE id = ?',
                [id]
            );

            if (existing.length === 0) {
                return res.status(404).json({ message: 'Association introuvable' });
            }
        }

        res.json({ message: 'Association modifiée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// PATCH : modifier certains champs
export const patchParkPlant = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide' });
        }

        const updates = Object.keys(req.body)
            .filter(key => fields.includes(key));

        if (updates.length === 0) {
            return res.status(400).json({ message: 'Aucun champ valide à modifier' });
        }

        const [currentRows] = await db.query(
            'SELECT * FROM park_plants WHERE id = ?',
            [id]
        );

        if (currentRows.length === 0) {
            return res.status(404).json({ message: 'Association introuvable' });
        }

        const current = currentRows[0];
        const data = { ...current, ...req.body };

        if (!validId(data.park_id) || !validId(data.plant_id)) {
            return res.status(400).json({ message: 'Données invalides' });
        }

        if (data.zone_id !== null && !validId(data.zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(
            data.park_id,
            data.plant_id,
            data.zone_id
        );

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        if (!Number.isInteger(Number(data.quantity)) || Number(data.quantity) < 0) {
            return res.status(400).json({ message: 'Quantité invalide' });
        }

        const values = updates.map(key => data[key]);
        const setClause = updates.map(key => `${key} = ?`).join(', ');

        await db.query(
            `UPDATE park_plants SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        res.json({ message: 'Association modifiée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// DELETE : supprimer une association
export const deleteParkPlant = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide' });
        }

        const [result] = await db.query(
            'DELETE FROM park_plants WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Association introuvable' });
        }

        res.json({ message: 'Association supprimée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};
