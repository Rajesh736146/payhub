import pool from "./db";

export async function getApplication(applicationName: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM applications
    WHERE application_name = $1
    LIMIT 1
    `,
    [applicationName]
  );

  return result.rows[0] || null;
}