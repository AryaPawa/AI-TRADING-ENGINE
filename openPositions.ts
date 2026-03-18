import { AccountApi, ApiKeyAuthentication, IsomorphicFetchHttpLibrary, OrderApi, ServerConfiguration } from "./lighter-sdk-ts/generated";

const BASE_URL = "https://mainnet.zklighter.elliot.ai"
import { ACCOUNT_INDEX } from "./config";




export async function getOpenPositions(apiKey: string) {
    const accountApi = new AccountApi({
        baseServer: new ServerConfiguration<{  }>(BASE_URL, {  }),
        httpApi: new IsomorphicFetchHttpLibrary(),
        middleware: [],
        authMethods: {
            apiKey: new ApiKeyAuthentication(API_KEY_PRIVATE_KEY)
        }
    });

    const currentOpenOrders = await accountApi.accountWithHttpInfo(
        'index',
        ACCOUNT_INDEX.toString()
    );

    
    return currentOpenOrders.data.accounts[0]?.positions.map((accountPosition) => ({
       symbol: accountPosition.symbol,
        position: accountPosition.position, 
        sign: accountPosition.sign == 1 ? "long" : "short", 
        unrealizedPnl: accountPosition.unrealizedPnl,
        realizedPnl: accountPosition.realizedPnl, 
        liquidationPrice: accountPosition.liquidationPrice

    }));
}


