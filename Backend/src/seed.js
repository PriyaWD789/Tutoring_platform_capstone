require('dotenv').config();
require('dns').setServers(['8.8.8.8', '1.1.1.1']);
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('./models/User');
const Class = require('./models/Class');
const Note = require('./models/Note');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const email = process.env.ADMIN_EMAIL.toLowerCase();
  if (!(await User.findOne({ email }))) {
    await User.create({
      name: process.env.ADMIN_NAME || 'Admin',
      email,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
      role: 'admin',
    });
    console.log('Admin created');
  }

  await Class.deleteMany();
  await Class.insertMany([
    { title: 'DBMS', description: 'Relational model, SQL, normalization, transactions and indexing, taught one-on-one.', price: 0 },
    { title: 'DSA', description: 'Arrays to graphs with problem solving practice, taught one-on-one.', price: 0 },
    { title: 'One-on-one Mentoring', description: 'Doubts, planning and project guidance in a private session.', price: 0 },
  ]);

  await Note.deleteMany();
  await Note.insertMany([
    { title: 'DBMS Notes', fileUrl: '/notes-files/dbms-notes.pdf' },
    { title: 'DSA Notes', fileUrl: '/notes-files/dsa-notes.pdf' },
  ]);

  console.log('Seed done');
  process.exit(0);
})();