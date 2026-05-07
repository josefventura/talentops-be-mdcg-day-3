import { DynamicModule, Module } from '@nestjs/common';

interface LoggerModuleOptions {
  prefix: string;
}

@Module({})
export class LoggerModule {
  static async forRootAsync(
    options: LoggerModuleOptions,
  ): Promise<DynamicModule> {
    console.log('LoggerModule options:', options);
    await new Promise((resolve) => setTimeout(resolve, 100)); // Simula una operación asíncrona
    return {
      module: LoggerModule,
      providers: [
        {
          provide: `${options.prefix}Service`,
          useValue: options,
        },
      ],
      exports: [`${options.prefix}Service`],
    };
  }
}
