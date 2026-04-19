import { bybitService } from "./bybit.service.js";
import { cacheService } from "./cache.service.js";

export const collectorService = {
   /**
    * One iteration of data collection
    */
   async collectTicker(symbol: string) {
      try {
         // 1. Get the latest ticker from Bybit Service
         const ticker = await bybitService.getTicker(symbol);
         const price = parseFloat(ticker.lastPrice);

         if (!isNaN(price)) {
            // 2. Save to Redis via Cache Service
            await cacheService.savePrice(symbol, price);
            // console.log(`[Collector] ${symbol} price updated: ${price}`); 
         }
      } catch (error) {
         console.error(`[Collector Error] Failed to fetch ${symbol}:`, error);
      }
   },

   /**
    * Start the background data collection loop
    */
   start(intervalMs: number = 10000) {
      console.log(`📈 Data collection started (interval: ${intervalMs / 1000}s)`);

      // Start the infinite loop
      setInterval(() => {
         this.collectTicker("BTCUSDT");
      }, intervalMs);
   }
};