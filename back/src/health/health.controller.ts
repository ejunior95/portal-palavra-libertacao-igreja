import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  /** O Railway só coloca uma versão nova no ar depois que esta rota responde. */
  @Get()
  check() {
    return { status: "ok" };
  }
}
