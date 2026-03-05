import { seats } from "./booking.model.js";
import { acquireLock, releaseLock } from "../../utils/lock.util.js";

export const bookSeatService = async (seatId) => {
  const lockKey = `lock:seat:${seatId}`;
  const token = await acquireLock(lockKey, 10);

  if (!token) {
    return { status: 423, message: "Seat is locked by another user" };
  }

  try {
    if (!seats[seatId]) {
      return { status: 404, message: "Seat not found" };
    }

    if (seats[seatId] === "booked") {
      return { status: 400, message: "Seat already booked" };
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    seats[seatId] = "booked";
    return { status: 200, message: "Seat booked successfully" };

  } finally {
    await releaseLock(lockKey, token);
  }
};