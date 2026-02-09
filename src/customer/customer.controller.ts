import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/ccustomer.dto';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerservice: CustomerService) { }

    @Get()
    getallcustomers() {
        return this.customerservice.getAllCustomers();
    }

    @Post()
    createcustomer(@Body() createcustomerDto: CreateCustomerDto) {
        const result = this.customerservice.CreateCustomers(createcustomerDto);
        return result;
    }

}
