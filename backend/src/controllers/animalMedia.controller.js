import pool from '../config/database.js';

const allowedTypes = ['image', 'video', 'audio'];

const validId = (id) =>
    Number.isInteger(Number(id)) && Number(id) > 0;

// GET : tous les médias
export const getAllAnimalMedia = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT am.*, a.name AS animal_name
            FROM animal_media am
            JOIN animals a ON am.animal_id = a.id
            ORDER BY am.id DESC
        `);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des médias.' });
    }
};

// GET : médias d'un animal
export const getMediaByAnimal = async (req, res) => {
    try {
        const { animalId } = req.params;

        if (!validId(animalId)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        const [rows] = await pool.query(`
            SELECT * FROM animal_media
            WHERE animal_id = ?
            ORDER BY is_primary DESC, id DESC
        `, [animalId]);

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération des médias.' });
    }
};

// GET : un média par ID
export const getAnimalMediaById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM animal_media WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Média introuvable.' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la récupération du média.' });
    }
};

// POST : ajouter un média
export const createAnimalMedia = async (req, res) => {
    try {
        const {
            animal_id,
            media_type,
            file_url,
            title = null,
            description = null,
            is_primary = 0
        } = req.body;

        if (!validId(animal_id)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        if (!allowedTypes.includes(media_type)) {
            return res.status(400).json({
                message: 'Type invalide. Utilisez image, video ou audio.'
            });
        }

        if (typeof file_url !== 'string' || !file_url.trim()) {
            return res.status(400).json({ message: 'file_url est obligatoire.' });
        }

        if (![0, 1, true, false].includes(is_primary)) {
            return res.status(400).json({ message: 'is_primary doit être 0 ou 1.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const [result] = await pool.query(`
            INSERT INTO animal_media
            (animal_id, media_type, file_url, title, description, is_primary)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [
            animal_id,
            media_type,
            file_url.trim(),
            title,
            description,
            is_primary ? 1 : 0
        ]);

        res.status(201).json({
            message: 'Média ajouté avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de l’ajout du média.' });
    }
};

// PUT : remplacer complètement un média
export const updateAnimalMedia = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            animal_id,
            media_type,
            file_url,
            title = null,
            description = null,
            is_primary = 0
        } = req.body;

        if (!validId(id) || !validId(animal_id)) {
            return res.status(400).json({ message: 'Identifiant invalide.' });
        }

        if (!allowedTypes.includes(media_type)) {
            return res.status(400).json({ message: 'Type de média invalide.' });
        }

        if (typeof file_url !== 'string' || !file_url.trim()) {
            return res.status(400).json({ message: 'file_url est obligatoire.' });
        }

        if (![0, 1, true, false].includes(is_primary)) {
            return res.status(400).json({ message: 'is_primary doit être 0 ou 1.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const [result] = await pool.query(`
            UPDATE animal_media
            SET animal_id = ?, media_type = ?, file_url = ?,
                title = ?, description = ?, is_primary = ?
            WHERE id = ?
        `, [
            animal_id,
            media_type,
            file_url.trim(),
            title,
            description,
            is_primary ? 1 : 0,
            id
        ]);

        if (result.affectedRows === 0) {
            const [existing] = await pool.query(
                'SELECT id FROM animal_media WHERE id = ?',
                [id]
            );

            if (existing.length === 0) {
                return res.status(404).json({ message: 'Média introuvable.' });
            }
        }

        res.json({ message: 'Média modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification du média.' });
    }
};

// PATCH : modifier partiellement un média
export const patchAnimalMedia = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM animal_media WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Média introuvable.' });
        }

        const allowedFields = [
            'animal_id', 'media_type', 'file_url',
            'title', 'description', 'is_primary'
        ];

        const data = { ...rows[0] };
        const fields = allowedFields.filter(field =>
            Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (fields.length === 0) {
            return res.status(400).json({ message: 'Aucun champ valide à modifier.' });
        }

        for (const field of fields) {
            data[field] = req.body[field];
        }

        if (!validId(data.animal_id)) {
            return res.status(400).json({ message: 'ID animal invalide.' });
        }

        if (!allowedTypes.includes(data.media_type)) {
            return res.status(400).json({ message: 'Type de média invalide.' });
        }

        if (typeof data.file_url !== 'string' || !data.file_url.trim()) {
            return res.status(400).json({ message: 'file_url est obligatoire.' });
        }

        if (![0, 1, true, false].includes(data.is_primary)) {
            return res.status(400).json({ message: 'is_primary doit être 0 ou 1.' });
        }

        const [animals] = await pool.query(
            'SELECT id FROM animals WHERE id = ?',
            [data.animal_id]
        );

        if (animals.length === 0) {
            return res.status(404).json({ message: 'Animal introuvable.' });
        }

        const setClause = fields.map(field => `${field} = ?`).join(', ');
        const values = fields.map(field =>
            field === 'file_url' ? data[field].trim() :
            field === 'is_primary' ? (data[field] ? 1 : 0) :
            data[field]
        );

        await pool.query(
            `UPDATE animal_media SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        res.json({ message: 'Média modifié avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la modification du média.' });
    }
};

// DELETE : supprimer un média
export const deleteAnimalMedia = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [result] = await pool.query(
            'DELETE FROM animal_media WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Média introuvable.' });
        }

        res.json({ message: 'Média supprimé avec succès.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la suppression du média.' });
    }
};
