import { p as products } from "../../../../chunks/data.js";
import { error } from "@sveltejs/kit";
const load = ({ params }) => {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) {
    throw error(404, "Product not found");
  }
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 2);
  return {
    product,
    relatedProducts
  };
};
export {
  load
};
