"use client";
import {
  Legend,
  Line,
  Tooltip,
  XAxis,
  YAxis,
  LineChart as RechartsLine,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function LineChart() {
  // data 정의
  const data = [
    { month: "1월", "2024년 매출": 12, "2023년 매출": 8 },
    { month: "2월", "2024년 매출": 19, "2023년 매출": 11 },
    { month: "3월", "2024년 매출": 3, "2023년 매출": 7 },
    { month: "4월", "2024년 매출": 5, "2023년 매출": 9 },
    { month: "5월", "2024년 매출": 2, "2023년 매출": 6 },
    { month: "6월", "2024년 매출": 3, "2023년 매출": 8 },
  ];

  // const data = {
  //   labels: ["1월", "2월", "3월", "4월", "5월", "6월"], // x축 레이블
  //   datasets: [
  //     {
  //       label: "2024년 매출", // 데이터셋 이름
  //       data: [12, 19, 3, 5, 2, 3], // 실제 데이터
  //       borderColor: "rgb(75, 192, 192)", // 선 색상
  //       backgroundColor: "rgba(75, 192, 192, 0.1)", // 영역 배경색
  //       tension: 0.1, // 선의 곡률 (0: 직선, 1: 부드러운 곡선)
  //     },
  //     {
  //       label: "2023년 매출",
  //       data: [8, 11, 7, 9, 6, 8],
  //       borderColor: "rgb(255, 99, 132)",
  //       backgroundColor: "rgba(255, 99, 132, 0.2)",
  //       tension: 0.1,
  //     },
  //   ],
  // };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        1. Line Chart - 월별 매출 추이
      </h2>
      <div className="h-[400px]">
        {/* LineChart as RechartsLine: 선 차트를 그려주는 컴포넌트 */}
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLine data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            {/* 첫번째 라인 */}
            <Line
              dataKey="2024년 매출"
              type="monotone"
              stroke="rgb(75, 192, 192)"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />

            {/* 두번ㄴ째 라인 */}
            <Line
              dataKey="2023년 매출"
              type="monotone"
              stroke="rgb(255, 99, 132)"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />

            <Tooltip />
            <Legend verticalAlign="top" align="right" height={50} />
            <CartesianGrid strokeDasharray={"3 3"}></CartesianGrid>
          </RechartsLine>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
