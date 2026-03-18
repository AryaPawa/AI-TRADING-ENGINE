import type { Candlestick, Candlesticks } from "./lighter-sdk-ts/generated";

export function getEma(prices: number[], period: number): number[] {
    const multiplier = 2 / (period + 1);
    const smaInterval = prices.length - period;
    if(prices.length < period){
        throw new Error("Not enough prices provided");
    
    }

    let sma = 0;
    for(let i =0; i < smaInterval;i++){
        sma += (prices[i] ?? 0);
    }

    sma /= period;

    const emas =[sma];
    for(let i =0; i < period; i++){
        const ema = (emas[emas.length - 1] ?? 0) * (1 -multiplier) + (prices[smaInterval + i] ?? 0) * multiplier;
        emas.push(ema);

    }
    return emas;
}

export function getMidPrices(candlesticks: Candlestick[]) {
   return candlesticks.map(({open,close}) => Number(((open + close )/ 2).toFixed(2)));
}

// MACD  EMA26 - EMA14
export function getMacd(prices: number[]) {

    const ema26 = getEma(prices, 26);
    let ema12 = getEma(prices, 12);

    ema12 = ema12.slice(-ema26.length);
    console.log(ema12.length, ema26.length);

   const macd = ema12.map((_, index) => (ema12[index] ?? 0) - (ema26[index] ?? 0));


   return macd;
}