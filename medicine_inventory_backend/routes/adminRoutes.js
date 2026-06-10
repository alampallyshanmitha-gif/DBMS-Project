const express = require('express');
const router = express.Router();
const db = require('../db');
// =====================================
// ADMIN LOGIN API
// =====================================
router.post('/login', (req,res)=>{
    const {
        username,
        password
    } = req.body;
    const sql = `
    SELECT * FROM admins
    WHERE username = ?
    AND password = ?
    `;
    db.query(
        sql,
        [
            username,
            password
        ],
        (err,result)=>{
            if(err){
                console.log(err);
                res.send('Login Error');
            }
            else{
                if(result.length > 0){
                    res.send('Login Successful');
                }
                else{
                  res.send('Invalid Username or Password');
                }
            }
        }
    );
});
module.exports = router;