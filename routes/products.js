const express = require('express');
const router = express.Router();
const productModel = require('../schemas/products');

// 1. Thêm sản phẩm (CREATE)
router.post('/add', async (req, res) => {
    try {
        const newProduct = new productModel(req.body);
        const data = await newProduct.save();
        res.status(201).json(data); // Trả về object vừa tạo thành công
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 2. Lấy tất cả sản phẩm (READ ALL)
router.get('/', async (req, res) => {
    try {
        const data = await productModel.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Cập nhật (UPDATE)
router.put('/update/:id', async (req, res) => {
    try {
        const data = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(data);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 4. Xóa (DELETE)
router.delete('/delete/:id', async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.params.id);
        res.json({ message: "Đã xóa thành công!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
