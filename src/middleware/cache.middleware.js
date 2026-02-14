import redisClient from "../config/redis.js";

export const cache = (keyPrefix) => {
  return async (req, res, next) => {
    const key = `${keyPrefix}:${req.originalUrl}`;

    const cachedData = await redisClient.get(key);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    res.sendResponse = res.json;
    res.json = async (body) => {
      await redisClient.setEx(key, 60, JSON.stringify(body)); // 60 seconds
      res.sendResponse(body);
    };

    next();
  };
};
