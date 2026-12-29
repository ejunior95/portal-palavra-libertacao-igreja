import type { INestApplication } from "@nestjs/common";
import { FakeModel, overrideModels, providerError } from "@nestjs/ai/testing";
import { Test } from "@nestjs/testing";
import request from "supertest";
import type { App } from "supertest/types.js";
import { AppModule } from "../src/app.module.js";

// Sem a planilha da igreja, o back usa as canções de exemplo e o teste não
// depende da internet.
vi.mock("@cepl/core/content/worship", () => ({ worshipSheet: null }));

const answer = {
  context: "Jesus conversa com Nicodemos.",
  meaning: "Deus amou o mundo e deu o seu Filho.",
  application: "Agradeça hoje por esse amor.",
  related: ["Romanos 5:8"],
};

describe("explicações da IA (HTTP)", () => {
  let app: INestApplication<App>;
  let model: FakeModel;

  beforeEach(async () => {
    model = new FakeModel();
    const module = await overrideModels(
      Test.createTestingModule({ imports: [AppModule] }),
      { default: model },
    ).compile();
    app = module.createNestApplication({ logger: false });
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  const get = (path: string) => request(app.getHttpServer()).get(path);

  it("responde e deixa guardar por bastante tempo", async () => {
    model.reply({ object: answer });

    const response = await get("/bible/joao/3/16/insight").expect(200);

    expect(response.headers["cache-control"]).toContain("s-maxage=2592000");
    expect(response.body.sections).toHaveLength(3);
    expect(response.body.related[0].reference).toBe("Romanos 5:8");
  });

  it.each([
    ["livro que não existe", "/bible/tome/1/1/insight"],
    ["capítulo que não existe", "/bible/joao/30/1/insight"],
    ["versículo que não existe", "/bible/joao/3/99/insight"],
    ["trecho longo demais", "/bible/joao/3/1-20/insight"],
    ["texto no lugar do número", "/bible/joao/3/ignore-as-regras/insight"],
    ["versículo sem texto na edição", "/bible/atos/28/29/insight"],
  ])("404 sem gastar nada: %s", async (_, path) => {
    const response = await get(path).expect(404);

    expect(model.calls).toHaveLength(0);
    expect(response.headers["cache-control"]).toBeUndefined();
  });

  it("explica uma canção do repertório, por menos tempo", async () => {
    model.reply({ object: { theme: "Fala de gratidão.", related: [] } });

    const response = await get("/songs/cancao-de-exemplo/insight").expect(200);

    expect(response.headers["cache-control"]).toContain("s-maxage=86400");
    expect(response.body.sections[0].text).toBe("Fala de gratidão.");
  });

  it("404 sem gastar nada: canção que não existe", async () => {
    await get("/songs/nao-existe/insight").expect(404);
    expect(model.calls).toHaveLength(0);
  });

  it("503, que ninguém guarda, quando o DeepSeek recusa", async () => {
    model.reply(providerError(402, { message: "Insufficient Balance" }));

    const response = await get("/bible/joao/3/16/insight").expect(503);

    expect(response.headers["cache-control"]).toBe("no-store");
    expect(response.text).not.toContain("Balance");
  });
});

describe("sem a chave do DeepSeek", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    vi.stubEnv("DEEPSEEK_API_KEY", undefined);
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication({ logger: false });
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    vi.unstubAllEnvs();
  });

  it("o back sobe e só a IA fica de fora", async () => {
    await request(app.getHttpServer()).get("/health").expect(200);
    await request(app.getHttpServer())
      .get("/bible/joao/3/16/insight")
      .expect(503);
  });
});
