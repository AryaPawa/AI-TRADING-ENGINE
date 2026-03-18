import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { streamText } from 'ai';
import { z } from 'zod';
import { PROMPT } from './prompt';
import { SUPPORTED_ACCOUNTS, type Account } from './supported_accounts';
import { getIndicators } from './stock_data';
import { getOpenPositions } from './openPositions';
import { MARKETS } from './markets';
import { createPosition } from './createPositions';
import { cancelAllOrders } from './cancelOrder';


export const invokeAgent = async (account: Account) => {
  const openrouter = createOpenRouter({
    apiKey: process.env['OPENROUTER_API__KEY'] ?? '',
  });

const intradayIndicators = await getIndicators("5m" , 0);
const longTermIndicators = await getIndicators("4h" , 0);

const openPositions = await getOpenPositions(account.apiKey);

  const response = streamText({
    model: openrouter(account.modelName),
    prompt: PROMPT.replace("{{INVOKATION_TIMES}}", "0")
        .replace("{{OPEN _POSITIONS}}", openPositions?.map((position) => `${position.symbol} ${position.position} ${position.sign}`).join(", ") ?? "")
        .replace("{{PORTFOLIO_VALUE}}", "$10")
        .replace("{{INTRADAY_POSITIONS}}", intradayIndicators.midPrices.join(", "))
        .replace("{{LONG_TERM_POSITIONS}}", longTermIndicators.midPrices.join(", ")),
    tools: {
      createPosition: {
        description: 'Open a position in the given market',
        inputSchema: z.object({
          symbol: z.enum(Object.keys(MARKETS)).describe('The symbol to open position at'),
          side: z.enum(["LONG", "SHORT"]),
          quantity: z.number().describe('The quantity of the position to open.'),
         

        }),
        execute: async ({ symbol,side, quantity, }) => {
          await createPosition(account , symbol , side , quantity);
         console.log(`Positin opened successfully for ${quantity} ${symbol}`);
          return `Position opened successfully  ${quantity} ${symbol}`;
        },
      },
       closeAllPosition: {
        description: 'Close all the currently open positions',
        inputSchema: z.object({}),
        execute: async () => {
         await cancelAllOrders(account);
        console.log(`All positions closed successfully`);
          return `All positions closed successfully`;
    },
  }, 
}, 
});

  await response.consumeStream();
  console.log(await response.text);
  return response.text;
};

invokeAgent(SUPPORTED_ACCOUNTS[0]);



