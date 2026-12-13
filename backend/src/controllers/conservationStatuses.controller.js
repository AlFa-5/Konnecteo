import pool from '../config/database.js';

// GET : tous les statuts de conservation
export const getAllConservationStatuses = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM conservation_statuses ORDER BY id ASC'
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération des statuts.'
        });
    }
};

// GET : un statut par ID
export const getConservationStatusById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({ message: 'ID invalide.' });
        }

        const [rows] = await pool.query(
            'SELECT * FROM conservation_statuses WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Statut introuvable.' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération du statut.'
        });
    }
};

// GET : un statut par code UICN
export const getConservationStatusByCode = async (req, res) => {
    try {
        const { code } = req.params;

        const [rows] = await pool.query(
            'SELECT * FROM conservation_statuses WHERE code = ?',
            [code.toUpperCase()]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Statut introuvable.' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erreur lors de la récupération du statut.'
        });
    }
};
