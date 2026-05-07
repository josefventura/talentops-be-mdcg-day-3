import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor(
    @Inject('AppService')
    private options: { prefix: string },
  ) {}
  getHello(): string {
    console.log('AppService options:', this.options);
    return 'Hello World!';
  }
}
