const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const TEST = mongoose.model("TEST") 

router.post('/testsend', (req, res) => {

    const{
        name,
        age
    } = req.body;

    if(!name || typeof name !== 'string' || name.trim() === ''){
        return res.status(400).json({error:"Name is required"});
    }
    if(age === undefined || typeof age !== 'number'){
        return res.status(400).json({error:"Age must be a number"});
    }

    const item = new TEST({
        name,
        age
    })

    item.save()
    .then(() => res.status(201).json(item))
    .catch((err) => res.status(400).json({ error: err.message }));
})

router.get("/testget", (req, res) => {
    TEST.find()
    .then((data) => {
        res.json(data);
    })
    .catch((err) => res.status(400).json({ error: err.message }));
})


module.exports = router;