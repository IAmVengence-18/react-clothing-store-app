const express = require('express');
const cors = require('cors');
const supabase = require('./supabase');
const app=express();
app.use(cors());
app.use(express.json());

app.get('/products', async(req, res)=>{
    const { data, error } = await supabase.from('products').select('*');

    if (error) {
        return res.status(500).json(error);
    }
    res.json(data);
});


app.get('/products/:productID', async (req, res)=>{
    const { data, error } = await supabase.from('products').select('*').eq('id', Number(req.params.productID));

    if (error) {
        return res.status(500).json(error);
    }

    if (data.length === 0) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(data[0]);
});


app.post('/products', async (req, res)=>{
    const { name, price } = req.body;
    if ( typeof name !== "string" || typeof price !== "number") {
        return res.status(400).json({ error: 'ID, name, and price are required' });
    }
    const newData = {
        name,
        price
    };
    const { data, error } = await supabase.from('products').insert([newData]).select();
    if (error) {
        return res.status(500).json(error);
    }
    res.status(201).json(data[0]);
});

app.delete('/products/:productID', async (req, res)=>{
    const productID = Number(req.params.productID);
    const { data, error } = await supabase.from('products').delete().eq('id', productID).select();
    if (error) {
        return res.status(500).json(error);
    }
    if (data.length === 0) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.status(204).send();
});


app.put('/products/:productID', async(req, res)=>{
    const productID = Number(req.params.productID);     
    const { data, error } = await supabase.from('products').update(req.body).eq('id', productID).select();
    if (error) {
        return res.status(500).json(error);
    }
    if (data.length === 0) {
        return res.status(404).json({ error: 'Product not found' });
    }
    const { name, price } = req.body;
    res.json(data[0]);
});
      

app.listen(5000, ()=>{
    console.log('Server running');
})