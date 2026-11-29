import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

/** SQL is case-insensitive: register every word in upper and lower case. */
const both = (list: string): string[] => words(list).flatMap((w) => [w, w.toLowerCase()]);

export const sql: LanguageDefinition = {
  id: "sql",
  name: "SQL",
  extension: "sql",
  rules: [
    rules.whitespace,
    rules.lineComment("--"),
    rules.blockComment,
    { pattern: /'(?:''|[^'])*'?/, type: "string" },
    { pattern: /"(?:""|[^"])*"?|`[^`]*`?|\[[^\]\n]*\]/, type: "property" },
    { pattern: /[@:$][A-Za-z_]\w*|\?/, type: "property" },
    { pattern: /(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/, type: "number" },
    { pattern: /[A-Za-z_][\w$]*/, type: "identifier" },
    { pattern: /<>|!=|<=|>=|::|\|\||[+\-*/%=<>]/, type: "operator" },
    { pattern: /[(),;.]/, type: "punctuation" },
  ],
  keywords: both(`
    SELECT FROM WHERE AND OR NOT IN IS LIKE ILIKE BETWEEN EXISTS AS ON JOIN INNER LEFT
    RIGHT FULL OUTER CROSS GROUP BY ORDER HAVING LIMIT OFFSET UNION ALL DISTINCT
    INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE VIEW INDEX DROP ALTER ADD COLUMN
    PRIMARY KEY FOREIGN REFERENCES UNIQUE DEFAULT CHECK CONSTRAINT IF CASE WHEN THEN
    ELSE END WITH RECURSIVE RETURNING ASC DESC BEGIN COMMIT ROLLBACK TRANSACTION
    GRANT REVOKE OVER PARTITION CASCADE TRUNCATE USING
  `),
  constants: both("NULL TRUE FALSE"),
  types: both(`
    INT INTEGER BIGINT SMALLINT SERIAL BIGSERIAL DECIMAL NUMERIC REAL FLOAT DOUBLE
    BOOLEAN CHAR VARCHAR TEXT DATE TIME TIMESTAMP TIMESTAMPTZ INTERVAL JSON JSONB UUID BLOB
  `),
  builtins: both("COUNT SUM AVG MIN MAX COALESCE NOW CAST ROUND LOWER UPPER LENGTH ROW_NUMBER RANK"),
  sample: `-- Top customers by revenue in the last 30 days
WITH recent_orders AS (
  SELECT customer_id, SUM(total) AS revenue, COUNT(*) AS orders
  FROM orders
  WHERE created_at >= NOW() - INTERVAL '30 days'
    AND status <> 'cancelled'
  GROUP BY customer_id
)
SELECT
  c.name,
  r.orders,
  ROUND(r.revenue, 2) AS revenue,
  RANK() OVER (ORDER BY r.revenue DESC) AS position
FROM recent_orders r
JOIN customers c ON c.id = r.customer_id
WHERE r.revenue > 100
ORDER BY revenue DESC
LIMIT 10;`,
};
