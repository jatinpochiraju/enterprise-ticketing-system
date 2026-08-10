import { Controller } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';

@Controller()
export class AppController {
  
  @MessagePattern('ticket.software.under_50') // The routing key
  handleSmallSoftwareRequest(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    // Auto-approval logic and database updates happen here
    console.log('Processing auto-approval for:', data);

    // Manually acknowledge the message so RabbitMQ removes it from the queue
    channel.ack(originalMsg);
  }
}
