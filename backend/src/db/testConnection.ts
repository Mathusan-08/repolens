import pool from './pool.js';

async function testConnection() {

    try {
    const result = await pool.query('SELECT NOW() AS server_time');
    console.log('Database connection successful:', result.rows[0]);
    } catch (error) {
    console.error('Database connection failed:', error);
    }
    finally {
    await pool.end();
    }
}
 
testConnection();