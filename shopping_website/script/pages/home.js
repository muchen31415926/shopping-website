import {products} from "../../data/products_info.js";
import {renderHeader} from "../components/header.js";
import {renderProductGrid} from "../components/productGrid.js"

renderHeader();
renderProductGrid(products);

