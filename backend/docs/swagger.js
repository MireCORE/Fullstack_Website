const externalBaseUrl = (
  process.env.API_BASE_URL || process.env.RENDER_EXTERNAL_URL || ""
).replace(/\/$/, "");
const apiServerUrl = externalBaseUrl ? `${externalBaseUrl}/api` : "/api";

const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Personal Finance Tracker API",
    version: "1.0.0",
    description:
      "Learning-exercise API for income, expenses, categories, profile pictures and monthly summaries. Authentication uses HttpOnly session cookies plus a CSRF header for state-changing requests.",
  },
  servers: [
    {
      url: apiServerUrl,
      description: "Current application API",
    },
  ],
  tags: [
    { name: "Auth", description: "Register, login iyo profile." },
    { name: "Transactions", description: "Income iyo expense transactions." },
    { name: "Categories", description: "Predefined transaction categories." },
    { name: "Upload", description: "Profile picture upload." },
    { name: "Admin", description: "Admin-only overview." },
  ],
  components: {
    securitySchemes: {
      sessionCookie: {
        type: "apiKey",
        in: "cookie",
        name: "pft_session",
        description: "HttpOnly session cookie set automatically by sign-in or registration.",
      },
      csrfHeader: {
        type: "apiKey",
        in: "header",
        name: "X-CSRF-Token",
        description: "Copy the pft_csrf cookie value into this header for POST, PUT and DELETE requests.",
      },
    },
    schemas: {
      Error: {
        type: "object",
        properties: {
          status: { type: "string", example: "fail" },
          message: { type: "string", example: "Request validation failed." },
          details: { type: "array", items: { type: "object" } },
        },
      },
      TransactionInput: {
        type: "object",
        required: ["title", "amount", "type", "category"],
        properties: {
          title: { type: "string", example: "Groceries" },
          amount: {
            type: "number",
            example: -50,
            description: "Income waa positive; expense waa negative.",
          },
          type: {
            type: "string",
            enum: ["income", "expense"],
            example: "expense",
          },
          category: { type: "string", example: "Food" },
          date: { type: "string", format: "date", example: "2025-05-27" },
        },
      },
      Transaction: {
        allOf: [
          { $ref: "#/components/schemas/TransactionInput" },
          {
            type: "object",
            properties: {
              _id: { type: "string", example: "6654abc12345678901234567" },
              user: { type: "string", example: "6654abc12345678901234568" },
            },
          },
        ],
      },
      User: {
        type: "object",
        properties: {
          _id: { type: "string" },
          name: { type: "string", example: "Ayaan" },
          email: {
            type: "string",
            format: "email",
            example: "ayaan@example.com",
          },
          role: { type: "string", enum: ["user", "admin"], example: "user" },
          profilePictureUrl: { type: "string", nullable: true },
        },
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Ayaan" },
                  email: {
                    type: "string",
                    format: "email",
                    example: "ayaan@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    minLength: 8,
                    example: "StrongPass123",
                  },
                  remember: { type: "boolean", default: false, description: "Keep the browser session cookie until its expiry." },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Account created; an HttpOnly session cookie is set." },
          400: { description: "Validation error." },
          409: { description: "Email already exists." },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Log in and receive an HttpOnly session cookie",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "ayaan@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    example: "StrongPass123",
                  },
                  remember: { type: "boolean", default: false, description: "Keep the browser session cookie until its expiry." },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Login successful; an HttpOnly session cookie is set." },
          401: { description: "Invalid credentials." },
        },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Clear the current browser session",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        responses: { 200: { description: "Session cookies cleared." }, 403: { description: "CSRF validation failed." } },
      },
    },
    "/auth/logout-all": {
      post: {
        tags: ["Auth"],
        summary: "Revoke every session for the current user",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        responses: { 200: { description: "All sessions revoked and current cookies cleared." }, 401: { description: "Authentication required." }, 403: { description: "CSRF validation failed." } },
      },
    },
    "/auth/profile": {
      get: {
        tags: ["Auth"],
        summary: "Get the authenticated user profile",
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: "User profile." },
          401: { description: "Missing or invalid session cookie." },
        },
      },
    },
    "/transactions": {
      post: {
        tags: ["Transactions"],
        summary: "Create an income or expense transaction",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/TransactionInput" },
            },
          },
        },
        responses: {
          201: { description: "Transaction created." },
          400: { description: "Validation error." },
          401: { description: "Authentication required." },
        },
      },
      get: {
        tags: ["Transactions"],
        summary: "List the authenticated user transactions (paginated)",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            in: "query",
            name: "type",
            schema: { type: "string", enum: ["income", "expense"] },
          },
          { in: "query", name: "category", schema: { type: "string" } },
          { in: "query", name: "search", description: "Search transaction titles and categories.", schema: { type: "string", maxLength: 100 } },
          {
            in: "query",
            name: "startDate",
            schema: { type: "string", format: "date" },
          },
          {
            in: "query",
            name: "endDate",
            schema: { type: "string", format: "date" },
          },
          {
            in: "query",
            name: "page",
            schema: { type: "integer", minimum: 1, default: 1 },
          },
          {
            in: "query",
            name: "limit",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 10 },
          },
        ],
        responses: {
          200: { description: "Transactions and pagination metadata." },
          401: { description: "Authentication required." },
        },
      },
    },
    "/transactions/monthly-summary": {
      get: {
        tags: ["Transactions"],
        summary: "Get monthly income and expense totals by category",
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            in: "query",
            name: "month",
            description:
              "Month in YYYY-MM format. Defaults to the current UTC month.",
            schema: {
              type: "string",
              pattern: "^\\d{4}-(0[1-9]|1[0-2])$",
              example: "2025-05",
            },
          },
        ],
        responses: {
          200: { description: "Monthly summary." },
          401: { description: "Authentication required." },
        },
      },
    },
    "/transactions/{id}": {
      put: {
        tags: ["Transactions"],
        summary: "Replace a transaction owned by the authenticated user",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/TransactionInput" },
            },
          },
        },
        responses: {
          200: { description: "Transaction updated." },
          400: { description: "Invalid ID or transaction data." },
          404: { description: "Transaction not found for this user." },
        },
      },
      delete: {
        tags: ["Transactions"],
        summary: "Delete a transaction owned by the authenticated user",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        parameters: [
          {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Transaction deleted." },
          404: { description: "Transaction not found for this user." },
        },
      },
    },
    "/categories": {
      get: {
        tags: ["Categories"],
        summary: "List predefined income and expense categories",
        responses: { 200: { description: "Available categories." } },
      },
    },
    "/upload/profile-picture": {
      post: {
        tags: ["Upload"],
        summary: "Upload a profile picture to Cloudinary",
        security: [{ sessionCookie: [], csrfHeader: [] }],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["profilePicture"],
                properties: {
                  profilePicture: { type: "string", format: "binary" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Profile picture uploaded." },
          400: { description: "Missing file or unsupported file type." },
          413: { description: "File exceeds 5 MB." },
          503: { description: "Cloudinary is not configured." },
        },
      },
    },
    "/admin/overview": {
      get: {
        tags: ["Admin"],
        summary: "Get exercise platform-wide statistics (admin only)",
        security: [{ sessionCookie: [] }],
        responses: {
          200: {
            description: "User, transaction and top spending statistics.",
          },
          401: { description: "Authentication required." },
          403: { description: "Admin role required." },
        },
      },
    },
  },
};

export default swaggerSpec;
