import { Controller, Get, Req, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
    @Get()
    test(@Res() res: Response) {
        res.json('hello');
    }
}
