
const connectDb = require('./dbConnection');
const Supplier = require('./models/supplierModel');
const Product = require('./models/productModel');
const Order = require('./models/orderModel');


async function testAllModels() {
  try {
    await connectDb();
    console.log("✅ MongoDB Connection successful！");

    const suppliers = await Supplier.find();
    console.log("\n=== Supplier data（Suppliers）===");
    console.log(`Found ${suppliers.length} Supplier data items：`);
    console.log(suppliers);

    const products = await Product.find();
    console.log("\n=== 🔍 Product data（Products）===");
    console.log(`Found ${products.length} product data items：`);
    console.log(products);

    const orders = await Order.find();
    console.log("\n=== 🔍 Order data（Orders）===");
    console.log(`Found ${orders.length} order data items：`);
    console.log(orders);

  } catch (err) {
    console.error(" Test failed:：", err.message);
    process.exit(1);
  }
}

// 执行测试
testAllModels();