import { useStockSymbolRepository } from '@/app/adapters';
import { StockSymbol } from '@/app/domain';

interface GetAllStockSymbol {
  get(): Promise<StockSymbol[]>;
}

export function useGetAllStockSymbol(): GetAllStockSymbol {
  const repository = useStockSymbolRepository();

  return {
    get: async () => {
      return repository.getAllSymbols();
    },
  };
}
