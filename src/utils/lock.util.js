import { redisClient } from "../config/redis.js";
import { v4 as uuidv4 } from "uuid";

export const acquireLock = async (key, ttl = 10) => {
  const token = uuidv4();
  const result = await redisClient.set(key, token, {
    NX: true,
    EX: ttl,
  });

  if (!result) return null;
  return token;
};

export const releaseLock = async (key, token) => {
  const value = await redisClient.get(key);
  if (value === token) {
    await redisClient.del(key);
  }
};