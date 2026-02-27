import { config } from "dotenv"
import { z } from "zod"

config()

export const envSchema = z.object({
  SFCC_INSTANCE_URL: z.string().url().default("https://demo-instance.demandware.net"),
  SFCC_SITE_ID: z.string().default("RefArch"),
  SFCC_CLIENT_ID: z.string().default("test_client_id"),
  SFCC_CLIENT_SECRET: z.string().default("test_client_secret"),
  SFCC_VERSION: z.string().default("v1"),
  SFCC_BM_USER_ID: z.string().default("test_user"),
  SFCC_BM_USER_SECURITY_TOKEN: z.string().default("test_token"),
})

export const env = envSchema.parse(process.env)