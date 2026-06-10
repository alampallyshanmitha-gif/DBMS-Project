const express = require('express');
const router = express.Router();
const db = require('../db');
// =====================================
// GET ALL SALES
// =====================================
router.get('/sales', (req,res)=>{
    const sql = 'SELECT * FROM sales';
    db.query(sql, (err,result)=>{
        if(err){
            console.log(err);
            res.send('Error Fetching Sales');
        }
        else{
            res.send(result);
        }
    });
});
// =====================================
// ADD SALE
// =====================================

router.post('/addSale', (req,res)=>{

    const {

        medicine_id,
        quantity_sold,
        total_amount,
        sale_date,
        customer_name

    } = req.body;


    // CHECK STOCK

    const checkSql = `

    SELECT stock_quantity

    FROM medicines

    WHERE medicine_id = ?

    `;


    db.query(checkSql,[medicine_id],(err,result)=>{

        if(err){

            console.log(err);

            res.send('Error Checking Stock');

        }

        else{

            const currentStock =
            result[0].stock_quantity;


            // OUT OF STOCK

            if(currentStock === 0){

                res.send('Medicine Out Of Stock');

            }


            // INSUFFICIENT STOCK

            else if(quantity_sold > currentStock){

                res.send('Insufficient Stock');

            }


            // ALLOW SALE

            else{

                const insertSql = `

                INSERT INTO sales

                (

                    medicine_id,
                    quantity_sold,
                    total_amount,
                    sale_date,
                    customer_name

                )

                VALUES (?, ?, ?, ?, ?)

                `;


                db.query(

                    insertSql,

                    [

                        medicine_id,
                        quantity_sold,
                        total_amount,
                        sale_date,
                        customer_name

                    ],

                    (err,result)=>{

                        if(err){

                            console.log(err);

                            res.send('Error Adding Sale');

                        }

                        else{

                            res.send('Sale Added Successfully');

                        }

                    }

                );

            }

        }

    });

});
// =====================================
// TOTAL SALES
// =====================================

router.get('/totalSales', (req,res)=>{

    const sql = `

    SELECT SUM(total_amount) AS total_sales

    FROM sales

    `;

    db.query(sql, (err,result)=>{

        if(err){

            console.log(err);

            res.send('Error Fetching Total Sales');

        }

        else{

            res.send(result);

        }

    });
});
// =====================================
// TOP SELLING MEDICINES
// =====================================
router.get('/topSellingMedicines', (req,res)=>{
    const sql = `
    SELECT
    medicine_id,
    SUM(quantity_sold) AS total_sold
    FROM sales
    GROUP BY medicine_id
    ORDER BY total_sold DESC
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
// RECENT SALES
// =====================================
router.get('/recentSales', (req,res)=>{
    const sql = `
    SELECT *
    FROM sales
    ORDER BY sale_date DESC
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
// =====================================
// DAILY SALES REPORT
// =====================================
router.get('/dailySales', (req,res)=>{
    const sql = `
    SELECT
    sale_date,
    SUM(total_amount) AS total_sales
    FROM sales
    GROUP BY sale_date
    ORDER BY sale_date DESC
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
// MONTHLY SALES REPORT
// =====================================
router.get('/monthlySales', (req,res)=>{
    const sql = `
    SELECT
    MONTH(sale_date) AS month,
    YEAR(sale_date) AS year,
    SUM(total_amount) AS total_sales
    FROM sales
    GROUP BY YEAR(sale_date),
    MONTH(sale_date)
    ORDER BY year DESC, month DESC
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
// MONTHLY SALES REPORT
// =====================================
router.get('/monthlySales', (req,res)=>{
    const sql = `
    SELECT
    MONTH(sale_date) AS month,
    YEAR(sale_date) AS year,
    SUM(total_amount) AS total_sales
    FROM sales
    GROUP BY YEAR(sale_date),
    MONTH(sale_date)
    ORDER BY year DESC, month DESC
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
// YEARLY SALES REPORT
// =====================================
router.get('/yearlySales', (req,res)=>{
    const sql = `
    SELECT
    YEAR(sale_date) AS year,
    SUM(total_amount) AS total_sales
    FROM sales
    GROUP BY YEAR(sale_date)
    ORDER BY year DESC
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
// TOP CUSTOMERS
// =====================================
router.get('/topCustomers', (req,res)=>{
    const sql = `
    SELECT
    customer_name,
    SUM(total_amount) AS total_spent
    FROM sales
    GROUP BY customer_name
    ORDER BY total_spent DESC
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
// FREQUENT CUSTOMERS
// =====================================
router.get('/frequentCustomers', (req,res)=>{
    const sql = `
    SELECT
    customer_name,
    COUNT(*) AS total_visits
    FROM sales
    GROUP BY customer_name
    ORDER BY total_visits DESC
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
// CUSTOMER PURCHASE HISTORY
// =====================================
router.get('/customerHistory/:name', (req,res)=>{
    const name = req.params.name;
    const sql = `
    SELECT *
    FROM sales
    WHERE customer_name = ?
    `;
    db.query(sql, [name], (err,result)=>{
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
// VIP CUSTOMERS
// =====================================
router.get('/vipCustomers', (req,res)=>{
    const sql = `
    SELECT
    customer_name,
    SUM(total_amount) AS total_spent
    FROM sales
    GROUP BY customer_name
    HAVING total_spent > 500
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