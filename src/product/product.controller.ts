import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }
    @Get()
    getallproducts() {
        return this.productService.getallproducts();
    }
    @Get(':id')
    getproductbyid(@Param('id') id: string) {
        console.log(id);
        const result = this.productService.getproductById(Number(id));
        console.log('service result', result);
        return result;
    }

}
