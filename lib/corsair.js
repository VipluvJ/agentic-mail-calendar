import { Pool } from "pg";
import { createCorsair } from "corsair";
import { gmail } from "@corsair-dev/gmail";
import { googlecalendar } from "@corsair-dev/googlecalendar";

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const corsair = createCorsair({
  database: db,
  kek: process.env.CORSAIR_KEK,
  plugins: [gmail(), googlecalendar()],
  multiTenancy: true,
});
