import { betterAuth } from 'better-auth'
import { pool } from '@/lib/db'

export const auth = betterAuth({
  database: pool,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  trustedOrigins: [
    // Desenvolvimento local
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:5173',
    // V0 Runtime (servidor do v0)
    ...(process.env.V0_RUNTIME_URL
      ? [
          process.env.V0_RUNTIME_URL,
          // Remover protocol para match com variações
          process.env.V0_RUNTIME_URL.replace(/^https?:\/\//, ''),
        ]
      : []),
    // V0 Sandbox iframes (*.v0.app)
    'https://*.v0.app',
    'http://*.v0.app',
    // V0 Preview/Runtime (*.vusercontent.net) - onde o preview realmente roda
    'https://*.vusercontent.net',
    'http://*.vusercontent.net',
    // Vercel Preview deployments (subdomínios dinâmicos *.vercel.app)
    'https://*.vercel.app',
    // Vercel Preview/Production
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
      : []),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  ...(process.env.NODE_ENV === 'development'
    ? {
        advanced: {
          // In dev (v0 preview iframe), force cross-site cookies so the
          // session cookie is stored by the browser.
          defaultCookieAttributes: {
            sameSite: 'none' as const,
            secure: true,
          },
        },
      }
    : {}),
})
