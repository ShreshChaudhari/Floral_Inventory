const asyncHandler = require("express-async-handler");
const Product = require("../models/productModel");
const { fileSizeFormatter } = require("../utils/fileUpload");
const multer = require('multer')
//const path = require('path')

// Create Prouct
const createProduct = asyncHandler(async (req, res) => {
    res.send("product Page");

    const { name, sku, category, quantity, price, description } = req.body;
    console.log(req.user.id,name, sku, category, quantity, price, description);

    if (!name || !category || !quantity || !price || !description) {
      res.status(400);
      throw new Error("Required fields are empty");
    }

    // const storage = multer.diskStorage({
    //   destination: (req, file, cb) => {
    //     cb(null, "uploads");
    //   },
    //   filename: (req, file, cb) => {
    //     cb(null, Date.now() + "-" + file.originalname);
    //   },
    // });
    // const upload = multer({
    //   storage: storage,
    //   limits: {
    //     fileSize: 1024 * 1024 * 5,
    //   },
    // })
  
    // Handle Image upload
    let fileData = {};
    if (req.file) {
      // Save image to cloudinary
      let uploadedFile;
      try {
        uploadedFile = await cloudinary.uploader.upload(req.file.path, {
          folder: "FLOREAL MANAGEMENT SYSTEM",
          resource_type: "image",
        });
      } catch (error) {
        res.status(500);
        throw new Error("Image could not be uploaded");
      }
  
      fileData = {
        fileName: req.file.originalname,
        //filePath: uploadedFile.secure_url,
        fileType: req.file.mimetype,
        fileSize: fileSizeFormatter(req.file.size, 2),
      };
    }
  
    // Create Product
    const product = await Product.create({
        user: req.user.id,
        name,
        sku,
        category,
        quantity,
        price,
        description,
        //image: req.file.filename,
        image : fileData,
      });
    
      res.status(201).json(product);

  });



// Get single product
const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  console.log("req.params.id",req.params.id)
  console.log("product",product)
  // if product doesnt exist
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  // Match product to its user
  // if (product.user.toString() !== req.user.id) {
  //   res.status(401);
  //   throw new Error("User not authorized");
  // }
  res.status(200).json(product);
});


// Delete Product
const deleteProduct = asyncHandler(async (req, res) => {
  console.log("ddddddddd",req.params.id)
  const product = await Product.findById(req.params.id);
    console.log("product",product)

  // if product doesnt exist
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  // Match product to its user
  if (product.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error("User not authorized");
  }
  await product.remove();
  res.status(200).json({ message: "Product deleted." });
});


// Update Product
const updateProduct = asyncHandler(async (req, res) => {
  const { name, category, quantity, price, description } = req.body;
  const { id } = req.params;

  const product = await Product.findById(id);

  // if product doesnt exist
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  // Match product to its user
  if (product.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error("User not authorized");
  }

  // Handle Image upload
  let fileData = {};
  if (req.file) {
    // Save image to cloudinary
    let uploadedFile;
    try {
      uploadedFile = await cloudinary.uploader.upload(req.file.path, {
        folder: "Pinvent App",
        resource_type: "image",
      });
    } catch (error) {
      res.status(500);
      throw new Error("Image could not be uploaded");
    }

    fileData = {
      fileName: req.file.originalname,
      filePath: uploadedFile.secure_url,
      fileType: req.file.mimetype,
      fileSize: fileSizeFormatter(req.file.size, 2),
    };
  }

  // Update Product
  const updatedProduct = await Product.findByIdAndUpdate(
    { _id: id },
    {
      name,
      category,
      quantity,
      price,
      description,
      image: Object.keys(fileData).length === 0 ? product?.image : fileData,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json(updatedProduct);
});

  // Get all Products
  const getProducts = asyncHandler(async (req, res) => {

    let filter = { user: req.user.id}
      if (req.query.name) {
        filter.name = req.query.name
      }
      if (req.query.sku) {
        filter.sku = req.query.sku
      }

      if (req.query.gt) {
        filter.price = { $gt: req.query.gt }
    }

    const products = await Product.find(filter).sort("-createdAt");
    console.log("alllll")

    //console.log("tt",products)
    //console.log("pp",products[{_id}])
  
    res.status(200).json(products);
  });


  module.exports = {
    createProduct,
    getProducts,
    getProduct,
    deleteProduct,
    updateProduct,




  };

  /**
   * 
   * 
    //   Validation
    if (!name || !category || !quantity || !price || !description) {
      res.status(400);
      throw new Error("Required fields are empty");
    }
  
    // Handle Image upload
    // let fileData = {};
    // if (req.file) {
    //   // Save image to cloudinary
    //   let uploadedFile;
    //   try {
    //     uploadedFile = await cloudinary.uploader.upload(req.file.path, {
    //       folder: "Pinvent App",
    //       resource_type: "image",
    //     });
    //   } catch (error) {
    //     res.status(500);
    //     throw new Error("Image could not be uploaded");
    //   }
  
    //   fileData = {
    //     fileName: req.file.originalname,
    //     filePath: uploadedFile.secure_url,
    //     fileType: req.file.mimetype,
    //     fileSize: fileSizeFormatter(req.file.size, 2),
    //   };
    // }
  
    // Create Product
    const product = await Product.create({
        user: req.user.id,
        name,
        sku,
        category,
        quantity,
        price,
        description,
        image: fileData,
      });
    
      res.status(201).json(product);
   */