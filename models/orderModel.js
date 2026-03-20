const { ObjectId } = require("mongodb");
const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
  {
    _id: {
      type: ObjectId,
    },
    supplierId: {
      type: ObjectId,
      ref: 'Suppliers', // 关联Suppliers集合
      required: [true, "Please add supplier ID"],
    },
    productType: {
      type: String,
      required: [true, "Please add product type"],
    },
    quantity: {
      type: Number,
      required: [true, "Please add order quantity"],
    },
    orderDate: {
      type: Date,
      required: [true, "Please add order date"],
    },
    price: {
      type: Number,
      required: [true, "Please add product price"],
    },
  }
);

// 第三个参数指定集合名"Orders"，和数据库中保持一致
module.exports = mongoose.model("Orders", orderSchema, "Orders");