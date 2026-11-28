import type { IncomingMessage, ServerResponse } from "node:http";
import { productService } from "../services/product.service";
import type { Iproducts } from "../types/product.type";
import { bodyParser } from "../utils/parseProduct";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;
    const urlParams = url?.split("/");
    const id = urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

    //Get all products
    if (url === "/products" && method === "GET") {
        const products = productService();
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ massage: "This is products route", data: products }));
        return;
    }
    else if (method === "GET" && id !== null) {
        const products = productService();
        const product = products.find((p: Iproducts) => p.id === id)
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ massage: "This is products route", data: product }));
        return;
    }
    else if (method === "POST" && url === "/products") {
        const body = await bodyParser(req);
        console.log(body);
        
        res.writeHead(201, { "content-type": "application/json" });
        res.end(JSON.stringify({ massage: "Product add successfully"}));
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "Route not found" }));
}

export default productController;