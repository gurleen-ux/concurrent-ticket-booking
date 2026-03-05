import { createClient } from "redis";

export const redisClient = createClient({
  url: "redis://localhost:6379",
});

export const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("✅ Connected to Redis");
  } catch (error) {
    console.error("Redis Connection Error:", error);
  }
};