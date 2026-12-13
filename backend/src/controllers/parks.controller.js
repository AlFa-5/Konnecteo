import db from '../config/database.js';

const fields = [
    'name',
    'slug',
    'description',
    'address',
    'latitude',
    'longitude',
    'image_url',
    'is_active'
];

const validId = id => /^\d+$/.test(id) && Number(id) > 0;

// GET - Récupérer tous les parcs
export const getAllParks = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM parks ORDER BY id DESC'
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des parcs.'
        });
    }
};

// GET - Récupérer un parc par ID
export const getParkById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [rows] = await db.query(
            'SELECT * FROM parks WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Parc introuvable.'
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération du parc.'
        });
    }
};

// POST - Ajouter un parc
export const createPark = async (req, res) => {
    try {
        const { name, slug } = req.body;

        if (
            typeof name !== 'string' || !name.trim() ||
            typeof slug !== 'string' || !slug.trim()
        ) {
            return res.status(400).json({
                message: 'Le nom et le slug du parc sont obligatoires.'
            });
        }

        const data = fields.map(field => {
            if (field === 'name' || field === 'slug') {
                return req.body[field].trim();
            }

            return req.body[field] ?? null;
        });

        const [result] = await db.query(
            `INSERT INTO parks (${fields.join(', ')})
             VALUES (${fields.map(() => '?').join(', ')})`,
            data
        );

        res.status(201).json({
            message: 'Parc ajouté avec succès.',
            id: result.insertId
        });
    } catch (error) {
        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Ce slug est déjà utilisé.'
            });
        }

        res.status(500).json({
            message: 'Erreur lors de l’ajout du parc.'
        });
    }
};

// PUT - Remplacer les informations d'un parc
export const updatePark = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, slug } = req.body;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        if (
            typeof name !== 'string' || !name.trim() ||
            typeof slug !== 'string' || !slug.trim()
        ) {
            return res.status(400).json({
                message: 'Le nom et le slug du parc sont obligatoires.'
            });
        }

        const data = fields.map(field => {
            if (field === 'name' || field === 'slug') {
                return req.body[field].trim();
            }

            return req.body[field] ?? null;
        });

        const [result] = await db.query(
            `UPDATE parks
             SET ${fields.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...data, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Parc introuvable.'
            });
        }

        res.json({
            message: 'Parc modifié avec succès.'
        });
    } catch (error) {
        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Ce slug est déjà utilisé.'
            });
        }

        res.status(500).json({
            message: 'Erreur lors de la modification du parc.'
        });
    }
};

// PATCH - Modifier uniquement les champs envoyés
export const patchPark = async (req, res) => {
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
            ('slug' in req.body &&
                (typeof req.body.slug !== 'string' || !req.body.slug.trim()))
        ) {
            return res.status(400).json({
                message: 'Le nom et le slug ne peuvent pas être vides.'
            });
        }

        const values = updates.map(field =>
            ['name', 'slug'].includes(field)
                ? req.body[field].trim()
                : req.body[field]
        );

        const [result] = await db.query(
            `UPDATE parks
             SET ${updates.map(field => `${field} = ?`).join(', ')}
             WHERE id = ?`,
            [...values, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Parc introuvable ou aucune modification effectuée.'
            });
        }

        res.json({
            message: 'Parc modifié avec succès.'
        });
    } catch (error) {
        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Ce slug est déjà utilisé.'
            });
        }

        res.status(500).json({
            message: 'Erreur lors de la modification du parc.'
        });
    }
};

// DELETE - Supprimer un parc
export const deletePark = async (req, res) => {
    try {
        const { id } = req.params;

        if (!validId(id)) {
            return res.status(400).json({
                message: 'Identifiant invalide.'
            });
        }

        const [result] = await db.query(
            'DELETE FROM parks WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Parc introuvable.'
            });
        }

        res.json({
            message: 'Parc supprimé avec succès.'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la suppression du parc.'
        });
    }
};
