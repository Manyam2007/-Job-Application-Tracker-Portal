
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      message: 'Job Application Tracker API is running!',
      status: 'success',
    };
  }
}
