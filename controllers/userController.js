import db from "../config/db.js";

// Get all users
export const getUsers = (req, res) => {
    db.query('SELECT * FROM users', (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json(results);
    });
};

// Get user by ID
export const getUserById = (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM users WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        if (results.length === 0) return res.status(404).json({ message: 'User tidak ditemukan' });

        res.json(results[0]);
    });
};

// Create User
export const createUser = (req, res) => {
    const { nama, email } = req.body;

    db.query('INSERT INTO users (nama, email) VALUES (?, ?)', [nama, email], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ id: results.insertId, nama, email });
    });
};

// Update User
export const updateUser = (req, res) => {
    const { id } = req.params;
    const { nama, email } = req.body;

    db.query('UPDATE users SET nama = ?, email = ? WHERE id = ?', [nama, email, id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: 'User berhasil diupdate' });
    });
};

// Delete User
export const deleteUser = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM users WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: 'User berhasil dihapus' });
    });
};