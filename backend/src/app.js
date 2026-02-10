const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const userRoutes = require('./routes/userRoutes');

const app = express();

// CORS must be first
app.use(cors());

// Other middlewares
app.use(express.json());
app.use(helmet());

// Routes
app.use('/api/user', userRoutes);


app.get('/', (req, res) => {
    res.send('Firebase Auth Backend is Running 🚀');
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
