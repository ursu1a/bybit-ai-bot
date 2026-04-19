import { RestClientV5, CategoryV5 } from "bybit-api";
import { config } from "../config.js";

// Bybit API Client
const client = new RestClientV5({
   key: config.bybit.apiKey,
   secret: config.bybit.apiSecret,
   testnet: config.bybit.useTestnet,
});

export const bybitService = {
   /**
    * Get wallet balance for a specific coin (default is USDT)
    * @param coin 
    * @returns 
    */
   async getWalletBalance(coin: string = 'USDT') {
      try {
         const response = await client.getWalletBalance({
            accountType: 'UNIFIED',
            coin: coin,
         });

         if (response.retCode !== 0) throw new Error(response.retMsg);

         return response.result.list[0];
      } catch (error) {
         console.error("Bybit Balance Error:", error);
         throw error;
      }
   },

   /**
    * Place a market order
    */
   async placeMarketOrder(symbol: string, side: 'Buy' | 'Sell', qty: string) {
      try {
         const response = await client.submitOrder({
            category: 'linear' as CategoryV5, // Для фьючерсов, или 'spot' для спота
            symbol: symbol.toUpperCase(),
            side: side,
            orderType: 'Market',
            qty: qty,
         });

         if (response.retCode !== 0) throw new Error(response.retMsg);

         return response.result;
      } catch (error) {
         console.error("Bybit Order Error:", error);
         throw error;
      }
   },

   /**
    * Get ticker information for a specific symbol
    */
   async getTicker(symbol: string) {
      const response = await client.getTickers({
         category: 'linear',
         symbol: symbol.toUpperCase(),
      });
      return response.result.list[0];
   }
};