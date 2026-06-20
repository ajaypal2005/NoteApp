const { MongoClient } = require("mongodb");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "config.env") });

async function connectDB() {
    const db = process.env.ATLAS_URL;
    const client = new MongoClient(db);

    try {
        await client.connect();

        console.log("MongoDB Connected Successfully");

        const collections = await client
            .db("ToDoApp")
            .listCollections()
            .toArray();

        collections.forEach((c) => {
            console.log(c.name);
        });

    } catch (e) {
        console.log(e);
    } finally {
        await client.close();
    }
}

connectDB();