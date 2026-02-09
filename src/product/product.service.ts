import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products = [
        { id: 1, name: 'shampoo', price: "110/-" },
        { id: 2, name: 'conditional', price: "125/-" },
        { id: 3, name: 'shoap', price: "45/-" },
        { id: 4, name: 'scrub', price: "65/-" }
    ]
    getallproducts() {
        return this.products;
    }
    getproductById(id: number) {
        return this.products.find((products) => products.id === id);
    }
}
