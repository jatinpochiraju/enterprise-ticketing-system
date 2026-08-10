import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://127.0.0.1:5672'], // Default Docker RabbitMQ URL
      queue: 'hr_auto_approvals',
      queueOptions: {
        durable: true, // Ensures the queue survives broker restarts
      },
      noAck: false, // Enforces manual acknowledgment (crucial for approval state machines)
    },
  });
  await app.listen();
}
bootstrap();
