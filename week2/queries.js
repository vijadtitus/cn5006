// CN5006 Week 2 - MongoDB lab tasks on PeopleDB.people (data from people.csv)
// Run with: node queries.js
// Reads MONGO_URI from week2/.env (kept out of GitHub by .gitignore)
const path = require('path');
const fs = require('fs');
const mongoose = require('../week9/backend/node_modules/mongoose');
require('../week9/backend/node_modules/dotenv').config({ path: path.join(__dirname, '.env') });

const MONGO_URI = process.env.MONGO_URI;

async function importCsv(people) {
    const [header, ...rows] = fs.readFileSync(path.join(__dirname, 'people.csv'), 'utf8').trim().split('\n');
    const keys = header.trim().split(',');
    const docs = rows.map(r => {
        const v = r.trim().split(',');
        const d = {};
        keys.forEach((k, i) => { d[k] = ['age', 'salary'].includes(k) ? Number(v[i]) : v[i]; });
        return d;
    });
    await people.deleteMany({});
    await people.insertMany(docs);
    console.log('Imported people.csv:', await people.countDocuments(), 'documents');
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI, { dbName: 'PeopleDB' });
        console.log('Connected to MongoDB Atlas - database PeopleDB');
        const people = mongoose.connection.db.collection('people');
        await importCsv(people);

        console.log('\nExample: education Bachelor and age >= 21 ->',
            await people.countDocuments({ education: 'Bachelor', age: { $gte: 21 } }), 'documents');

        console.log('\nTask 1: Master graduates - age and salary by marital status');
        console.table(await people.aggregate([
            { $match: { education: 'Master' } },
            { $group: { _id: '$maritalstatus', avgAge: { $avg: '$age' }, minAge: { $min: '$age' }, maxAge: { $max: '$age' },
                avgSalary: { $avg: '$salary' }, minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' } } },
            { $sort: { _id: 1 } }
        ]).toArray());

        for (const gender of ['Female', 'Male']) {
            console.log(`\nTask ${gender === 'Female' ? 2 : 3}: ${gender} salary for each age group`);
            console.table(await people.aggregate([
                { $match: { gender } },
                { $group: { _id: '$age', minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' },
                    avgSalary: { $avg: '$salary' }, people: { $sum: 1 } } },
                { $sort: { _id: 1 } }
            ]).toArray());
        }

        console.log('\nTask 4: married and unmarried females and males');
        console.table(await people.aggregate([
            { $group: { _id: { gender: '$gender', maritalstatus: '$maritalstatus' }, count: { $sum: 1 } } },
            { $project: { _id: 0, gender: '$_id.gender', maritalstatus: '$_id.maritalstatus', count: 1 } },
            { $sort: { gender: 1, maritalstatus: 1 } }
        ]).toArray());
    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await mongoose.connection.close();
        console.log('\nConnection closed -', new Date().toLocaleString('en-GB'));
    }
}

main();
