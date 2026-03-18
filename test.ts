// test.ts
import { 
    CandlestickApi, 
    IsomorphicFetchHttpLibrary, 
    ServerConfiguration 
} from "./lighter-sdk-ts/generated";

const BASE_URL = "https://mainnet.zklighter.elliot.ai";
const SOL_MARKET_ID = 2;

async function testAPI() {
    console.log("🔍 Testing API connection...");
    
    try {
        const api = new CandlestickApi({
            baseServer: new ServerConfiguration<{}>(BASE_URL, {}),
            httpApi: new IsomorphicFetchHttpLibrary(),
            middleware: [],
            authMethods: {}
        });
        
        console.log("📡 Fetching candles from API...");
        
        const startTime = Date.now() - (1000 * 60 * 60); // 1 hour ago
        const endTime = Date.now();
        
        const result = await api.candlesticks(
            SOL_MARKET_ID,
            '5m',
            startTime,
            endTime,
            10,
            false
        );
        
        console.log("✅ API call successful!");
        console.log(`📊 Received ${result.candlesticks.length} candles`);
        console.log("\nFirst candle:", result.candlesticks[0]);
        console.log("\nLast candle:", result.candlesticks[result.candlesticks.length - 1]);
        
    } catch (error) {
        console.error("❌ API Error:", error);
        if (error instanceof Error) {
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);
        }
    }
}

// Run the test
await testAPI();
console.log("\n✨ Test complete!");