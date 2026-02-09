import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {

    constructor(private readonly studentsevice: StudentService) { }

    @Get()
    getstudents() {
        return this.studentsevice.getAllStudnts();
    }

    @Get(':id')
    getstudentbyid(@Param('id') id: string) {
        const result = this.studentsevice.getStudentById(Number(id));
        return result;
    }

    @Post()
    create(@Body() body: { name: string, age: number }) {

        return this.studentsevice.createstudent(body);

    }

}
