const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const port = process.env.PORT || 3000;
dotenv.config();
const app = express();


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.de7ur8z.mongodb.net/?appName=Cluster0`;


// middleware
app.use(cors());
app.use(express.json());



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

        const smart_db = client.db('smart0_DB');
        const productsCollection = smart_db.collection("products");


        app.get("/products", async (req, res) => {
            const cursor = productsCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        });
        app.get("/products/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await productsCollection.findOne(query);
            res.send(result);
        });

        app.post("/products", async (req, res) => {
            const product = req.body;
            const result = await productsCollection.insertOne(product);
            res.send(result);
        });

        app.patch("/products/:id", async (req, res) => {
            const id = req.params.id;
            const updProducts = req.body;
            const query = { _id: new ObjectId(id) };
            const updated = {
                $set: {
                    title: updProducts.title,
                    price_min: updProducts.price_min,
                    price_max: updProducts.price_max,
                    email: updProducts.email,
                    category: updProducts.category,
                    created_at: updProducts.created_at,
                    image: updProducts.image,
                    status: updProducts.status,
                    location: updProducts.location,
                    seller_image: updProducts.seller_image,
                    seller_name: updProducts.seller_name,
                    condition: updProducts.condition,
                    usage: updProducts.usage,
                    description: updProducts.description,
                }
            };
            const options = {};
            const result = await productsCollection.updateOne(query, updated, options)
            res.send(result);
        });

        app.delete("/products/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await productsCollection.deleteOne(query);
            res.send(result);
        });



        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send("Smart Deals running...")
});


app.listen(port, () => {
    console.log(`The surver is running on http://localhost:${port}`)
})