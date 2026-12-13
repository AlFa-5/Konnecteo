import express from 'express';

import {
    getAllZones,
    getZoneById,
    createZone,
    updateZone,
    patchZone,
    deleteZone
} from '../controllers/zones.controller.js';

const router = express.Router();

router.get('/', getAllZones);
router.get('/:id', getZoneById);
router.post('/', createZone);
router.put('/:id', updateZone);
router.patch('/:id', patchZone);
router.delete('/:id', deleteZone);

export default router;
