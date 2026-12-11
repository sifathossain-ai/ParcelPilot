import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

interface AuthenticatedRequest {
  user: {
    userId: string;
    email: string;
    fullName: string;
    shopName: string;
  };
}

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @Body() createOrderDto: CreateOrderDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.ordersService.create(createOrderDto, req.user.userId);
  }

  @Post('seed')
  seed(@Req() req: AuthenticatedRequest) {
    return this.ordersService.seedSampleOrders(req.user.userId);
  }

  @Get()
  findAll(
    @Req() req: AuthenticatedRequest,
    @Query('status') status?: string,
  ) {
    return this.ordersService.findAll(req.user.userId, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.ordersService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.ordersService.update(id, updateOrderDto, req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.ordersService.remove(id, req.user.userId);
  }

  @Post(':id/dispatch')
  dispatchToCourier(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
    @Body('courierName') courierName?: string,
  ) {
    return this.ordersService.dispatchToCourier(
      id,
      req.user.userId,
      courierName,
    );
  }
}
