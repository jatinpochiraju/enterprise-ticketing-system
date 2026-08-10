import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TicketModule } from './ticket/ticket.module';
import { WorkflowModule } from './workflow/workflow.module';
import { AuditModule } from './audit/audit.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'HR_TICKET_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://127.0.0.1:5672'],
          queue: 'hr_auto_approvals',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
    AuthModule, 
    UserModule, 
    TicketModule, 
    WorkflowModule, 
    AuditModule, 
    NotificationModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
