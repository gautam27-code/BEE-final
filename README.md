### Step 1: Install Required Packages

1. **Navigate to your backend directory**:
   ```bash
   cd c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend
   ```

2. **Install MongoDB and Mongoose**:
   ```bash
   npm install mongoose
   ```

### Step 2: Set Up MongoDB Connection

1. **Create a new file for MongoDB connection**:
   Create a file named `db.js` in your backend directory.

   ```javascript
   // filepath: c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend\db.js
   const mongoose = require('mongoose');

   const connectDB = async () => {
     try {
       await mongoose.connect('mongodb://localhost:27017/yourDatabaseName', {
         useNewUrlParser: true,
         useUnifiedTopology: true,
       });
       console.log('MongoDB connected');
     } catch (error) {
       console.error('MongoDB connection error:', error);
       process.exit(1);
     }
   };

   module.exports = connectDB;
   ```

### Step 3: Update `server.js`

1. **Import and use the MongoDB connection**:
   Modify your `server.js` to include the MongoDB connection.

   ```javascript
   // filepath: c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend\server.js
   const express = require('express');
   const cors = require('cors');
   const bodyParser = require('body-parser');
   const connectDB = require('./db'); // Import the DB connection

   const app = express();
   const PORT = 5000;

   app.use(cors());
   app.use(bodyParser.json());

   // Connect to MongoDB
   connectDB();

   // ... (rest of your code)
   ```

### Step 4: Create Mongoose Models

1. **Create a new folder named `models`**:
   Inside your backend directory, create a folder called `models`.

2. **Create User model**:
   Create a file named `User.js` in the `models` folder.

   ```javascript
   // filepath: c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend\models\User.js
   const mongoose = require('mongoose');

   const userSchema = new mongoose.Schema({
     email: { type: String, required: true, unique: true },
     password: { type: String, required: true },
     role: { type: String, enum: ['user', 'admin'], default: 'user' },
   });

   module.exports = mongoose.model('User', userSchema);
   ```

3. **Create Post model**:
   Create a file named `Post.js` in the `models` folder.

   ```javascript
   // filepath: c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend\models\Post.js
   const mongoose = require('mongoose');

   const postSchema = new mongoose.Schema({
     title: { type: String, required: true },
     description: { type: String, required: true },
     userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
   });

   module.exports = mongoose.model('Post', postSchema);
   ```

### Step 5: Update API Routes

1. **Modify your API routes in `server.js`**:
   Replace the file system operations with MongoDB operations using Mongoose.

   ```javascript
   // filepath: c:\Users\ASUS\OneDrive\Desktop\BEEmongo\Backend-Ev-2D\Backend-Ev-2\backend\server.js
   const User = require('./models/User');
   const Post = require('./models/Post');

   // Auth - Login (User/Admin)
   app.post('/api/login', async (req, res) => {
     const { email, password } = req.body;
     const user = await User.findOne({ email, password });
     if (user) {
       res.json({ userId: user._id, role: user.role });
     } else {
       res.status(401).json({ message: 'Invalid credentials' });
     }
   });

   // Register a new user
   app.post('/api/register', async (req, res) => {
     const { email, password, role } = req.body;
     const userExists = await User.findOne({ email });
     if (userExists) {
       return res.status(400).json({ message: 'User already exists' });
     }

     const newUser = new User({ email, password, role });
     await newUser.save();
     res.status(201).json({ success: true, message: 'User registered successfully' });
   });

   // User - Get user's posts
   app.get('/api/posts/user/:userId', async (req, res) => {
     const userPosts = await Post.find({ userId: req.params.userId });
     res.json(userPosts);
   });

   // User - Create post
   app.post('/api/posts', async (req, res) => {
     const { title, description, userId } = req.body;
     const newPost = new Post({ title, description, userId });
     await newPost.save();
     res.status(201).json(newPost);
   });

   // User - Edit post
   app.put('/api/posts/:id', async (req, res) => {
     const { title, description } = req.body;
     const updatedPost = await Post.findByIdAndUpdate(req.params.id, { title, description }, { new: true });
     res.json(updatedPost);
   });

   // Admin - Get all posts
   app.get('/api/admin/posts', async (req, res) => {
     const posts = await Post.find();
     res.json(posts);
   });

   // Admin - Delete post
   app.delete('/api/posts/:id', async (req, res) => {
     await Post.findByIdAndDelete(req.params.id);
     res.status(204).send();
   });

   // Admin - Get all registered users
   app.get('/api/admin/users', async (req, res) => {
     const users = await User.find();
     res.json(users);
   });
   ```

### Step 6: Update Your Frontend

1. **No changes are needed in the frontend** as it communicates with the API endpoints, which remain the same. However, ensure that the backend is running and accessible.

### Step 7: Run Your Application

1. **Start your MongoDB server** (if not already running):
   ```bash
   mongod
   ```

2. **Run your Node.js backend**:
   ```bash
   npm start
   ```

### Conclusion

You have successfully converted your Node.js project from using the file system for data storage to using MongoDB with Mongoose. Make sure to test all API endpoints to ensure they work as expected with the new database setup.