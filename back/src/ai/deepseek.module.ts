import { deepseek } from "@ai-sdk/deepseek";
import { AiModule } from "@nestjs/ai";
import { Logger } from "@nestjs/common";

const usageLog = new Logger("Uso da IA");

/**
 * Modelo de linguagem do back. A chave, DEEPSEEK_API_KEY, só é lida na hora de
 * chamar: sem ela o back sobe do mesmo jeito, e só as rotas de IA respondem 503.
 */
export const DeepSeekModule = AiModule.forRoot({
  isGlobal: true,
  models: {
    default: {
      model: deepseek("deepseek-flash"),
      // Dólares por milhão de tokens, no horário mais caro.
      pricing: { input: 0.3, cachedInput: 0.006, output: 1.2 },
      // Sem o raciocínio prévio, a resposta chega em segundos e custa menos.
      providerOptions: { deepseek: { thinking: { type: "disabled" } } },
    },
  },
  defaults: {
    timeout: "12s",
    retry: { attempts: 2, backoff: { delay: "500ms" } },
    temperature: 0.3,
    maxOutputTokens: 1_000,
  },
  // Só o que mede o gasto. A pergunta e a resposta não vão para o log.
  onUsage: ({ label, usage, cost, durationMs }) =>
    usageLog.log(
      `${label}: ${usage.inputTokens} + ${usage.outputTokens} tokens, ` +
        `US$ ${cost?.toFixed(5)}, ${(durationMs / 1_000).toFixed(1)} s`,
    ),
});
