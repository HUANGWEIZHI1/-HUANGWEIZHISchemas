const connectDB = require('./dbConnection');
const Order = require('./models/orderModel');

async function task3() {
  await connectDB();
  console.log("\n====== Task 3: All delivery cities (distinct) ======");
  const cities = await Order.distinct("deliveryCity");
  console.log(cities);
}

task3();