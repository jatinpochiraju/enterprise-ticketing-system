import { Controller, Get, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('HR_TICKET_SERVICE') private client: ClientProxy,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('test-emit')
  testEmit(@Body() data: any) {
    this.client.emit('ticket.software.under_50', data && Object.keys(data).length > 0 ? data : { ticketId: 123, cost: 45 }).subscribe();
    return { status: 'Ticket sent to RabbitMQ queue!' };
  }
}
