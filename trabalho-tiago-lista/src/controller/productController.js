import productService from "../services/productService";

class ProductController{

  addProduct(name){
    return productService.add(name);
  }

  getProducts(){
    return productService.list();
  }

}

export default new ProductController();