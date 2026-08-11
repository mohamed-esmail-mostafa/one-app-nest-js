import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { SocketModule } from '../socket/socket.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { SendMailModule } from '../send-mail/send-mail.module';


@Module({
   imports: [
      SocketModule,
      NotificationsModule,
      SendMailModule,
      
    ],
  providers: [OrdersService],
  controllers: [OrdersController]
})
export class OrdersModule {}
