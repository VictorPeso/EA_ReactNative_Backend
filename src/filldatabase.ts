import mongoose from 'mongoose';
import Usuario, { IUsuarioModel, IUsuario } from './models/Usuario.js';
import Organizacion, { IOrganizacionModel, IOrganizacion } from './models/Organizacion.js';

async function LLENAR() {
    try {
        // --- 1. CONNECTION ---
        await mongoose.connect('mongodb://127.0.0.1:27017/sem9');
        console.log('🚀 Connected to MongoDB');

        // --- 2. CLEANING (Idempotency) ---
        // Engineering Rule: Tests/Demos must be repeatable.
        console.log('🧹 Cleaning database...');
        await Usuario.deleteMany({});
        await Organizacion.deleteMany({});
        -console.log('🌱 Seeding data...');

        const orgs = await Organizacion.insertMany([{ name: 'Org1' }, { name: 'Org2' }, { name: 'Org3' }]);

        const o1 = orgs[0]._id;
        const o2 = orgs[1]._id;
        const o3 = orgs[2]._id;

        const usersData = [
            { name: 'User 1', email: 'u1@gmail.com', password: '1234', organizacion: o1 },
            { name: 'User 2', email: 'u2@gmail.com', password: '1234', organizacion: o2 },
            { name: 'User 3', email: 'u3@gmail.com', password: '1234', organizacion: o3 },
            { name: 'User 4', email: 'u4@gmail.com', password: '1234', organizacion: o1 },
            { name: 'User 5', email: 'u5@gmail.com', password: '1234', organizacion: o2 },
            { name: 'User 6', email: 'u6@gmail.com', password: '1234', organizacion: o3 },
            { name: 'User 7', email: 'u7@gmail.com', password: '1234', organizacion: o1 },
            { name: 'User 8', email: 'u8@gmail.com', password: '1234', organizacion: o2 },
            { name: 'User 9', email: 'u9@gmail.com', password: '1234', organizacion: o3 }
        ];

        const users = await Usuario.insertMany(usersData);

        for (const user of users) {
            if (!user.organizacion) continue;

            await Organizacion.updateOne(
                { _id: user.organizacion },
                {
                    $addToSet: {
                        usuarios: user._id
                    }
                }
            );
        }

        console.log(`✅ Seeded ${usersData.length} users and ${orgs.length} organizations`);
    } catch (err) {
        console.error('❌ Error:', err);
    } finally {
        await mongoose.disconnect();
        console.log('👋 Disconnected');
    }
}

LLENAR();
