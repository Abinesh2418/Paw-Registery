const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// MongoDB Connection URL
const mongoUrl = 'mongodb://localhost:27017';
const dbName = 'petRegistry';
const client = new MongoClient(mongoUrl);

// Middleware
app.use(bodyParser.json({ limit: '10mb' })); // Increased limit for base64 images
app.use(express.static(path.join(__dirname, '../frontend')));

// Connect to MongoDB
async function connectToMongo() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    return client.db(dbName);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

// Initialize database connection
let db;
connectToMongo()
  .then(database => {
    db = database;
    // Start the server after database connection
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  });

// API Routes
app.post('/api/pets', async (req, res) => {
  try {
    const petData = req.body;
    
    // Validate required fields
    if (!petData.species || !petData.breed || !petData.gender) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Insert pet data into MongoDB
    const result = await db.collection('pets').insertOne(petData);
    
    res.status(201).json({
      message: 'Pet registered successfully',
      petId: result.insertedId
    });
  } catch (error) {
    console.error('Error saving pet:', error);
    res.status(500).json({ error: 'Failed to register pet' });
  }
});

// Get all pets
app.get('/api/pets', async (req, res) => {
  try {
    const pets = await db.collection('pets').find({}).toArray();
    res.json(pets);
  } catch (error) {
    console.error('Error retrieving pets:', error);
    res.status(500).json({ error: 'Failed to retrieve pets' });
  }
});

// Get a specific pet
app.get('/api/pets/:id', async (req, res) => {
  try {
    const petId = new ObjectId(req.params.id);
    const pet = await db.collection('pets').findOne({ _id: petId });
    
    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }
    
    res.json(pet);
  } catch (error) {
    console.error('Error retrieving pet:', error);
    res.status(500).json({ error: 'Failed to retrieve pet' });
  }
});

// Delete a pet by ID
app.delete('/api/pets/:id', async (req, res) => {
  try {
      const petId = req.params.id;

      if (!ObjectId.isValid(petId)) {
          return res.status(400).json({ error: 'Invalid Object ID' });
      }

      const result = await db.collection('pets').deleteOne({ _id: new ObjectId(petId) });

      if (result.deletedCount === 0) {
          return res.status(404).json({ error: 'Pet not found' });
      }

      res.json({ message: 'Pet deleted successfully' });
  } catch (error) {
      console.error('Error deleting pet:', error);
      res.status(500).json({ error: 'Failed to delete pet' });
  }
});

app.get('/api/pets/:id', async (req, res) => {
  try {
      const petId = req.params.id;

      if (!ObjectId.isValid(petId)) {
          return res.status(400).json({ error: 'Invalid Object ID' });
      }

      const pet = await db.collection('pets').findOne({ _id: new ObjectId(petId) });

      if (!pet) {
          return res.status(404).json({ error: 'Pet not found' });
      }

      res.json(pet);
  } catch (error) {
      console.error('Error fetching pet:', error);
      res.status(500).json({ error: 'Failed to fetch pet' });
  }
});

app.put('/api/pets/:id', async (req, res) => {
  try {
      const petId = req.params.id;

      if (!ObjectId.isValid(petId)) {
          return res.status(400).json({ error: 'Invalid Object ID' });
      }

      const updatedPet = {
          species: req.body.species,
          breed: req.body.breed,
          gender: req.body.gender,
          location: req.body.location,
          description: req.body.description,
          photo: req.body.photo
      };

      const result = await db.collection('pets').updateOne(
          { _id: new ObjectId(petId) },
          { $set: updatedPet }
      );

      if (result.matchedCount === 0) {
          return res.status(404).json({ error: 'Pet not found' });
      }

      res.json({ message: 'Pet updated successfully' });
  } catch (error) {
      console.error('Error updating pet:', error);
      res.status(500).json({ error: 'Failed to update pet' });
  }
});



// Serve the HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'entry.html'));
});

app.get('/petlist.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'petlist.html'));
});

// Handle 404 (Keep this below all API routes)
app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});