import { searchProduct } from "../../data/products_info.js";
import { renderProductGrid } from "../components/productGrid.js";
import { renderHeader } from "../components/header.js";

renderHeader();

const params = new URLSearchParams(location.search);
const products = searchProduct(params.get("input"));

renderProductGrid(products);