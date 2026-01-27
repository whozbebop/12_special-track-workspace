import { ProcessedStock, RawStock } from "@/types";
import { cleanString, parseChangeRate, toNumberFromMixed } from "./formatters";

// 개별 주식 데이터 정제 -> 변환 
export const processStock = (raw: RawStock): ProcessedStock | null => {
  // 1) 이름 정제
  const name = cleanString(raw.name);
  if(!name || name.toUpperCase().includes('N/A')) // 이상치 => null 반환
    return null;

  // 2) 현재 주가(가격), 거래량 정제 
  const price = toNumberFromMixed(raw.currentPrice);
  const volume = toNumberFromMixed(raw.volume);
  if(Number.isNaN(price) || Number.isNaN(volume))
    return null;

  // 3) 등락률 정제
  const rate = parseChangeRate(raw.changeRate);
  const isRising = !Number.isNaN(rate) && rate > 0; // NaN이 아니고 양수일 경우 => true / 그게아니면 => false

  // 4) 최종 반환 
  return {
    id: name,
    name,
    price,
    volume,
    isRising
  }
}

export const processStockPipeline = (rawList: RawStock[]): ProcessedStock[] => {

  const processed = rawList            // [RawStock, RawStock, RawStock, ..]
    // 1단계: 각 Raw 데이터를 Clean 데이터로 변환 
    .map((item) => processStock(item)) // [ProcessedStock, null, ProcessedStock, ..]
    // 2단계: null(결측치/이상치) 제거 
    .filter((item) => item !== null);  // [ProcessedStock, ProcessedStock, ..]

  // 3단계: 중복 제거 (종목이름 기준)
  const stockNameSet = new Set<string>();
  const result: ProcessedStock[] = []; // 최종 결과(중복제거된) 리스트 

  processed.forEach((item) => {
    // Set에 해당 종목명이 없으면 (중복된게 없으면)
    if(!stockNameSet.has(item.name)){
      // => Set에 종목명 담기 + 최종결과배열에 해당 종목 추가 
      stockNameSet.add(item.name);
      result.push(item);
    }
  })

  return result;

}