const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// JSON File Database Backup configuration
const DB_FILE = path.join(__dirname, 'database.json');

function readJsonDb() {
    if (!fs.existsSync(DB_FILE)) {
        const initialData = { favorites: [], reviews: [] };
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
        return initialData;
    }
    try {
        const raw = fs.readFileSync(DB_FILE);
        return JSON.parse(raw);
    } catch (e) {
        return { favorites: [], reviews: [] };
    }
}

function writeJsonDb(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// MongoDB / Mongoose initialization
let mongoose;
let useMongo = false;

// Mock database details (same list as frontend)
const MOVIE_DATABASE = [
    { id: 1, title: "Interstellar", genre: "Sci-Fi", rating: 8.7, year: 2014, duration: "2h 49m", director: "Christopher Nolan", cast: "Matthew McConaughey, Anne Hathaway", description: "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.", gradient: "linear-gradient(135deg, #1e1b4b, #311042)" },
    { id: 2, title: "The Dark Knight", genre: "Action", rating: 9.0, year: 2008, duration: "2h 32m", director: "Christopher Nolan", cast: "Christian Bale, Heath Ledger", description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", gradient: "linear-gradient(135deg, #0f172a, #1e293b)" },
    { id: 3, title: "Inception", genre: "Sci-Fi", rating: 8.8, year: 2010, duration: "2h 28m", director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.", gradient: "linear-gradient(135deg, #111827, #374151)" },
    { id: 4, title: "Gladiator", genre: "Action", rating: 8.5, year: 2000, duration: "2h 35m", director: "Ridley Scott", cast: "Russell Crowe, Joaquin Phoenix", description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.", gradient: "linear-gradient(135deg, #3f2f1f, #1f140a)" },
    { id: 5, title: "The Godfather", genre: "Drama", rating: 9.2, year: 1972, duration: "2h 55m", director: "Francis Ford Coppola", cast: "Marlon Brando, Al Pacino", description: "The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son.", gradient: "linear-gradient(135deg, #1c1917, #0c0a09)" },
    { id: 6, title: "Pulp Fiction", genre: "Drama", rating: 8.9, year: 1994, duration: "2h 34m", director: "Quentin Tarantino", cast: "John Travolta, Uma Thurman", description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.", gradient: "linear-gradient(135deg, #2d0a0a, #0f0505)" },
    { id: 7, title: "The Matrix", genre: "Sci-Fi", rating: 8.7, year: 1999, duration: "2h 16m", director: "Lana Wachowski, Lilly Wachowski", cast: "Keanu Reeves, Laurence Fishburne", description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.", gradient: "linear-gradient(135deg, #052e16, #022c22)" },
    { id: 8, title: "Spider-Man: Into the Spider-Verse", genre: "Action", rating: 8.4, year: 2018, duration: "1h 57m", director: "Bob Persichetti, Peter Ramsey", cast: "Shameik Moore, Jake Johnson", description: "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.", gradient: "linear-gradient(135deg, #1e1b4b, #4338ca)" },
    { id: 9, title: "Parasite", genre: "Drama", rating: 8.5, year: 2019, duration: "2h 12m", director: "Bong Joon Ho", cast: "Song Kang-ho, Lee Sun-kyun", description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", gradient: "linear-gradient(135deg, #1e293b, #0f172a)" }
];

// Try loading mongoose to connect to local MongoDB
try {
    mongoose = require('mongoose');
    const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flixquest_db';
    
    console.log('[*] Connecting to MongoDB...');
    mongoose.connect(MONGO_URI, { 
        serverSelectionTimeoutMS: 2000 // Quick timeout to fail-safe back to JSON
    })
    .then(() => {
        console.log('[✓] MongoDB connected successfully.');
        useMongo = true;
    })
    .catch((err) => {
        console.log('[!] MongoDB connection failed. Activating JSON file database fallback.');
    });
} catch (e) {
    console.log('[!] Mongoose module not found. Activating JSON database fallback.');
}

// MongoDB Schema Definitions
let FavoriteModel;
let ReviewModel;

setTimeout(() => {
    if (useMongo) {
        const FavoriteSchema = new mongoose.Schema({
            movieId: Number
        });
        const ReviewSchema = new mongoose.Schema({
            movieId: Number,
            reviewer: String,
            rating: Number,
            comment: String,
            date: { type: Date, default: Date.now }
        });
        
        FavoriteModel = mongoose.model('Favorite', FavoriteSchema);
        ReviewModel = mongoose.model('Review', ReviewSchema);
    }
}, 2500);

// API Routes

// 1. GET Movies
app.get('/api/movies', (req, res) => {
    res.json(MOVIE_DATABASE);
});

// 2. GET Favorites
app.get('/api/favorites', async (req, res) => {
    if (useMongo && FavoriteModel) {
        try {
            const favs = await FavoriteModel.find();
            return res.json(favs.map(f => f.movieId));
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    } else {
        const db = readJsonDb();
        res.json(db.favorites);
    }
});

// 3. POST Toggle Favorite
app.post('/api/favorites', async (req, res) => {
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ error: "Missing movieId" });

    if (useMongo && FavoriteModel) {
        try {
            const exists = await FavoriteModel.findOne({ movieId });
            if (exists) {
                await FavoriteModel.deleteOne({ movieId });
                return res.json({ favorited: false, message: "Removed from favorites" });
            } else {
                const fav = new FavoriteModel({ movieId });
                await fav.save();
                return res.json({ favorited: true, message: "Added to favorites" });
            }
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    } else {
        const db = readJsonDb();
        const index = db.favorites.indexOf(movieId);
        let favorited = false;
        if (index > -1) {
            db.favorites.splice(index, 1);
        } else {
            db.favorites.push(movieId);
            favorited = true;
        }
        writeJsonDb(db);
        res.json({ favorited, message: favorited ? "Added to favorites" : "Removed from favorites" });
    }
});

// 4. GET Reviews
app.get('/api/reviews', async (req, res) => {
    if (useMongo && ReviewModel) {
        try {
            const reviews = await ReviewModel.find().sort({ date: -1 });
            return res.json(reviews);
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    } else {
        const db = readJsonDb();
        res.json(db.reviews);
    }
});

// 5. POST Submit Review
app.post('/api/reviews', async (req, res) => {
    const { movieId, reviewer, rating, comment } = req.body;
    if (!movieId || !rating) return res.status(400).json({ error: "Missing required fields" });

    const reviewObj = {
        movieId: parseInt(movieId),
        reviewer: reviewer || "Anonymous",
        rating: parseFloat(rating),
        comment: comment || "",
        date: new Date()
    };

    if (useMongo && ReviewModel) {
        try {
            const rev = new ReviewModel(reviewObj);
            await rev.save();
            return res.json({ success: true, review: rev });
        } catch (e) {
            return res.status(500).json({ error: e.message });
        }
    } else {
        const db = readJsonDb();
        db.reviews.push(reviewObj);
        writeJsonDb(db);
        res.json({ success: true, review: reviewObj });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(` FLIXQUEST BACKEND SERVER STARTED SUCCESSFULLY.`);
    console.log(` Server is running on port: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});
