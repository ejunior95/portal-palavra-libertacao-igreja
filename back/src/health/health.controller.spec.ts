import { Test } from "@nestjs/testing";
import { HealthController } from "./health.controller.js";

describe("HealthController", () => {
  it("diz que o serviço está no ar", async () => {
    const module = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    expect(module.get(HealthController).check()).toEqual({ status: "ok" });
  });
});
