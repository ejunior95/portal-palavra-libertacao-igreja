import { findBook, findPassage, MAX_EXPLAINED_VERSES } from "@cepl/core/bible";
import type { Insight } from "@cepl/core/types";
import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Res,
  UseFilters,
} from "@nestjs/common";
import type { Response } from "express";
import { ModelUnavailableFilter } from "../ai/model-unavailable.filter.js";
import { InsightsService } from "./insights.service.js";
import { SongsService } from "./songs.service.js";

/** Um dia no navegador e um mês na Vercel: cada explicação só é paga uma vez. */
const KEEP_PASSAGE = "public, max-age=86400, s-maxage=2592000";
/** A letra pode ser corrigida na planilha: uma hora no navegador e um dia lá. */
const KEEP_SONG = "public, max-age=3600, s-maxage=86400";

@Controller()
@UseFilters(ModelUnavailableFilter)
export class InsightsController {
  constructor(
    private readonly insights: InsightsService,
    private readonly songs: SongsService,
  ) {}

  /** `verses` é "16" ou "6-7". Não há campo livre: só passagem que existe. */
  @Get("bible/:book/:chapter/:verses/insight")
  async passage(
    @Param("book") book: string,
    @Param("chapter") chapter: string,
    @Param("verses") verses: string,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Insight> {
    const passage = findPassage(findBook(book), Number(chapter), verses);
    if (!passage || passage.to - passage.from >= MAX_EXPLAINED_VERSES) {
      throw new NotFoundException("Passagem não encontrada.");
    }
    const insight = await this.insights.passage(passage);
    // Só depois de dar certo: um erro não pode ficar guardado.
    response.set("Cache-Control", KEEP_PASSAGE);
    return insight;
  }

  /** `id` é o de uma canção da planilha, como no endereço do site. */
  @Get("songs/:id/insight")
  async song(
    @Param("id") id: string,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Insight> {
    const song = await this.songs.find(id);
    if (!song?.stanzas.length) {
      throw new NotFoundException("Canção não encontrada.");
    }
    const insight = await this.insights.song(song);
    response.set("Cache-Control", KEEP_SONG);
    return insight;
  }
}
