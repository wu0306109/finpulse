import { StockSymbolRepository } from '@/application/ports';

export function useMockStockSymbolRepository(): StockSymbolRepository {
  return {
    getAllSymbols: async () => {
      return [
        {
          id: '0050',
          name: '元大台灣50',
        },
        {
          id: '0056',
          name: '元大高股息',
        },
        {
          id: 'VOO',
          name: 'Vanguard S&P 500 ETF',
        },
        {
          id: 'VT',
          name: 'Vanguard Total World Stock ETF',
        },
      ];
    },
  };
}
