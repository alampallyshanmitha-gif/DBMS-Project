const express = require('express');
const router = express.Router();
const db = require('../db');
// =====================================
// GET ALL SUPPLIERS
// =====================================
router.get('/suppliers', (req,res)=>{
    const sql = 'SELECT * FROM suppliers';
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Suppliers');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// ADD SUPPLIER
// =====================================
router.post('/addSupplier', (req,res)=>{
    const {
        supplier_name,
        phone,
        email,
        address
    } = req.body;
    const sql = `
    INSERT INTO suppliers
    (supplier_name, phone, email, address)
    VALUES (?, ?, ?, ?)
    `;
    db.query(
        sql,
        [
            supplier_name,
            phone,
            email,
            address
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Error Adding Supplier');
            }
            else{
                res.send('Supplier Added Successfully');
            }
        }
    );
});
// =====================================
// TOTAL SUPPLIERS
// =====================================

router.get('/totalSuppliers', (req,res)=>{

    const sql = `

    SELECT COUNT(*) AS total_suppliers

    FROM suppliers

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
module.exports = router;