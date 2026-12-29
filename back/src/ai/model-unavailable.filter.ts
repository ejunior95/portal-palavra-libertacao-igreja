import { AiError } from "@nestjs/ai";
import {
  Catch,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from "@nestjs/common";
import { OutboundRateLimitError } from "@nestjs/resilience";
import type { Response } from "express";

/**
 * Chave recusada, falta de crédito, demora, resposta inválida ou limite do dia:
 * para quem usa o site é tudo a mesma coisa, a IA não está disponível agora.
 *
 * DOMException é o que o AbortSignal lança quando o prazo total acaba.
 */
@Catch(AiError, OutboundRateLimitError, DOMException)
export class ModelUnavailableFilter implements ExceptionFilter {
  private readonly logger = new Logger("IA indisponível");

  catch(error: Error, host: ArgumentsHost) {
    const cause =
      error.cause instanceof Error ? `: ${error.cause.message}` : "";
    this.logger.error(`${error.message}${cause}`);

    host
      .switchToHttp()
      .getResponse<Response>()
      .status(HttpStatus.SERVICE_UNAVAILABLE)
      .set("Cache-Control", "no-store")
      .json({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        message: "A explicação não está disponível agora.",
      });
  }
}
