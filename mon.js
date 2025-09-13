const mongoose = require('mongoose');

async function connectToDatabase() {
  try {
    await mongoose.connect('mongodb://localhost/userDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1); 
  }
}

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, index: true, unique: true },
  age: Number
});

const User = mongoose.model('User', userSchema);

async function calculateAverageAge() {
  try {
    const users = await User.find();
    if (users.length === 0) {
      return 0; 
    }
    const totalAge = users.reduce((sum, user) => sum + user.age, 0);
    return totalAge / users.length;
  } catch (error) {
    console.error('Error calculating average age:', error);
    throw error; 
  }
}

async function main() {
  await connectToDatabase();

  try {
    await User.create({ name: 'Rahul', email: 'abc@example.com', age: 30 });
    await User.create({ name: 'Mohit', email: 'def@example.com', age: 25 });
    await User.create({ name: 'Ram', email: 'ghi@example.com', age: 35 });

    const averageAge = await calculateAverageAge();
    console.log('Average age of all users:', averageAge);
  } catch (error) {
    console.error('Main function error:', error);
  } finally {
    mongoose.disconnect(); 
  }
}

main();
