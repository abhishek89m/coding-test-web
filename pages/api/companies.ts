import type { NextApiRequest, NextApiResponse } from "next";
import {
  CompaniesQueryValidationError,
  parseCompaniesQuery,
} from "../../lib/companies/query";
import { getTrendingCompanies } from "../../lib/companies/repository";
import { companiesResponseSchema } from "../../lib/companies/schemas";
import type { CompaniesResponse } from "../../lib/companies/types";

interface ErrorResponse {
  error: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CompaniesResponse | ErrorResponse>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const query = parseCompaniesQuery(req.query);
    const companies = await getTrendingCompanies(query);
    const response = { data: companies };
    const validatedResponse = companiesResponseSchema.safeParse(response);

    if (!validatedResponse.success) {
      return res.status(500).json({ error: "Invalid response payload" });
    }

    return res.status(200).json(validatedResponse.data);
  } catch (error) {
    if (error instanceof CompaniesQueryValidationError) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(500).json({ error: "Unexpected server error" });
  }
}
