import db from "../config/db.js";

// Get all categories
export const getCategories = (req, res) => {
    db.query('SELECT * FROM categories', (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json(results);
    });
};

// Get category by ID
export const getCategoryById = (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM categories WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        if (results.length === 0) return res.status(404).json({ message: "Kategori tidak ditemukan" });

        res.json(results[0]);
    });
};

// Create Category
export const createCategory = (req, res) => {
    const { name } = req.body;

    db.query('INSERT INTO categories (name) VALUES (?)', [name], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ id: results.insertId, name });
    });
};

// Update Category
export const updateCategory = (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    db.query('UPDATE categories SET name = ? WHERE id = ?', [name, id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: "Kategori berhasil diupdate" });
    });
};

// Delete Category
export const deleteCategory = (req, res) => {
    const { id } = req.params;  

    db.query('DELETE FROM categories WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: "Kategori berhasil dihapus" });
    });
};