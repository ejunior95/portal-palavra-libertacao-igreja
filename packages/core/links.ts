/** Links universais: abrem o aplicativo no celular e o site no computador. */

const query = (params: Record<string, string>) =>
  Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

export const directionsUrl = (address: string) =>
  `https://www.google.com/maps/dir/?${query({ api: "1", destination: address })}`;

/** Mapa em satélite, com os nomes das ruas por cima (t=h). */
export const mapEmbedUrl = (address: string) =>
  `https://www.google.com/maps?${query({ q: address, t: "h", z: "18", output: "embed" })}`;

export const whatsappUrl = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?${query({ text })}` : ""}`;

export const phoneUrl = (number: string) => `tel:+${number}`;

export const emailUrl = (email: string, subject?: string, body?: string) => {
  const params = query({ ...(subject && { subject }), ...(body && { body }) });
  return `mailto:${email}${params && `?${params}`}`;
};

export const youtubeUrl = (handle: string) =>
  `https://www.youtube.com/@${handle}`;

/** Leva direto à transmissão em andamento, quando houver uma. */
export const youtubeLiveUrl = (handle: string) =>
  `https://www.youtube.com/@${handle}/live`;

export const instagramUrl = (handle: string) =>
  `https://www.instagram.com/${handle}/`;

export const instagramEmbedUrl = (handle: string) =>
  `https://www.instagram.com/${handle}/embed/`;

export const facebookUrl = (handle: string) =>
  `https://www.facebook.com/${handle}`;

/**
 * Uma aba de planilha do Google, em CSV. Não use o nome da aba no lugar do
 * número: quando ela não existe, o Google devolve a primeira sem avisar.
 */
export const sheetCsvUrl = (id: string, tab: string) =>
  `https://docs.google.com/spreadsheets/d/${id}/export?${query({ format: "csv", gid: tab })}`;

/** Busca de letras no LRCLIB. Só leva título e autor. */
export const lyricsSearchUrl = (title: string, author: string) =>
  `https://lrclib.net/api/search?${query({ track_name: title, artist_name: author })}`;
