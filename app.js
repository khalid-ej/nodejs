const { MongoClient } = require('mongodb');

const DB_NAME = 'gymDB';
const COLLECTION_NAME = 'Members';

const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // INSERT ONE
        const insertOneResult = await collection.insertOne({
            name: "Ali",
            age: 25,
            membershipType: "Gold",
            trainer: "Coach Ahmed"
        });
        console.log('Inserted one member with _id:', insertOneResult.insertedId);

        // INSERT MANY
        const insertManyResult = await collection.insertMany([
            { name: "xasan", age: 22, membershipType: "Silver", trainer: "Coach Mohamed" },
            { name: "Mohamed", age: 28, membershipType: "Platinum", trainer: "Coach Ilyaas" },
            { name: "muuse", age: 30, membershipType: "Basic", trainer: "Coach Xaliimo" }
        ]);
        console.log('Inserted many members:', insertManyResult.insertedCount);

        // FIND ALL
        const allMembers = await collection.find({}).toArray();
        console.log('\nAll Members:', allMembers);

        // FIND ONE
        const oneMember = await collection.findOne({ name: "Ali" });
        console.log('\nFind One (Ali):', oneMember);

        // FIND MANY
        const manyMembers = await collection.find({ membershipType: "Gold" }).toArray();
        console.log('\nFind Many (Gold Members):', manyMembers);

        // UPDATE ONE 
        const updateOneResult = await collection.updateOne(
            { name: "Ali" },
            { $set: { membershipType: "Platinum", trainer: "Coach Yusuf" } }
        );
        console.log('\nUpdated One (Ali upgraded):', updateOneResult.modifiedCount);

        // UPDATE MANY
        const updateManyResult = await collection.updateMany(
            { trainer: "Coach Mohamed" },
            { $set: { trainer: "Coach Ali" } }
        );
        console.log('Updated Many (Trainer changed):', updateManyResult.modifiedCount);

        // DELETE ONE 
        const deleteOneResult = await collection.deleteOne({ name: "Ahmed" });
        console.log('\nDeleted One (Ahmed):', deleteOneResult.deletedCount);

        // DELETE MANY 
        const deleteManyResult = await collection.deleteMany({ age: { $gt: 27 } });
        console.log('Deleted Many (age > 27):', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.close();
        console.log('\nConnection Closed');
    }
}

run();
