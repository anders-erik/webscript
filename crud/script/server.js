

import express from 'express';
import sqlite from 'node:sqlite';

const PORT = 9011;
const DB_PATH = "/prod/scraep/scraep.db";

const DB = new sqlite.DatabaseSync(DB_PATH);

class ScriptServer {

    express;

    constructor() {
        this.express = express();
        this.express.use(express.json());
        // log
        this.express.use((req, res, next) => {
            console.log(`${req.method} ${req.url}`);
            // log headers
            console.log('Headers:', req.headers);
            next();
        });
        // enable CORS
        this.express.use((req, res, next) => {
            res.header('Access-Control-Allow-Origin', '*');
            res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
            res.header('Access-Control-Allow-Headers', 'Content-Type');
            next();
        });
        this.express.get('/:id', this.get);
        this.express.get('/', this.get_all);
        this.express.post('/', this.post);
        this.express.put('/', this.put);
        this.express.delete('/:id', this.delete);
    }

    get_all(req, res)
    {
        const stmt = DB.prepare(`SELECT * FROM script`);
        // console.log('get_all called');
        res.json(stmt.all());
    }

    get(req, res)
    {
        const id = req.params.id;
        // console.log(`get called with id: ${id}`);
        const stmt = DB.prepare(`SELECT * FROM script WHERE id = ?`);
        res.json(stmt.get(id));
    }

    post(req, res)
    {
        const stmt = DB.prepare(`
            INSERT INTO script (name, content, sudo) VALUES ('ScriptName', '', 0)
        `);
        const info = stmt.run();

        // get the last inserted item
        const last_item_stmt = DB.prepare(`SELECT * FROM script WHERE id = ?`);
        const last_item = last_item_stmt.get(info.lastInsertRowid);

        console.log(`Inserted new script with id: ${info.lastInsertRowid}`);

        res.json(last_item);
    }

    put(req, res)
    {
        const body = req.body;
        if(body === undefined || body.title === undefined || body.completed === undefined)
            return res.status(400).json({ error: 'Request body is missing or incomplete' });
        
        const stmt = DB.prepare(`UPDATE script SET name = ?, content = ?, sudo = ? WHERE id = ?`);
        const info = stmt.run(body.name, body.content, body.sudo, body.id);

        res.status(200).json({ message: 'Script updated successfully' });
    }

    delete(req, res)
    {
        const id = req.params.id;
        const stmt = DB.prepare(`DELETE FROM script WHERE id = ?`);
        const info = stmt.run(id);

        res.status(200).json({ message: 'Script item deleted successfully' });
    }

    start() {
        this.express.listen( PORT , () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }

    stop() {
        // Implement server stop logic if needed
    }
};

const server = new ScriptServer();
server.start();