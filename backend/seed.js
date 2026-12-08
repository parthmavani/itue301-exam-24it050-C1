require('dotenv').config();
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedData = async () => {
  await connectDB();

  await Hub.deleteMany({});
  const hubs = await Hub.insertMany([
    { name: 'Anand Central Hub', city: 'Anand', pincode: '388001', isOperational: true },
    { name: 'Ahmedabad West Hub', city: 'Ahmedabad', pincode: '380015', isOperational: true },
    { name: 'Surat South Hub', city: 'Surat', pincode: '395007', isOperational: false },
  ]);
  console.log(`Seeded ${hubs.length} hubs.`);

  const existingAgent = await Customer.findOne({ email: 'agent@swiftparcel.com' });
  if (!existingAgent) {
    const hashedPassword = await bcrypt.hash('Agent@123', 10);
    await Customer.create({
      name: 'SwiftParcel Agent',
      email: 'agent@swiftparcel.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'agent',
    });
    console.log('Seeded default agent: agent@swiftparcel.com / Agent@123');
  } else {
    console.log('Default agent already exists.');
  }

  process.exit(0);
};

seedData().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
