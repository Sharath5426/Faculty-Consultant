const User = require('../models/User');

const createAdminUser = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@gmail.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      return;
    }

    const admin = await User.create({
      email: 'admin@gmail.com',
      name: 'Admin',
      department: 'Admin',
      age: 30,
      roles: 'admin',
      password: 'admin',
      passwordConfirm: 'admin',
    });

    console.log('Admin user created:', admin.email);
  } catch (error) {
    console.error('Could not create admin user:', error.message || error);
  }
};

module.exports = createAdminUser;
