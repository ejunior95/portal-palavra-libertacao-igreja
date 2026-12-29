import { parseReference } from "@cepl/core/bible";
import { AiModule, AiOutputError } from "@nestjs/ai";
import { FakeModel, providerError } from "@nestjs/ai/testing";
import { Test } from "@nestjs/testing";
import { InsightsService } from "./insights.service.js";

const john316 = parseReference("João 3:16")!;
const john317 = parseReference("João 3:17")!;

const answer = {
  context: "Jesus conversa com Nicodemos.",
  meaning: "Deus amou o mundo e deu o seu Filho.",
  application: "Agradeça hoje por esse amor.",
  related: ["Romanos 5:8"],
};

async function createInsights(
  ...answers: ConstructorParameters<typeof FakeModel>
) {
  const model = new FakeModel(...answers);
  const module = await Test.createTestingModule({
    imports: [
      AiModule.forRoot({
        models: { default: model },
        defaults: { retry: false },
      }),
    ],
    providers: [InsightsService],
  }).compile();
  return { model, insights: module.get(InsightsService) };
}

describe("InsightsService", () => {
  it("explica com o capítulo à mão e busca o texto ligado na nossa Bíblia", async () => {
    const { model, insights } = await createInsights([{ object: answer }]);

    const insight = await insights.passage(john316);

    expect(insight.sections.map(({ title }) => title)).toEqual([
      "Contexto",
      "O que quer dizer",
      "Para viver hoje",
    ]);
    expect(insight.related).toEqual([
      {
        reference: "Romanos 5:8",
        path: "/biblia/romanos/5#v8",
        text: expect.stringContaining("Cristo"),
      },
    ]);
    expect(model.lastCall?.lastUserMessage).toContain("Nicodemos");
    expect(model.lastCall?.lastUserMessage).toContain("Explique João 3:16.");
  });

  it("escreve uma vez só, mesmo com pedidos ao mesmo tempo", async () => {
    const { model, insights } = await createInsights([
      { object: answer },
      { object: answer },
    ]);

    await Promise.all([insights.passage(john316), insights.passage(john316)]);
    await insights.passage(john316);
    expect(model.calls).toHaveLength(1);

    await insights.passage(john317);
    expect(model.calls).toHaveLength(2);
  });

  it("descarta referência inventada, longa demais ou igual à pedida", async () => {
    const { insights } = await createInsights([
      {
        object: {
          ...answer,
          related: [
            "Tomé 1:1",
            "Romanos 8:99",
            "Romanos 8",
            "João 3:16",
            "Romanos 8:1-39",
            "1 Jo 4:9",
            "1 João 4:9",
          ],
        },
      },
    ]);

    const { related } = await insights.passage(john316);

    expect(related.map(({ reference }) => reference)).toEqual(["1 João 4:9"]);
  });

  it("pede de novo quando a resposta vem fora do formato", async () => {
    const { model, insights } = await createInsights([
      "Claro! Aqui vai a explicação.",
      { object: answer },
    ]);

    await expect(insights.passage(john316)).resolves.toBeDefined();
    expect(model.calls).toHaveLength(2);
  });

  it("não aceita versículo citado de memória", async () => {
    const quoted = {
      object: {
        ...answer,
        meaning: "Jesus também disse: “eu sou o caminho, a verdade e a vida”.",
      },
    };
    const { model, insights } = await createInsights([quoted, quoted]);

    await expect(insights.passage(john316)).rejects.toThrow(AiOutputError);
    expect(model.calls).toHaveLength(2);
    expect(model.lastCall?.lastUserMessage).toContain("sem usar aspas");
  });

  it("explica a canção pela letra, e de novo quando a letra muda", async () => {
    const song = {
      id: "santo",
      title: "Santo",
      stanzas: [{ lines: ["Tu és santo, Senhor"] }],
    };
    const theme = {
      theme: "Quem canta diz que Deus é santo: “tu és santo, Senhor”.",
      related: ["Isaías 6:3"],
    };
    const { model, insights } = await createInsights([
      { object: theme },
      { object: theme },
    ]);

    const insight = await insights.song(song);
    expect(insight.sections).toHaveLength(1);
    expect(insight.related[0].path).toBe("/biblia/isaias/6#v3");
    expect(model.lastCall?.lastUserMessage).toContain("Tu és santo, Senhor");

    await insights.song({
      ...song,
      stanzas: [{ lines: ["Tu és santo, Senhor", "E digno de louvor"] }],
    });
    expect(model.calls).toHaveLength(2);
  });

  it("não aceita letra citada de memória", async () => {
    const invented = {
      object: {
        theme: "Ela diz “toda a terra canta a tua glória”.",
        related: [],
      },
    };
    const { insights } = await createInsights([invented, invented]);
    const song = { id: "x", title: "X", stanzas: [{ lines: ["Outra letra"] }] };

    await expect(insights.song(song)).rejects.toThrow(AiOutputError);
  });

  it("não guarda um erro: o próximo pedido tenta outra vez", async () => {
    const { insights } = await createInsights([
      providerError(503),
      { object: answer },
    ]);

    await expect(insights.passage(john316)).rejects.toThrow();
    await expect(insights.passage(john316)).resolves.toBeDefined();
  });
});
