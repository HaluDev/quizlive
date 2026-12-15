import "dotenv/config"

interface EnvConfig {
    PORT: number;
    DATABASE_URL: string;
    REDIS_URL: string;
    SMTP_HOST: string;
    SMTP_PORT: number;
    CLIENT_URL: string;
}

const getEnv = (key: string, defaultValue?: string): string => {
    const value = process.env[key] ?? defaultValue

    if (!value) {
        throw new Error(`Thiếu biến môi trường bắt buộc: ${key}`)
    }

    return value
}

export const env: EnvConfig = {
    PORT: Number(getEnv("PORT", "3000")),
    DATABASE_URL: getEnv("DATABASE_URL"),
    REDIS_URL: getEnv("REDIS_URL"),
    SMTP_HOST: getEnv("SMTP_HOST"),
    SMTP_PORT: Number(getEnv("SMTP_PORT")),
    CLIENT_URL: getEnv("CLIENT_URL", "http://localhost:5173")
}