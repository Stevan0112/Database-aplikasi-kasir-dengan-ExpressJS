import db from "../config/db.js";

// Get all products
export const getProducts = (req, res) => {
    db.query('SELECT * FROM products', (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json(results);
    });
};

// Get product by ID
export const getProductById = (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM products WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        if (results.length === 0) return res.status(404).json({ message: "Produk tidak ditemukan" });

        res.json(results[0]);
    });
};

// Create Product
export const createProduct = (req, res) => {
    const { category_id, name, price } = req.body;

    db.query('INSERT INTO products (category_id, name, price) VALUES (?, ?, ?)', [category_id, name, price], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ id: results.insertId, category_id, name, price });
    });
};

// Update Product
export const updateProduct = (req, res) => {
    const { id } = req.params;
    const { category_id, name, price } = req.body;

    db.query('UPDATE products SET category_id = ?, name = ?, price = ? WHERE id = ?', [category_id, name, price, id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: "Produk berhasil diupdate" });
    });
};

// Delete Product
export const deleteProduct = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM products WHERE id = ?', [id], (error, results) => {
        if (error) return res.status(500).json({ message: error });

        res.json({ message: "Produk berhasil dihapus" });
    });
};