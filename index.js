const express = require('express')
require('dotenv').config()
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000
app.use(cors());
app.use(express.json());
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.db_user}:${process.env.db_pass}@cluster0.drvlk6y.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        await client.connect();
        const myCartItemColl = client.db("DataBaseForCartItem").collection("Cart Item");

        app.post("/cartItems", async (req, res) => {
            const result = await myCartItemColl.insertOne(req.body)
            console.log(
                `A document was inserted with the _id: ${result.insertedId}`,
            );
            res.send(result);
        })

        app.get("/cartItems", async (req, res) => {
            const result = await myCartItemColl.find().toArray();
            res.send(result);
        })
        app.get("/cartItems/id/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await myCartItemColl.findOne(query);
            res.send(result);
        })
        app.get("/cartItems/email/:email", async (req, res) => {
            const email = req.params.email;
            const query = { email: email }
            const result = await myCartItemColl.find(query).toArray();
            res.send(result);
        })
        app.delete("/cartItems/id/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await myCartItemColl.deleteOne(query);
            res.send(result)
        })
        app.put("/cartItems/id/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const options = { upsert: true };
            const updateDoc = {
                $set: {
                    itemName: req.body.itemName,
                    subName: req.body.subName,
                    image: req.body.image,
                    description: req.body.description,
                    price: req.body.price,
                    rating: req.body.rating,
                    processingTime: req.body.processingTime,
                    customization: req.body.customization,
                    stockStatus: req.body.stockStatus,
                    email: req.body.email,
                    userName: req.body.userName,
                },
            };
            const result = await myCartItemColl.updateOne(query, updateDoc, options);
            res.send(result);
        })
        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Hello Assignment 10')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
