import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { requireServerEnv } from "../env";
import * as schema from "./schema";

const queryClient = postgres(requireServerEnv("DATABASE_URL"), {
  max: 1,
  prepare: false,
});

export const db = drizzle(queryClient, { schema });
