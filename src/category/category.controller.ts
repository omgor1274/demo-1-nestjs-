import { Controller, Get } from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('categories')
export class CategoryController {

    constructor(private readonly CategoryService: CategoryService) { }

    @Get()
    getAllcategoty() {
        return this.CategoryService.getcategory();
    }
}
