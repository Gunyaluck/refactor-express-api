export function validateProduct(req, res, next) {
  const errors = [];

  const { name, price, image, description, category } = req.body ?? {};

  if (typeof name !== "string" || name.trim().length === 0) {
    errors.push({ field: "name", message: "name must be a non-empty string" });
  }

  if (typeof price !== "number" || Number.isNaN(price) || price <= 0) {
    errors.push({ field: "price", message: "price must be a number greater than 0" });
  }

  if (typeof image !== "string" || image.trim().length === 0) {
    errors.push({ field: "image", message: "image must be a non-empty string" });
  }

  if (typeof description !== "string" || description.trim().length === 0) {
    errors.push({
      field: "description",
      message: "description must be a non-empty string",
    });
  } else if (description.trim().length < 10) {
    errors.push({
      field: "description",
      message: "description must be at least 10 characters long",
    });
  }

  if (typeof category !== "string" || category.trim().length === 0) {
    errors.push({
      field: "category",
      message: "category must be a non-empty string",
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }

  return next();
}

const ProductValidation = { validateProduct };
export default ProductValidation;
