var express = require('express');
var router = express.Router();
let inventoryModel = require('../schemas/inventories')

// GET ALL
router.get('/', async function (req, res) {
    let data = await inventoryModel.find()
        .populate('product')
    res.send(data)
})

// GET BY ID
router.get('/:id', async function (req, res) {
    try {
        let data = await inventoryModel.findById(req.params.id)
            .populate('product')

        if (!data) {
            return res.status(404).send({ message: "NOT FOUND" })
        }

        res.send(data)
    } catch (error) {
        res.status(404).send({ message: error.message })
    }
})

// ADD STOCK
router.post('/add-stock', async function (req, res) {
    let { product, quantity } = req.body;

    let inventory = await inventoryModel.findOne({ product })

    inventory.stock += quantity;

    await inventory.save()

    res.send(inventory)
})

// REMOVE STOCK
router.post('/remove-stock', async function (req, res) {
    let { product, quantity } = req.body;

    let inventory = await inventoryModel.findOne({ product })

    if (inventory.stock < quantity) {
        return res.status(400).send({ message: "Not enough stock" })
    }

    inventory.stock -= quantity;

    await inventory.save()

    res.send(inventory)
})

// RESERVATION
router.post('/reservation', async function (req, res) {
    let { product, quantity } = req.body;

    let inventory = await inventoryModel.findOne({ product })

    if (inventory.stock < quantity) {
        return res.status(400).send({ message: "Not enough stock" })
    }

    inventory.stock -= quantity;
    inventory.reserved += quantity;

    await inventory.save()

    res.send(inventory)
})

// SOLD
router.post('/sold', async function (req, res) {
    let { product, quantity } = req.body;

    let inventory = await inventoryModel.findOne({ product })

    if (inventory.reserved < quantity) {
        return res.status(400).send({ message: "Not enough reserved" })
    }

    inventory.reserved -= quantity;
    inventory.soldCount += quantity;

    await inventory.save()

    res.send(inventory)
})

module.exports = router;