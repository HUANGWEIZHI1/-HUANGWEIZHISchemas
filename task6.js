const connectDB = require('./dbConnection');
const Order = require('./models/orderModel');

async function task6() {
  await connectDB();
  console.log("\n====== Task 6: Total orders in 2021 ======");
  const count = await Order.countDocuments({
    orderDate: { $gte: new Date("2021-01-01"), $lte: new Date("2021-12-31") }
  });
  console.log("Total orders in 2021:", count);
}

task6();