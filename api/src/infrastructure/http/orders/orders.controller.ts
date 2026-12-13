import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, HttpStatus, UseFilters } from '@nestjs/common';
import { CreateOrderService } from '../../../application/orders/create-order.service';
import { ListOrdersService } from '../../../application/orders/list-orders.service';
import { OrderEditor } from '../../../application/orders/order-editor.service';
import { DeleteOrderService } from '../../../application/orders/delete-order.service';
import { OrderHttpMapper } from './order-http.mapper';
import { CreateOrderRequestDto as CreateOrderRequest, UpdateOrderRequestDto as UpdateOrderRequest } from './orders.dto';
import { OrderErrorFilter } from './order-error.filter';

@Controller('orders')
@UseFilters(OrderErrorFilter)
export class OrdersController {
  constructor(
    private readonly createOrderService: CreateOrderService,
    private readonly listOrdersService: ListOrdersService,
    private readonly orderEditor: OrderEditor,
    private readonly deleteOrderService: DeleteOrderService,
    private readonly mapper: OrderHttpMapper,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createOrder(@Body() request: CreateOrderRequest) {
    const command = this.mapper.toCreateOrderCommand(request);
    const order = await this.createOrderService.execute(command);
    return this.mapper.toOrderResponse(order);
  }

  @Get()
  async listOrders() {
    const orders = await this.listOrdersService.execute();
    return this.mapper.toOrderListResponse(orders);
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    const order = await this.orderEditor.get(id);
    return this.mapper.toOrderResponse(order);
  }

  @Put(':id')
  async updateOrder(@Param('id') id: string, @Body() request: UpdateOrderRequest) {
    const input = this.mapper.toUpdateOrderInput(request);
    const order = await this.orderEditor.update(id, input, request.version);
    return this.mapper.toOrderResponse(order);
  }

  @Delete(':id')
  async deleteOrder(@Param('id') id: string) {
    await this.deleteOrderService.execute(id);
    return this.mapper.toDeleteOrderResponse(id, true);
  }
}