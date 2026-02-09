import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
    private students = [
        { id: 1, name: 'om', age: 21 },
        { id: 2, name: 'ankit', age: 21 },
        { id: 3, name: 'sagar', age: 23 },
        { id: 4, name: 'krish', age: 21 }
    ]
    getAllStudnts() {
        return this.students;
    }
    getStudentById(id: number) {
        const student = this.students.find((students) => students.id === id);
        if (!student) throw new NotFoundException('No Student Regiser On This Id');
        return student;
    }

    createstudent(data: { name: string; age: number }) {
        const newstudent = {
            id: Date.now(),
            ...data,
        }
        console.log(newstudent);
        this.students.push(newstudent);
        return newstudent;

    }
}
