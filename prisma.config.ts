// prisma.config.ts
import { defineConfig } from 'prisma/config';
import * as dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

export default defineConfig({
  datasources: {
    db: {
      provider: 'postgresql',
      url: process.env.DATABASE_URL, // The database URL is now handled here
      shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL, // The shadow DB URL is handled here
    },
  },
  generators: {
    client: {
      provider: 'prisma-client-js',
      binaryTargets: ['debian-openssl-1.1.x'], // You can adjust this based on your OS and architecture
    },
  },
});

