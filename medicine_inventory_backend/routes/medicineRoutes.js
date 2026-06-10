const express = require('express');
const router = express.Router();
const db = require('../db');
// =====================================
// GET ALL MEDICINES
// =====================================
router.get('/medicines', (req,res)=>{
    const sql = 'SELECT * FROM medicines';
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Medicines');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// ADD MEDICINE API
// =====================================
router.post('/addMedicine', (req,res)=>{
    const {
        medicine_name,
        company,
        category,
        stock_quantity,
        price,
        expiry_date,
        supplier_id
    } = req.body;
    const sql = `
    INSERT INTO medicines
    (medicine_name, company, category,
    stock_quantity, price, expiry_date, supplier_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [

            medicine_name,
            company,
            category,
            stock_quantity,
            price,
            expiry_date,
            supplier_id
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Error Adding Medicine');
            }
            else{
                res.send('Medicine Added Successfully');
            }
        }
    );
});
// =====================================
// DELETE MEDICINE
// =====================================
router.delete('/deleteMedicine/:id', (req,res)=>{
    const id = req.params.id;
    const sql = 'DELETE FROM medicines WHERE medicine_id = ?';
    db.query(sql, [id], (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Deleting Medicine');
        }
        else{
            res.send('Medicine Deleted Successfully');
        }
    });
});
// =====================================
// UPDATE MEDICINE STOCK
// =====================================
router.put('/updateMedicine/:id', (req,res)=>{
    const id = req.params.id;
    const {
        stock_quantity,
        price
    } = req.body;
    const sql = `
    UPDATE medicines
    SET stock_quantity = ?,
        price = ?
    WHERE medicine_id = ?
    `;
    db.query(
        sql,
        [
            stock_quantity,
            price,
            id
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Error Updating Medicine');
            }
            else{
                res.send('Medicine Updated Successfully');
            }
        }
    );
});
// =====================================
// LOW STOCK MEDICINES
// =====================================
router.get('/lowStock', (req,res)=>{
    const sql = `
    SELECT *
    FROM medicines
    WHERE stock_quantity < 100
    `;
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Low Stock Medicines');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// HIGH STOCK MEDICINES
// =====================================
router.get('/highStock', (req,res)=>{
    const sql = `
    SELECT *
    FROM medicines
    WHERE stock_quantity > 100
    `;
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching High Stock Medicines');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// EXPIRING MEDICINES
// =====================================
router.get('/expiryMedicines', (req,res)=>{
    const sql = `
    SELECT *
    FROM medicines
    WHERE expiry_date <= CURDATE() + INTERVAL 30 DAY
    `;
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Expiry Medicines');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// GET SINGLE MEDICINE
// =====================================
router.get('/medicine/:id', (req,res)=>{
    const id = req.params.id;
    const sql = `
    SELECT *
    FROM medicines
    WHERE medicine_id = ?
    `;
    db.query(sql, [id], (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Medicine');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// SEARCH MEDICINE
// =====================================
router.get('/searchMedicine/:name', (req,res)=>{
    const name = req.params.name;
    const sql = `
    SELECT *
    FROM medicines
    WHERE medicine_name LIKE ?
    `;
    db.query(sql, [`%${name}%`], (err,result)=>{
        if(err){
            console.log(err);
            res.send('Search Error');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// TOTAL MEDICINES
// =====================================
router.get('/totalMedicines', (req,res)=>{
    const sql = `
    SELECT COUNT(*) AS total_medicines
    FROM medicines
    `;
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Total Medicines');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// SORT MEDICINES BY PRICE
// =====================================
router.get('/sortPrice', (req,res)=>{
    const sql = `
    SELECT *
    FROM medicines
    ORDER BY price DESC
    `;
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// MEDICINES BY CATEGORY
// =====================================
router.get('/category/:category', (req,res)=>{
    const category = req.params.category;
    const sql = `
    SELECT *
    FROM medicines
    WHERE category = ?
    `;
    db.query(sql, [category], (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// LOW STOCK ALERT
// =====================================
router.get('/lowStockAlert', (req,res)=>{
    const sql = `
    SELECT *
    FROM medicines
    WHERE stock_quantity < 20
    `;
    db.query(sql,(err,result)=>{
        if(err){
            console.log(err);
            res.send('Error');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// OUT OF STOCK MEDICINES
// =====================================

router.get('/outOfStock', (req,res)=>{

    const sql = `

    SELECT *

    FROM medicines

    WHERE stock_quantity = 0

    `;

    db.query(sql,(err,result)=>{

        if(err){

            console.log(err);

            res.send('Error');

        }

        else{

            res.send(result);

        }

    });

});
module.exports = router;