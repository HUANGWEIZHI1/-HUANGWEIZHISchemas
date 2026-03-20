const connectDB = require('./dbConnection');
const Product = require('./models/productModel');

async function task5() {
  await connectDB();
  console.log("\n====== Task 5: Highest price supplier for each type ======");

  // 只按产品类型分组求最高价，不关联供应商
  const data = await Product.aggregate([
    { $group: { _id: "$type", maxPrice: { $max: "$price" } } },
    { $project: { productType: "$_id", highestPrice: "$maxPrice", _id: 0 } }
  ]);

  console.log(data);
}

task5();