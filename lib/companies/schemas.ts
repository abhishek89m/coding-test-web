import { z } from "zod";

export const companyEventSchema = z.object({
  audioUrl: z.string().nullable().optional(),
  reportUrl: z.string().nullable(),
  pdfUrl: z.string().nullable(),
  eventId: z.number().int().positive(),
  eventTitle: z.string(),
  eventDate: z.string(),
  qnaTimestamp: z.number().nullable(),
  fiscalPeriod: z.string(),
  fiscalYear: z.string(),
});

export const companySchema = z.object({
  companyId: z.number().int().positive(),
  companyName: z.string(),
  companyCountry: z.string(),
  companyTicker: z.string(),
  displayName: z.string(),
  infoUrl: z.string().url(),
  liveUrl: z.string().url(),
  logoLightUrl: z.string().url(),
  logoDarkUrl: z.string().url(),
  iconUrl: z.string().url().nullable(),
  description: z.string(),
  reportingCurrency: z.string(),
  colorSettings: z.object({
    brandColor: z.string(),
  }),
  events: z.array(companyEventSchema),
  isins: z.array(z.string()),
});

export const companiesResponseSchema = z.object({
  data: z.array(companySchema),
});
