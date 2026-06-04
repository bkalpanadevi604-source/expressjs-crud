const experss = require('express');
const router = experss.Router();
const pool = require('../config/db');


router.get('/', async (req, res) => {
    try {
        const [rows, fields] = await pool.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while fetching users');
    }
});
router.post('/', async (req, res) => {
    try {
        const { name, email } = req.body;
        const [existingUser] = await pool.query('SELECT 1 FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).send('User with this email already exists');
        }
        const [rows, fields] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
        res.status(201).json({ id: rows.insertId, name, email });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while creating user');
    }
});
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const [existingUser] = await pool.query('SELECT 1 FROM users WHERE id = ?', [id]);
        if (existingUser.length === 0) {
            return res.status(404).send('User not found');
        }
        await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
        res.send('User updated successfully');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while updating user');
    }
});
router.delete('/:id', async (req, res) => {
    try {   
        const { id } = req.params;
        const [existingUser] = await pool.query('SELECT 1 FROM users WHERE id = ?', [id]);
        if (existingUser.length === 0) {
            return res.status(404).send('User not found');
        }
        await pool.query('DELETE FROM users WHERE id = ?', [id]);
        res.send('User deleted successfully');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error occurred while deleting user');
    }
});
module.exports = router;