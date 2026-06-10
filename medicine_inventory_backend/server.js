const express = require('express');
const cors = require('cors');
const db = require('./db');
const medicineRoutes = require('./routes/medicineRoutes');
const salesRoutes=require('./routes/salesRoutes');
const supplierRoutes=require('./routes/supplierRoutes');
const customerRoutes=require('./routes/customerRoutes');
const purchaseRoutes=require('./routes/purchaseRoutes');
const adminRoutes=require('./routes/adminRoutes');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/', medicineRoutes);
app.use('/',salesRoutes);
app.use('/',supplierRoutes);
app.use('/',customerRoutes);
app.use('/',purchaseRoutes);
app.use('/',adminRoutes);
app.get('/', (req,res)=>{
    res.send('Medicine Inventory Backend Running');
});
app.listen(5000, ()=>{
    console.log('Server Running on Port 5000');
});