import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/database.js';
import animalsRoutes from './routes/animals.routes.js';
import plantsRoutes from './routes/plants.routes.js';
import buildingsRoutes from './routes/buildings.routes.js';
import parksRoutes from './routes/parks.routes.js';
import zonesRoutes from './routes/zones.routes.js';
import pointsOfInterestRoutes from './routes/pointsOfInterest.routes.js';
import parkAnimalsRoutes from './routes/parkAnimals.routes.js';
import parkPlantsRoutes from './routes/parkPlants.routes.js';
import parkBuildingsRoutes from './routes/parkBuildings.routes.js';
import conservationStatusesRoutes from './routes/conservationStatuses.routes.js';
import animalMediaRoutes from './routes/animalMedia.routes.js';
import animalAnecdotesRoutes from './routes/animalAnecdotes.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/animals', animalsRoutes);
app.use('/api/plants', plantsRoutes);
app.use('/api/buildings', buildingsRoutes);
app.use('/api/parks', parksRoutes);
app.use('/api/zones', zonesRoutes);
app.use('/api/points-of-interest', pointsOfInterestRoutes);
app.use('/api/park-animals', parkAnimalsRoutes);
app.use('/api/park-plants', parkPlantsRoutes);
app.use('/api/park-buildings', parkBuildingsRoutes);
app.use('/api/conservation-statuses', conservationStatusesRoutes);
app.use('/api/animal-media', animalMediaRoutes);
app.use('/api/animal-anecdotes', animalAnecdotesRoutes);

// Route d'accueil
app.get('/', (req, res) => {
    res.json({
        message: 'Bienvenue sur l API Konnecteo !',
        status: 'OK'
    });
});

// Route de test de la base de données
app.get('/api/health/db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT NOW() AS date');

        res.json({
            status: 'OK',
            message: 'Connexion à MariaDB réussie !',
            database: process.env.DB_NAME,
            date: rows[0].date
        });
    } catch (error) {
        console.error('Erreur MariaDB :', error.message);

        res.status(500).json({
            status: 'ERROR',
            message: 'Impossible de contacter la base de données.'
        });
    }
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur Konnecteo démarré sur le port ${PORT}`);
});
