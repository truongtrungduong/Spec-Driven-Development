// Northwind PMS API – bootstrap. Contract: 04-system-design/backend/openapi.yaml. Swagger UI: /api/docs, JSON: /api/docs-json
import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { validationPipe } from './common/validation';

export async function createApp() {
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn', 'log'] });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(validationPipe);
  app.enableCors({ origin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','), exposedHeaders: ['X-Refreshed-Token', 'Content-Disposition'] });
  const config = new DocumentBuilder().setTitle('Northwind PMS API').setDescription('Project Management System – implements openapi.yaml (API-001…API-062)').setVersion('0.1.0')
    .addServer('http://localhost:3000').addBearerAuth().build();
  SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, config), { jsonDocumentUrl: 'api/docs-json' });
  return app;
}

if (require.main === module) {
  createApp().then(async (app) => {
    const port = Number(process.env.PORT ?? 3000);
    await app.listen(port);
    console.log(`API on http://localhost:${port}/api/v1 – Swagger http://localhost:${port}/api/docs`);
  });
}
