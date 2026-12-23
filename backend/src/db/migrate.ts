import pool from './pool.js';
import {readdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';

async function runMigrations() {

    try {
    //create the table for schema if it doesn't exist
    await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations(
        filename TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );`);
    console.log("Migration tracking table ready");

    //locate and filter migration files to get sql files
    const migrationFiles = join(process.cwd(), 'migrations');
    const files = await readdir(migrationFiles);
    const sqlFiles = files.filter((f) => f.endsWith('.sql')).sort();
    for (const file of sqlFiles) {
        console.log(file);
    }

    //check which migrations have already been applied
    const appliedMigrations = await pool.query<{filename : string}>('SELECT filename FROM schema_migrations;');
    const appliedFilenames = new Set(appliedMigrations.rows.map((r) => r.filename));
    const pendingMigrations = sqlFiles.filter((f) => !appliedFilenames.has(f));

    console.log("Pending migrations:", pendingMigrations); 
    for(const file of pendingMigrations) {
        const filePath = join(migrationFiles, file);
        const sql = await readFile(filePath, 'utf-8');
        const client = await pool.connect();
        try {
            await client.query('BEGIN');
            await client.query(sql);
            await client.query('INSERT INTO schema_migrations(filename) VALUES($1)', [file]);
            await client.query('COMMIT');
            console.log(`Applied migration: ${file}`);
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    } catch (error) {
    console.error('Database creation failed:', error);
    process.exitCode = 1;
    }
    finally {
    await pool.end();
    }
}
 
runMigrations();