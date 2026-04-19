import { createClient } from "redis";
import { config } from "../config.js";

const client = createClient({
   url: 'redis://redis:6379'
});

client.on("error", (err) => console.error("Redis Error", err));
await client.connect();

export const cacheService = {
   // Save price data with a timestamp in a Sorted Set    
   async savePrice(symbol: string, price: number) {
      const timestamp = Date.now();

      await client.zAdd(`prices:${symbol}`, {
         score: timestamp,
         value: JSON.stringify({ p: price, t: timestamp })
      });

      // Remove old data (e.g., older than 1 hour) to prevent Redis from growing too large
      const oneHourAgo = timestamp - (60 * 60 * 1000);
      await client.zRemRangeByScore(`prices:${symbol}`, 0, oneHourAgo);
   },

   // Retrieve price history for a symbol    
   async getPriceHistory(symbol: string) {
      const data = await client.zRange(`prices:${symbol}`, 0, -1);
      return data.map(item => JSON.parse(item));
   }
};