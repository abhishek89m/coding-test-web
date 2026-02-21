import type { NextApiRequest, NextApiResponse } from "next";
import { describe, expect, it } from "vitest";
import handler from "../pages/api/companies";
import type { CompaniesResponse } from "../lib/companies/types";

interface ErrorResponse {
  error: string;
}

type ApiResponse = CompaniesResponse | ErrorResponse;

function createMockResponse<T>() {
  let statusCode = 200;
  let body: T | undefined;
  const headers: Record<string, string | string[]> = {};

  const res = {
    setHeader(name: string, value: string | string[]) {
      headers[name] = value;
      return this;
    },
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: T) {
      body = payload;
      return this;
    },
  } as unknown as NextApiResponse<T>;

  return {
    res,
    getStatusCode: () => statusCode,
    getBody: () => body,
    getHeader: (name: string) => headers[name],
  };
}

function createMockRequest(
  method: string,
  query: NextApiRequest["query"] = {}
): NextApiRequest {
  return {
    method,
    query,
  } as unknown as NextApiRequest;
}

describe("/api/companies handler", () => {
  it("returns 200 with limited data for valid query", async () => {
    const req = createMockRequest("GET", { limit: "2" });
    const mock = createMockResponse<ApiResponse>();

    await handler(req, mock.res);

    expect(mock.getStatusCode()).toBe(200);
    const body = mock.getBody() as CompaniesResponse;
    expect(body.data.length).toBe(2);
  });

  it("returns 400 for invalid query", async () => {
    const req = createMockRequest("GET", { limit: "invalid" });
    const mock = createMockResponse<ApiResponse>();

    await handler(req, mock.res);

    expect(mock.getStatusCode()).toBe(400);
    const body = mock.getBody() as ErrorResponse;
    expect(body.error).toBeTruthy();
  });

  it("returns 405 for unsupported methods", async () => {
    const req = createMockRequest("POST");
    const mock = createMockResponse<ApiResponse>();

    await handler(req, mock.res);

    expect(mock.getStatusCode()).toBe(405);
    expect(mock.getHeader("Allow")).toEqual(["GET"]);
    const body = mock.getBody() as ErrorResponse;
    expect(body.error).toBe("Method not allowed");
  });
});
