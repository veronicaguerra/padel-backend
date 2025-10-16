/**
 * PADD BACKEND - REST API SERVER
 *
 * This is the main entry point for the backend API server.
 * It provides CRUD operations for managing user data (usuarios) using Supabase as the database.
 *
 * Tech Stack:
 * - Express.js: Web framework for handling HTTP requests
 * - Supabase: Backend-as-a-service providing PostgreSQL database
 * - CORS: Enables cross-origin requests from frontend applications
 */

// Import required dependencies
import express from "express";
import cors from "cors";
// NOTE: Prisma ORM is commented out - project currently uses Supabase instead
// import { PrismaClient } from "@prisma/client";
// import { createClient } from '@supabase/supabase-js'
import supabase from './config/supabase.js';

// Initialize Express application
const app = express();

// NOTE: Prisma client initialization is commented out - using Supabase
// const prisma = new PrismaClient();

/**
 * MIDDLEWARE CONFIGURATION
 * Middleware functions are executed in the order they are defined
 */

// Parse incoming JSON request bodies
// This allows us to access req.body in our route handlers
app.use(express.json());

// Enable CORS (Cross-Origin Resource Sharing)
// This allows the API to accept requests from different domains (e.g., frontend apps)
// WARNING: Currently allows ALL origins - should be restricted in production
app.use(cors());



// NOTE: Hardcoded Supabase configuration is commented out
// Now using environment variables through the config file (more secure)
//const supabaseUrl = 'https://sibyhftbbviqweghzjwy.supabase.co'
//const supabaseKey = process.env.SUPABASE_KEY
//const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * ========================================
 * API ROUTES - USUARIOS (USERS) CRUD
 * ========================================
 * These endpoints handle all operations related to user management
 */

/**
 * GET /api/usuarios
 * Retrieve all users from the database
 *
 * Response Success (200):
 * [
 *   { id: 1, nombre: "John", email: "john@example.com", edad: 25 },
 *   { id: 2, nombre: "Jane", email: "jane@example.com", edad: 30 }
 * ]
 *
 * Response Error (500):
 * { error: "Error message from Supabase" }
 */
app.get('/api/usuarios', async (req, res) => {
  try {
    // Query Supabase to get all records from the 'usuarios' table
    // The select('*') means retrieve all columns
    const { data, error } = await supabase
      .from('usuarios')
      .select('*');

    // If Supabase returns an error object, throw it to be caught below
    if (error) throw error;

    // Send the retrieved data as JSON response with status 200 (default)
    res.json(data);
  } catch (error) {
    // If any error occurs, send a 500 Internal Server Error with error details
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/usuarios/:id
 * Retrieve a specific user by their ID
 *
 * URL Parameters:
 * - id: User's unique identifier
 *
 * Example: GET /api/usuarios/5
 *
 * Response Success (200):
 * { id: 5, nombre: "John", email: "john@example.com", edad: 25 }
 *
 * Response Not Found (404):
 * { error: "Usuario no encontrado" }
 *
 * Response Error (500):
 * { error: "Error message from Supabase" }
 */
app.get('/api/usuarios/:id', async (req, res) => {
  try {
    // Extract the 'id' parameter from the URL
    // Example: /api/usuarios/5 -> id = "5"
    const { id } = req.params;

    // Query Supabase for a single user matching the provided ID
    // .eq('id', id) - filters records where the 'id' column equals the provided id
    // .single() - expects exactly one result and returns it directly (not in an array)
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('id', id)
      .single();

    // Check if Supabase returned an error
    if (error) throw error;

    // Additional check: if no data was found (null), return 404 Not Found
    if (!data) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Send the user data as JSON response
    res.json(data);
  } catch (error) {
    // Handle any errors with a 500 Internal Server Error
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/usuarios
 * Create a new user in the database
 *
 * Request Body (JSON):
 * {
 *   "nombre": "John Doe",
 *   "email": "john@example.com",
 *   "edad": 25
 * }
 *
 * Response Success (201 Created):
 * { id: 10, nombre: "John Doe", email: "john@example.com", edad: 25 }
 *
 * Response Error (500):
 * { error: "Error message from Supabase" }
 *
 * NOTE: Currently lacks input validation - should validate required fields and data types
 */
app.post('/api/usuarios', async (req, res) => {
  try {
    // Extract user data from the request body
    // The express.json() middleware parses the JSON and makes it available in req.body
    const { nombre, email, edad } = req.body;

    // Insert the new user into the 'usuarios' table
    // insert([...]) - takes an array of objects to insert (can insert multiple at once)
    // .select() - returns the newly created record(s) with all fields including auto-generated id
    const { data, error } = await supabase
      .from('usuarios')
      .insert([{ nombre, email, edad }])
      .select();

    // Check for errors during insertion
    if (error) throw error;

    // Return status 201 (Created) with the newly created user data
    // data[0] - select() returns an array, we get the first (and only) element
    res.status(201).json(data[0]);
  } catch (error) {
    // Handle errors with 500 Internal Server Error
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /api/usuarios/:id
 * Update an existing user's information
 *
 * URL Parameters:
 * - id: User's unique identifier to update
 *
 * Request Body (JSON):
 * {
 *   "nombre": "John Updated",
 *   "email": "johnupdated@example.com",
 *   "edad": 26
 * }
 *
 * Example: PUT /api/usuarios/5
 *
 * Response Success (200):
 * { id: 5, nombre: "John Updated", email: "johnupdated@example.com", edad: 26 }
 *
 * Response Not Found (404):
 * { error: "Usuario no encontrado" }
 *
 * Response Error (500):
 * { error: "Error message from Supabase" }
 *
 * NOTE: Updates ALL fields - partial updates not currently supported
 */
app.put('/api/usuarios/:id', async (req, res) => {
  try {
    // Get the user ID from the URL parameter
    const { id } = req.params;

    // Extract the updated user data from request body
    const { nombre, email, edad } = req.body;

    // Update the user record in Supabase
    // .update({ ... }) - specifies the fields to update
    // .eq('id', id) - filters to only update the record with matching id
    // .select() - returns the updated record(s)
    const { data, error } = await supabase
      .from('usuarios')
      .update({ nombre, email, edad })
      .eq('id', id)
      .select();

    // Check for database errors
    if (error) throw error;

    // If no records were updated, the user ID doesn't exist
    if (data.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Return the updated user data
    res.json(data[0]);
  } catch (error) {
    // Handle any errors with 500 status
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/usuarios/:id
 * Delete a user from the database
 *
 * URL Parameters:
 * - id: User's unique identifier to delete
 *
 * Example: DELETE /api/usuarios/5
 *
 * Response Success (200):
 * { message: "Usuario eliminado correctamente" }
 *
 * Response Error (500):
 * { error: "Error message from Supabase" }
 *
 * NOTE: Does not verify if the user existed before deletion
 * Returns success even if the ID was not found
 */
app.delete('/api/usuarios/:id', async (req, res) => {
  try {
    // Extract the user ID from URL parameters
    const { id } = req.params;

    // Delete the user from the database
    // .delete() - performs a DELETE operation
    // .eq('id', id) - filters to only delete records where id matches
    // Note: We don't use .select() here as we only care about success/failure
    const { error } = await supabase
      .from('usuarios')
      .delete()
      .eq('id', id);

    // Check if deletion encountered an error
    if (error) throw error;

    // Return success message
    // NOTE: This returns success even if no user with that ID existed
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    // Handle any errors with 500 status
    res.status(500).json({ error: error.message });
  }
});

/**
 * ========================================
 * SERVER INITIALIZATION
 * ========================================
 */

// Define the port for the server to listen on
// Uses environment variable PORT if available, otherwise defaults to 3001
// This allows for flexible deployment (e.g., Heroku, AWS, etc.)
const PORT = process.env.PORT || 3001;

// Start the Express server and listen for incoming requests
app.listen(PORT, () => {
  // Log confirmation message when server starts successfully
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

