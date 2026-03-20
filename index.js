const connectDB = require('./dbConnection');

async function main() {
  // 只连接数据库，不执行任何查询
  await connectDB();
  console.log("✅ Index connected successfully.");
}

main();