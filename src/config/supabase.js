/**
 * SUPABASE CONFIGURATION
 *
 * This module initializes and exports the Supabase client for database operations.
 * Supabase is a Backend-as-a-Service that provides:
 * - PostgreSQL database
 * - Authentication
 * - Real-time subscriptions
 * - Storage
 * - Auto-generated REST APIs
 *
 * Environment Variables Required:
 * - SUPABASE_URL: Your Supabase project URL (found in project settings)
 * - SUPABASE_ANON_KEY: Anonymous/public API key (safe to use in frontend/backend)
 *
 * Setup:
 * 1. Create a .env file in the project root
 * 2. Add your Supabase credentials:
 *    SUPABASE_URL=https://your-project.supabase.co
 *    SUPABASE_ANON_KEY=your-anon-key-here
 */

// Import dotenv to load environment variables from .env file
import dotenv from 'dotenv';

// Load environment variables from .env file into process.env
// Must be called before accessing process.env variables
dotenv.config();

// Import the Supabase client creation function
import { createClient } from '@supabase/supabase-js';

// Get Supabase configuration from environment variables
// These should be defined in your .env file
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

// Create and configure the Supabase client
// This client will be used throughout the app to interact with the database
// NOTE: Currently no validation - if env variables are undefined, this will silently fail
const supabase = createClient(supabaseUrl, supabaseKey);

// Export the configured client as the default export
// Usage in other files: import supabase from './config/supabase.js'
export default supabase;