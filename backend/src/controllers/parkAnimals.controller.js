import db from '../config/database.js';

const fields = [
    'park_id',
    'animal_id',
    'zone_id',
    'quantity',
    'notes',
    'map_x',
    'map_y',
    'map_z'
];

const validId = id => /^\d+$/.test(String(id)) && Number(id) > 0;

// Vérifier que le parc, l'animal et la zone existent
const validateRelations = async (parkId, animalId, zoneId) => {
    const [parks] = await db.query(
        'SELECT id FROM parks WHERE id = ?',
        [parkId]
    );

    if (parks.length === 0) {
        return 'Parc introuvable';
    }

    const [animals] = await db.query(
        'SELECT id FROM animals WHERE id = ?',
        [animalId]
    );

    if (animals.length === 0) {
        return 'Animal introuvable';
    }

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

// GET : récupérer toutes les associations
export const getAllParkAnimals = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT pa.*, p.name AS park_name,
                   a.name AS animal_name,
                   a.scientific_name,
                   z.name AS zone_name
            FROM park_animals pa
            JOIN parks p ON pa.park_id = p.id
            JOIN animals a ON pa.animal_id = a.id
            LEFT JOIN zones z ON pa.zone_id = z.id
            ORDER BY pa.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// GET : récupérer les associations d'un parc
export const getAnimalsByPark = async (req, res) => {
    try {
        const { parkId } = req.params;

        if (!validId(parkId)) {
            return res.status(400).json({ message: 'ID du parc invalide' });
        }

        const [rows] = await db.query(`
            SELECT pa.*, a.name AS animal_name,
                   a.scientific_name, z.name AS zone_name
            FROM park_animals pa
            JOIN animals a ON pa.animal_id = a.id
            LEFT JOIN zones z ON pa.zone_id = z.id
            WHERE pa.park_id = ?
            ORDER BY pa.id DESC
        `, [parkId]);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// GET : récupérer une association par son ID
export const getParkAnimalById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide' });
        }

        const [rows] = await db.query(
            'SELECT * FROM park_animals WHERE id = ?',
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

// POST : associer un animal à un parc
export const createParkAnimal = async (req, res) => {
    try {
        const {
            park_id,
            animal_id,
            zone_id = null,
            quantity = 1,
            notes = null,
            map_x = null,
            map_y = null,
            map_z = null
        } = req.body;

        if (!validId(park_id) || !validId(animal_id)) {
            return res.status(400).json({
                message: 'park_id et animal_id sont obligatoires et doivent être valides'
            });
        }

        if (zone_id !== null && !validId(zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(park_id, animal_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
            return res.status(400).json({ message: 'Quantité invalide' });
        }

        const [result] = await db.query(`
            INSERT INTO park_animals
            (park_id, animal_id, zone_id, quantity, notes, map_x, map_y, map_z)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [park_id, animal_id, zone_id, quantity, notes, map_x, map_y, map_z]);

        res.status(201).json({
            message: 'Animal associé au parc avec succès',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// PUT : remplacer une association
export const updateParkAnimal = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            park_id,
            animal_id,
            zone_id = null,
            quantity = 1,
            notes = null,
            map_x = null,
            map_y = null,
            map_z = null
        } = req.body;

        if (!validId(id) || !validId(park_id) || !validId(animal_id)) {
            return res.status(400).json({ message: 'Données invalides' });
        }

        if (zone_id !== null && !validId(zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(park_id, animal_id, zone_id);

        if (relationError) {
            return res.status(400).json({ message: relationError });
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
            return res.status(400).json({ message: 'Quantité invalide' });
        }

        const [result] = await db.query(`
            UPDATE park_animals
            SET park_id = ?, animal_id = ?, zone_id = ?,
                quantity = ?, notes = ?, map_x = ?, map_y = ?, map_z = ?
            WHERE id = ?
        `, [park_id, animal_id, zone_id, quantity, notes, map_x, map_y, map_z, id]);

        if (result.affectedRows === 0) {
            const [existing] = await db.query(
                'SELECT id FROM park_animals WHERE id = ?',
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
export const patchParkAnimal = async (req, res) => {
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
            'SELECT * FROM park_animals WHERE id = ?',
            [id]
        );

        if (currentRows.length === 0) {
            return res.status(404).json({ message: 'Association introuvable' });
        }

        const current = currentRows[0];
        const data = { ...current, ...req.body };

        if (!validId(data.park_id) || !validId(data.animal_id)) {
            return res.status(400).json({ message: 'Données invalides' });
        }

        if (data.zone_id !== null && !validId(data.zone_id)) {
            return res.status(400).json({ message: 'zone_id invalide' });
        }

        const relationError = await validateRelations(
            data.park_id,
            data.animal_id,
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
            `UPDATE park_animals SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        res.json({ message: 'Association modifiée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// DELETE : supprimer une association
export const deleteParkAnimal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide' });
        }

        const [result] = await db.query(
            'DELETE FROM park_animals WHERE id = ?',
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
