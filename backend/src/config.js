import 'dotenv/config';
const required = ['MONGODB_URI', 'JWT_SECRET'];
if (process.env.NODE_ENV === 'production') for (const key of required) if (!process.env[key]) throw new Error(`${key} is required in production`);
export const config = { env: process.env.NODE_ENV || 'development', port: Number(process.env.PORT || 8000), mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017', dbName: process.env.DATABASE_NAME || 'mypersonalca_public', jwtSecret: process.env.JWT_SECRET || 'development-only-change-me', accessExpires: process.env.JWT_ACCESS_EXPIRES || '15m', refreshDays: 30, frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173', timezone: process.env.APP_TIMEZONE || 'Asia/Kolkata', secureCookies: process.env.NODE_ENV === 'production' };
