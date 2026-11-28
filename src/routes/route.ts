import type { IncomingMessage, ServerResponse } from "node:http"
import productController from "../controllers/product.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;

    if (url == "/" && method == "GET") {
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ massage: "This is root route" }))
    } else if (url?.startsWith("/products")) {
        productController(req, res);
    }
    else {
        res.writeHead(404, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "This is not root route" }))
    }
}

export default routeHandler;