import { Injectable } from '@nestjs/common';
import { createTransport } from 'nodemailer';
import * as ejs from 'ejs';
import * as path from 'path';


@Injectable()
export class SendMailService {
    private transporter = createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASSWORD,
        },
        // socketOptions.family=4 forces IPv4 — Render blocks outbound IPv6 SMTP.
        // Cast needed because @types/nodemailer types are incomplete.
        socketOptions: { family: 4 },
    } as any);

  async sendMail(
    to: string,
    subject: string,
    html: string,
  ) {
    return this.transporter.sendMail({
      from: process.env.GMAIL_USER,
      to,
      subject,
      html,
    });
  }

  async sendOrderEmail(data: any) {

        // In production the app is compiled to dist/, in dev the source is in src/
        const viewsBase = process.env.NODE_ENV === 'production' ? 'dist' : 'src';
        const html = await ejs.renderFile(
            path.join(
                process.cwd(),
                viewsBase,
                'views',
                'emails',
                'new-order.ejs',
            ),
            {
                orderGroup: data.orderGroup,
                orders: data.orders,
            },
        );
    await this.sendMail(
      'dev.mohamed.esmail@gmail.com',
      'New Order',
      html,
    );
  }
}
