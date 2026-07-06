import { NextRequest, NextResponse } from "next/server";
import pool from "@/lib/db";

/**
 * POST /api/store
 *
 * Stores any arbitrary JSON body into the `store` table.
 *
 * Optional top-level keys that get promoted to dedicated columns:
 *   - collection  (string)  — logical grouping / namespace, default "default"
 *   - label       (string)  — human-readable name for this record
 *
 * Everything else (or the full body if you prefer) is stored in the `data` JSONB column.
 *
 * Request body examples:
 *   { "amount": 39900, "currency": "INR", "receipt": "mock_interview_...", "notes": { ... } }
 *   { "collection": "razorpay_orders", "label": "Mock Interview", "amount": 39900, ... }
 *
 * Response:
 *   { "success": true, "id": "uuid", "collection": "...", "created_at": "..." }
 */

// Auto-create the table if it doesn't exist yet
async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS store (
      id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
      collection   TEXT        NOT NULL DEFAULT 'default',
      label        TEXT,
      data         JSONB       NOT NULL DEFAULT '{}',
      created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS store_collection_idx ON store (collection);
    CREATE INDEX IF NOT EXISTS store_created_at_idx ON store (created_at DESC);
  `);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Request body must be a JSON object" },
        { status: 400 }
      );
    }

    // Pull out optional meta keys; the rest goes into data
    const { collection = "default", label = null, ...rest } = body;

    if (typeof collection !== "string" || collection.trim() === "") {
      return NextResponse.json(
        { success: false, message: "'collection' must be a non-empty string" },
        { status: 400 }
      );
    }

    await ensureTable();

    const result = await pool.query(
      `INSERT INTO store (collection, label, data)
       VALUES ($1, $2, $3)
       RETURNING id, collection, label, created_at`,
      [collection.trim(), label ?? null, JSON.stringify(rest)]
    );

    const row = result.rows[0];

    return NextResponse.json(
      {
        success: true,
        id: row.id,
        collection: row.collection,
        label: row.label,
        created_at: row.created_at,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("[store]", err?.message ?? err);
    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: err?.message },
      { status: 500 }
    );
  }
}

/**
 * GET /api/store?collection=razorpay_orders&limit=50
 *
 * Retrieve stored records, optionally filtered by collection.
 */
export async function GET(req: NextRequest) {
  try {
    await ensureTable();

    const { searchParams } = new URL(req.url);
    const collection = searchParams.get("collection");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "50", 10), 500);
    const offset = parseInt(searchParams.get("offset") ?? "0", 10);

    let query: string;
    let params: (string | number)[];

    if (collection) {
      query = `
        SELECT id, collection, label, data, created_at, updated_at
        FROM store
        WHERE collection = $1
        ORDER BY created_at DESC
        LIMIT $2 OFFSET $3
      `;
      params = [collection, limit, offset];
    } else {
      query = `
        SELECT id, collection, label, data, created_at, updated_at
        FROM store
        ORDER BY created_at DESC
        LIMIT $1 OFFSET $2
      `;
      params = [limit, offset];
    }

    const result = await pool.query(query, params);

    return NextResponse.json({
      success: true,
      count: result.rows.length,
      records: result.rows,
    });
  } catch (err: any) {
    console.error("[store GET]", err?.message ?? err);
    return NextResponse.json(
      { success: false, message: "Internal Server Error", error: err?.message },
      { status: 500 }
    );
  }
}
