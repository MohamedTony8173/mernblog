import {
  Category,
  validateCreateCategory,
  validateUpdateCategory,
} from "../models/Category.js";

/** =============================
 * @description create new category
 * @router      /api/category/create
 * @method      POST
 * @access      private (only admin)
 *==============================**/

const createCategory = async (req, res) => {
  //validate data
  const { error } = validateCreateCategory(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  //create category
  try {
    const category = await Category.create({
      title: req.body.title,
      user: req.user.id,
    });
    return res
      .status(201)
      .json({ message: "category created success", category });
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong" });
  }
};

/** =============================
 * @description get all categories
 * @router      /api/category/all
 * @method      GET
 * @access      public
 *==============================**/
const getAllCategory = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(201).json(categories);
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong" });
  }
};

/** =============================
 * @description delete categories
 * @router      /api/category/delete/id
 * @method      delete
 * @access      private only admin
 *==============================**/
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    return res.status(201).json({ message: "categories deleted success" });
  } catch (error) {
    return res.status(500).json({ message: "something goes wrong" });
  }
};

export { createCategory, getAllCategory, deleteCategory };
