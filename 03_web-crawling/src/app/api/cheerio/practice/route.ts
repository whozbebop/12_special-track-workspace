// 실습. 네이버 뉴스 (IT/과학) 리스트 크롤링 

import * as cheerio from 'cheerio';
import { NextResponse } from 'next/server';

export async function GET() {

  try {

    // 1) html 가져오기 (fetch)
    const response = await fetch('https://news.naver.com/section/105');
    const fetchedHTML = await response.text();

    // 2) html 텍스트를 cheerio로 로드 
    const $ = cheerio.load(fetchedHTML);

    // 3) dom 분석을 통해 필요 데이터( {제목, 요약, 언론사}[] ) 추출 
    const newsList: {title: string, summary:string, press: string, dateTime: string}[] = [];
    $('.sa_item').each((index, element) => {
      const title = $(element).find('.sa_text_strong').text().trim();
      const summary = $(element).find('.sa_text_lede').text().trim();
      const press = $(element).find('.sa_text_press').text().trim();
      const dateTime = $(element).find('.sa_text_datetime').text().trim();
      newsList.push({title, summary, press, dateTime});
    })

    // 4) 응답
    return NextResponse.json({
      success: true,
      message: '네이버 IT/과학 뉴스 기사 크롤링 성공',
      count: newsList.length,
      data: newsList
    })

  }catch(error){
    return NextResponse.json({
      success: false,
      message: '네이버 뉴스 크롤링 중 오류 발생',
      error: error instanceof Error ? error.message : '알 수 없는 오류'
    }, { status: 500 })
  }


}