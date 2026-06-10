const express = require('express');
const router = express.Router();
const db = require('../db');
// =====================================
// GET ALL CUSTOMERS
// =====================================
router.get('/customers', (req,res)=>{
    const sql = 'SELECT * FROM customers';
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Customers');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// ADD CUSTOMER
// =====================================
router.post('/addCustomer', (req,res)=>{
    const {

        customer_name,
        phone,
        email,
        city
    } = req.body;
    const sql = `
    INSERT INTO customers
    (customer_name, phone, email, city)
    VALUES (?, ?, ?, ?)
    `;
    db.query(
        sql,
        [
            customer_name,
            phone,
            email,
            city
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Error Adding Customer');
            }
            else{
                res.send('Customer Added Successfully');
            }
        }
    );
});
// =====================================
// TOTAL CUSTOMERS
// =====================================

router.get('/totalCustomers', (req,res)=>{

    const sql = `

    SELECT COUNT(*) AS total_customers

    FROM customers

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
// SEARCH CUSTOMER
// =====================================

router.get('/searchCustomer/:name', (req,res)=>{

    const name = req.params.name;

    const sql = `

    SELECT *

    FROM customers

    WHERE customer_name LIKE ?

    `;

    db.query(sql, [`%${name}%`], (err,result)=>{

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
// CUSTOMERS BY CITY
// =====================================

router.get('/customersByCity', (req,res)=>{

    const sql = `

    SELECT
    city,
    COUNT(*) AS total_customers

    FROM customers

    GROUP BY city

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