const express = require("express");
const { createProduct, getProducts, getProduct, deleteProduct, updateProduct } = require("../controllers/productController");
const router = express.Router();
const { upload } = require("../utils/fileUpload");
//const { upload } = require("../controllers/productController");

const checkAuthenticity = require("../middleWare/authMiddleware");

router.post("/",checkAuthenticity,upload.single("image"),createProduct);
router.patch("/:id", checkAuthenticity, upload.single("image"), updateProduct);
router.get("/", checkAuthenticity, getProducts);
router.get("/:id", getProduct);
router.delete("/:id", checkAuthenticity, deleteProduct);





module.exports = router;

