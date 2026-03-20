const connectDB = require('./dbConnection');
const Order = require('./models/orderModel');

async function task1() {
  await connectDB();
  console.log("\n====== Task 1: Products purchased in January 2021 ======");
  const data = await Order.find({
    orderDate: {
      $gte: new Date("2021-01-01"),
      $lte: new Date("2021-01-31")
    }
  });
  console.log(data);
}

task1();