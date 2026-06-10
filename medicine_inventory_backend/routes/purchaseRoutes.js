const express = require('express');
const router = express.Router();
const db = require('../db');
// ====================================
// GET ALL PURCHASE ORDERS
// =====================================
router.get('/purchaseOrders', (req,res)=>{
    const sql = 'SELECT * FROM purchase_orders';
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Purchase Orders');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// ADD PURCHASE ORDER
// =====================================
router.post('/addPurchaseOrder', (req,res)=>{
    const {
        supplier_id,
        medicine_id,
        quantity_ordered,
        order_date,
        total_cost
    } = req.body;
    const sql = `
    INSERT INTO purchase_orders
    (supplier_id, medicine_id,
    quantity_ordered, order_date, total_cost)
    VALUES (?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [
            supplier_id,
            medicine_id,
            quantity_ordered,
            order_date,
            total_cost
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Error Adding Purchase Order');
            }
            else{
                res.send('Purchase Order Added Successfully');
            }
        }
    );
});
// =====================================
// RECENT PURCHASE ORDERS
// =====================================

router.get('/recentPurchases', (req,res)=>{

    const sql = `

    SELECT *

    FROM purchase_orders

    ORDER BY order_date DESC

    LIMIT 5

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