const connectDB = require('./dbConnection');
const Supplier = require('./models/supplierModel');

async function task4() {
  await connectDB();
  console.log("\n====== Task 4: Suppliers with total supply > 70000 ======");
  const data = await Supplier.find({ totalSupplyAmount: { $gt: 70000 } });
  console.log(data);
}

task4();