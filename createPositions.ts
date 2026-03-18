import { NonceManagerType } from "./lighter-sdk-ts/nonce_manager";
import { SignerClient } from "./lighter-sdk-ts/signer";
import type { Account } from "./supported_accounts";
import { MARKETS } from "./markets";
import { BASE_URL } from "./config";
import { CandlestickApi, IsomorphicFetchHttpLibrary, ServerConfiguration } from "./lighter-sdk-ts/generated";


const ACCOUNT_INDEX = 283587
const API_KEY_INDEX = 2 // Api Key index, create yours from https://app.lighter.xyz/apikeys

export async function createPosition(account: Account, symbol: string, side: "LONG" | "SHORT", quantity: number,) {
    const client = await SignerClient.create({
        url: BASE_URL,
        privateKey: account.apiKey,
        apiKeyIndex: API_KEY_INDEX,
        accountIndex: ACCOUNT_INDEX,
        nonceManagementType: NonceManagerType.OPTIMISTIC
    });
    


    // creates a limit order to buy 1.0 SOL at 170000 (170 USDC)
    const market = MARKETS[symbol as keyof typeof MARKETS]
    const candleStickApi = new CandlestickApi({
        baseServer : new ServerConfiguration<{ }>(BASE_URL, { }),
        httpApi: new IsomorphicFetchHttpLibrary(),
        middleware: [],
        authMethods: {}
    });
   const candleStickData = await candleStickApi.candlesticks(market.marketId, '1m', Date.now() - 1000 * 60 * 5, Date.now(), 1, false);
   const latestPrice = candleStickData.candlesticks[candleStickData.candlesticks.length - 1]?.close;
   if (!latestPrice) {
    throw new Error('No latest price found');
   } 
    const response = await client.createOrder({
        marketIndex:market.marketId,
        clientOrderIndex:market.clientOrderIndex,
        baseAmount: quantity * market.qtyDecimals ,
        price: (side == "LONG" ? latestPrice * 1.01 : latestPrice * 0.99) * market.priceDecimals,
        isAsk: side === "LONG" ? false : true,
        orderType: SignerClient.ORDER_TYPE_LIMIT,
        timeInForce: SignerClient.ORDER_TIME_IN_FORCE_GOOD_TILL_TIME,
        reduceOnly: 0,
        triggerPrice: SignerClient.NIL_TRIGGER_PRICE,
        orderExpiry: SignerClient.DEFAULT_28_DAY_ORDER_EXPIRY,
    });
}


