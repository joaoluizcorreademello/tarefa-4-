import products from "../models/products";

class ProductService {

  add(name){

    if(name.length <= 2){
      return {error: "Nome precisa ter mais de 2 caracteres"};
    }

    const exists = products.find(p => p.name === name);

    if(exists){
      return {error: "Produto já existe"};
    }

    const product = {
      id: Date.now(),
      name: name
    };

    products.push(product);

    return product;
  }

  list(){
    return products;
  }

}

export default new ProductService();