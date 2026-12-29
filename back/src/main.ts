import { existsSync } from "node:fs";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

// Na máquina, a chave da IA fica em back/.env. No Railway, nas variáveis de lá.
// O --env-file do Nest não serve: o Node encerra quando o arquivo não existe.
if (existsSync(".env")) process.loadEnvFile();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // A cada publicação, termina o que está em andamento antes de desligar.
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();
