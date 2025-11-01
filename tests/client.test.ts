/**
 * Basic tests for OpenAPI client
 */

import { describe, it, expect } from "vitest";
import { createClient } from "../src";
import { replacePathParams, buildQueryString, buildUrl } from "../src/utils";

// Mock types for testing
type TestPaths = {
  "/users/{id}": {
    get: {
      parameters: {
        path: { id: number };
        query: { include?: string };
      };
      responses: {
        200: {
          content: {
            "application/json": {
              id: number;
              name: string;
            };
          };
        };
      };
    };
  };
  "/posts": {
    post: {
      requestBody: {
        content: {
          "application/json": {
            title: string;
            content: string;
          };
        };
      };
      responses: {
        201: {
          content: {
            "application/json": {
              id: number;
            };
          };
        };
      };
    };
  };
};

describe("OpenAPI Client", () => {
  it("should create a client with default config", () => {
    const client = createClient<TestPaths>({
      baseUrl: "https://api.example.com",
    });

    expect(client).toBeDefined();
    expect(client.get).toBeDefined();
    expect(client.post).toBeDefined();
    expect(client.patch).toBeDefined();
    expect(client.put).toBeDefined();
    expect(client.delete).toBeDefined();
  });

  it("should create a client with fetch adapter", () => {
    const client = createClient<TestPaths>({
      baseUrl: "https://api.example.com",
      adapter: "fetch",
    });

    expect(client).toBeDefined();
  });
});

describe("Utils", () => {
  describe("replacePathParams", () => {
    it("should replace single path parameter", () => {
      const result = replacePathParams("/users/{id}", { id: 123 });
      expect(result).toBe("/users/123");
    });

    it("should replace multiple path parameters", () => {
      const result = replacePathParams("/users/{userId}/posts/{postId}", {
        userId: 123,
        postId: 456,
      });
      expect(result).toBe("/users/123/posts/456");
    });

    it("should encode special characters", () => {
      const result = replacePathParams("/users/{name}", { name: "John Doe" });
      expect(result).toBe("/users/John%20Doe");
    });

    it("should throw error for missing parameter", () => {
      expect(() => {
        replacePathParams("/users/{id}", {});
      }).toThrow("Missing required path parameter: id");
    });
  });

  describe("buildQueryString", () => {
    it("should build query string from object", () => {
      const result = buildQueryString({ page: 1, limit: 10 });
      expect(result).toBe("?page=1&limit=10");
    });

    it("should handle array values", () => {
      const result = buildQueryString({ ids: [1, 2, 3] });
      expect(result).toBe("?ids=1%2C2%2C3");
    });

    it("should skip undefined values", () => {
      const result = buildQueryString({ page: 1, limit: undefined });
      expect(result).toBe("?page=1");
    });

    it("should return empty string for empty object", () => {
      const result = buildQueryString({});
      expect(result).toBe("");
    });

    it("should return empty string for undefined", () => {
      const result = buildQueryString(undefined);
      expect(result).toBe("");
    });
  });

  describe("buildUrl", () => {
    it("should build complete URL", () => {
      const result = buildUrl(
        "https://api.example.com",
        "/users/{id}",
        { id: 123 },
        { include: "posts" }
      );
      expect(result).toBe("https://api.example.com/users/123?include=posts");
    });

    it("should build URL without query params", () => {
      const result = buildUrl("https://api.example.com", "/users/{id}", {
        id: 123,
      });
      expect(result).toBe("https://api.example.com/users/123");
    });

    it("should build URL without path params", () => {
      const result = buildUrl("https://api.example.com", "/users", undefined, {
        page: 1,
      });
      expect(result).toBe("https://api.example.com/users?page=1");
    });
  });
});
