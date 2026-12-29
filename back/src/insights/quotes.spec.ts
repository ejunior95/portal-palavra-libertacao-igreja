import { quotesOnlyFrom } from "./quotes.js";

const source = "Porque Deus amou o mundo de tal maneira, que deu o seu Filho";

describe("quotesOnlyFrom", () => {
  it("aceita o que está no texto, com ou sem corte", () => {
    expect(quotesOnlyFrom(source, "Sem aspas nenhuma.")).toBe(true);
    expect(
      quotesOnlyFrom(source, "Quando diz “Deus amou o mundo”, fala de todos."),
    ).toBe(true);
    expect(
      quotesOnlyFrom(source, "“Porque Deus amou… que deu o seu Filho”"),
    ).toBe(true);
  });

  it("aceita palavra em destaque", () => {
    expect(quotesOnlyFrom(source, "O amor aqui é “ágape”.")).toBe(true);
  });

  it("recusa citação que não está no texto", () => {
    expect(
      quotesOnlyFrom(source, "Jesus disse: “eu e o Pai somos um só”."),
    ).toBe(false);
    expect(
      quotesOnlyFrom(source, 'Veja "Deus amou o mundo com amor eterno".'),
    ).toBe(false);
  });
});
