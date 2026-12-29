import { worshipSheet } from "@cepl/core/content/worship";
import { sampleWorship } from "@cepl/core/content/worship.sample";
import type { Song } from "@cepl/core/types";
import { readWorship } from "@cepl/core/worship";
import { Injectable, Logger } from "@nestjs/common";

const FRESH_FOR = 5 * 60_000;

/** Repertório da planilha de louvor, com a última leitura boa de reserva. */
@Injectable()
export class SongsService {
  private readonly logger = new Logger(SongsService.name);
  private songs: Song[] = [];
  private readAt = -Infinity;
  private reading?: Promise<void>;

  async find(id: string): Promise<Song | undefined> {
    if (Date.now() - this.readAt > FRESH_FOR) {
      // Vários pedidos ao mesmo tempo esperam pela mesma leitura.
      this.reading ??= this.read().finally(() => (this.reading = undefined));
      await this.reading;
    }
    return this.songs.find((song) => song.id === id);
  }

  private async read() {
    if (!worshipSheet) {
      // Sem planilha, o site mostra as canções de exemplo em desenvolvimento.
      if (process.env.NODE_ENV === "production") return;
      this.songs = sampleWorship(new Date()).songs;
      return;
    }
    try {
      const { songs } = await readWorship(
        worshipSheet,
        AbortSignal.timeout(8_000),
      );
      this.songs = songs;
      this.readAt = Date.now();
    } catch (error) {
      this.logger.warn(error);
    }
  }
}
