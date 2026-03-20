const connectDB = require('./dbConnection');
const Product = require('./models/productModel');

async function task2() {
  await connectDB();
  console.log("\n====== Task 2: Suppliers of Computers & Printers in 2021 ======");

  // 只查询产品表里的 Computer/Printer 类型，不做关联 populate
  const data = await Product.find({
    type: { $in: ["Computer", "Printer"] }
  });

  console.log(data);
}

task2();