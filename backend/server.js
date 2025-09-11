require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Case = require('./models/Case');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hexapodDB';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error conectando a MongoDB:', err));

// Rutas de autenticación
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    res.json({ message: 'Login exitoso', userId: user._id });
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// Rutas para casos
app.post('/api/cases', async (req, res) => {
  try {
    const newCase = new Case(req.body);
    await newCase.save();
    res.status(201).json(newCase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/cases', async (req, res) => {
  try {
    const cases = await Case.find();
    res.json(cases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/cases/:caseId', async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseId: req.params.caseId });
    if (!caseData) {
      return res.status(404).json({ error: 'Caso no encontrado' });
    }
    res.json(caseData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/cases/:caseId', async (req, res) => {
  try {
    const result = await Case.deleteOne({ caseId: req.params.caseId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Caso no encontrado' });
    }
    res.json({ message: 'Caso eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para crear usuario inicial
app.post('/api/init', async (req, res) => {
  try {
    // Verificar si ya existe el usuario admin
    const existingUser = await User.findOne({ username: 'admin' });
    if (existingUser) {
      return res.status(400).json({ error: 'El usuario admin ya existe' });
    }
    
    // Crear usuario admin
    const hashedPassword = await bcrypt.hash('1234', 10);
    const adminUser = new User({
      username: 'admin',
      password: hashedPassword
    });
    
    await adminUser.save();
    res.json({ message: 'Usuario admin creado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta de verificación de salud
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});