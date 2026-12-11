import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { CourierService } from '../courier/courier.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly courierService: CourierService,
  ) {}

  private computeDeliveryCharge(district?: string): number {
    const d = (district || '').toLowerCase();
    return d.includes('dhaka') || !d ? 70.0 : 120.0;
  }

  async create(createOrderDto: CreateOrderDto, userId: string): Promise<Order> {
    const order = this.orderRepository.create({
      ...createOrderDto,
      userId,
      status: OrderStatus.READY_TO_BOOK,
      codAmount: createOrderDto.codAmount || 0,
      deliveryCharge: this.computeDeliveryCharge(createOrderDto.district),
    });
    return this.orderRepository.save(order);
  }

  async findAll(userId: string, status?: string): Promise<Order[]> {
    const where: Partial<Record<'userId' | 'status', unknown>> = { userId };
    if (
      status &&
      status !== 'ALL' &&
      Object.values(OrderStatus).includes(status as OrderStatus)
    ) {
      where.status = status as OrderStatus;
    }

    return this.orderRepository.find({
      where: where as any,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id, userId } });
    if (!order) {
      throw new NotFoundException(`Order #${id} not found`);
    }
    return order;
  }

  async update(
    id: string,
    updateOrderDto: UpdateOrderDto,
    userId: string,
  ): Promise<Order> {
    const order = await this.findOne(id, userId);
    Object.assign(order, updateOrderDto);
    if (updateOrderDto.district) {
      order.deliveryCharge = this.computeDeliveryCharge(updateOrderDto.district);
    }
    return this.orderRepository.save(order);
  }

  async remove(id: string, userId: string): Promise<{ success: boolean }> {
    const order = await this.findOne(id, userId);
    await this.orderRepository.remove(order);
    return { success: true };
  }

  async dispatchToCourier(
    id: string,
    userId: string,
    courierName: string = 'Steadfast Courier',
  ): Promise<Order> {
    const order = await this.findOne(id, userId);

    const bookingResult = await this.courierService.bookCourier({
      orderId: order.id,
      courierName,
      recipientName: order.customerName,
      recipientPhone: order.customerPhone,
      recipientAddress: order.fullAddress,
      codAmount: Number(order.codAmount),
      note: 'ParcelPilot order delivery',
    });

    order.courierName = bookingResult.courierName;
    order.trackingCode = bookingResult.trackingCode;
    order.consignmentId = bookingResult.consignmentId;
    order.deliveryCharge = bookingResult.deliveryCharge;
    order.status = OrderStatus.BOOKED;

    return this.orderRepository.save(order);
  }

  async seedSampleOrders(userId: string): Promise<{ seeded: number; orders: Order[] }> {
    const existing = await this.findAll(userId);
    if (existing.length > 0) {
      return { seeded: 0, orders: existing };
    }

    const samples: Array<Partial<Order>> = [
      {
        userId,
        rawMessage:
          'ভাইয়া মিরপুর ১০ গোলচক্করের পেছনে রহিম বিল্ডিং ৩য় তলা ফ্ল্যাট বি-২। নাম তানভীর রহমান, ফোন 01712445566, ক্যাশ অন ডেলিভারি 1450 টাকা।',
        customerName: 'Tanvir Rahman',
        customerPhone: '01712445566',
        fullAddress: 'Flat B-2, 3rd Floor, Rahim Building, Mirpur 10, Dhaka North',
        area: 'Mirpur 10',
        thana: 'Mirpur',
        district: 'Dhaka',
        landmark: 'Behind Mirpur 10 Roundabout',
        codAmount: 1450,
        deliveryCharge: 70,
        aiConfidence: '99',
        status: OrderStatus.READY_TO_BOOK,
      },
      {
        userId,
        rawMessage:
          'Name: Sadia Afrin, Phone: 01833221144, House 12, Road 27, Dhanmondi, Dhaka South. COD 2200 taka.',
        customerName: 'Sadia Afrin',
        customerPhone: '01833221144',
        fullAddress: 'House 12, Road 27, Dhanmondi, Dhaka South',
        area: 'Dhanmondi 27',
        thana: 'Dhanmondi',
        district: 'Dhaka',
        codAmount: 2200,
        deliveryCharge: 70,
        aiConfidence: '98',
        status: OrderStatus.BOOKED,
        courierName: 'Steadfast Courier',
        trackingCode: 'STDF-90428172',
        consignmentId: 'CID-904281',
      },
      {
        userId,
        rawMessage:
          'Ami Chattogram Agrabad theke Mehedi Hasan bolchi. Phone 01955667788. Total COD 3800 taka.',
        customerName: 'Mehedi Hasan',
        customerPhone: '01955667788',
        fullAddress: 'Agrabad Commercial Area, Chattogram',
        area: 'Agrabad',
        thana: 'Double Mooring',
        district: 'Chattogram',
        codAmount: 3800,
        deliveryCharge: 120,
        aiConfidence: '97',
        status: OrderStatus.IN_TRANSIT,
        courierName: 'Steadfast Courier',
        trackingCode: 'STDF-88391024',
        consignmentId: 'CID-883910',
      },
      {
        userId,
        rawMessage:
          'Afsana Mimi, Zindabazar, Sylhet. Mobile 01700998877, COD 950 tk.',
        customerName: 'Afsana Mimi',
        customerPhone: '01700998877',
        fullAddress: 'Zindabazar Main Road, Sylhet',
        area: 'Zindabazar',
        thana: 'Kotwali',
        district: 'Sylhet',
        codAmount: 950,
        deliveryCharge: 120,
        aiConfidence: '84',
        status: OrderStatus.READY_TO_BOOK,
      },
      {
        userId,
        rawMessage:
          'Zahid Iqbal, Rajshahi Sadar, 01521332211, 1650 taka COD.',
        customerName: 'Zahid Iqbal',
        customerPhone: '01521332211',
        fullAddress: 'Shaheb Bazar, Rajshahi Sadar, Rajshahi',
        area: 'Rajshahi Sadar',
        thana: 'Boalia',
        district: 'Rajshahi',
        codAmount: 1650,
        deliveryCharge: 120,
        aiConfidence: '99',
        status: OrderStatus.DELIVERED,
        courierName: 'Steadfast Courier',
        trackingCode: 'STDF-66291048',
        consignmentId: 'CID-662910',
      },
    ];

    const entities = this.orderRepository.create(samples);
    const saved = await this.orderRepository.save(entities);
    return { seeded: saved.length, orders: saved };
  }
}
