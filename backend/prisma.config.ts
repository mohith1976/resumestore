import { defineConfig } from "prisma/config";
import * as dotenv from 'dotenv';
import * as path from 'path';

// 1. Load the ROOT .env file (Go up one level)
dotenv.config({ path: path.join(__dirname, '../.env') });

// 2. Construct the URL dynamically using variables from root .env
const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } = process.env;
const dbUrl = `postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?schema=public`;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // 3. Pass the constructed URL here
    url: dbUrl,
  },
});