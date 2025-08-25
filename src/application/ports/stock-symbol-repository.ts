import { StockSymbol } from '@/app/domain';

export interface StockSymbolRepository {
  getAllSymbols(): Promise<StockSymbol[]>;
}
