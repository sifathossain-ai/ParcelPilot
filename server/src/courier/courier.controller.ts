import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { CourierService } from './courier.service';
import { BookCourierDto } from './dto/book-courier.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('courier')
@UseGuards(JwtAuthGuard)
export class CourierController {
  constructor(private readonly courierService: CourierService) {}

  @Post('book')
  async book(@Body() dto: BookCourierDto) {
    return this.courierService.bookCourier(dto);
  }
}
