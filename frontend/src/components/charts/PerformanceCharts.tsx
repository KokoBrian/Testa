import React from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

interface PerformanceData {
  term: string;
  average: number;
  subjects: {
    [key: string]: number;
  };
}

interface PerformanceChartsProps {
  data: PerformanceData[];
  currentTerm?: string;
}

export function PerformanceCharts({ data, currentTerm = 'Term 3' }: PerformanceChartsProps) {
  // Calculate overall trend
  const calculateTrend = () => {
    if (data.length < 2) return 'stable';
    const latest = data[data.length - 1].average;
    const previous = data[data.length - 2].average;
    return latest > previous ? 'up' : latest < previous ? 'down' : 'stable';
  };

  const trend = calculateTrend();
  const currentData = data.find(d => d.term === currentTerm) || data[data.length - 1];
  
  // Prepare subject performance data
  const subjectData = Object.entries(currentData.subjects).map(([subject, score]) => ({
    subject,
    score,
    percentage: (score / 100) * 100 // Assuming scores are out of 100
  }));

  // Colors for subjects
  const subjectColors = [
    '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
  ];

  // Line graph component
  const LineGraph = () => {
    const maxScore = Math.max(...data.map(d => d.average));
    const minScore = Math.min(...data.map(d => d.average));
    const range = maxScore - minScore || 20;
    const padding = range * 0.1;
    const chartHeight = 200;
    const chartWidth = 400;

    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * (chartWidth - 40) + 20;
      const y = chartHeight - 20 - ((item.average - minScore + padding) / (range + 2 * padding)) * (chartHeight - 40);
      return { x, y, value: item.average, term: item.term };
    });

    const pathData = points.map((point, index) => 
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Performance Trend</h3>
        <div
          className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
            trend === 'up'
              ? 'bg-green-100 text-green-700'
              : trend === 'down'
              ? 'bg-red-100 text-red-700'
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          {trend === 'up' ? (
            <TrendingUp className="h-4 w-4" />
          ) : trend === 'down' ? (
            <TrendingDown className="h-4 w-4" />
          ) : (
            <BarChart3 className="h-4 w-4" />
          )}
          <span className="capitalize">{trend}</span>
        </div>
      </div>

      {/* Responsive container for SVG */}
      <div className="relative w-full" style={{ paddingBottom: '50%', height: 0 }}>
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="absolute top-0 left-0 w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((value) => {
            const y =
              chartHeight -
              20 -
              ((value - minScore + padding) / (range + 2 * padding)) * (chartHeight - 40);
            return (
              <g key={value}>
                <line
                  x1={20}
                  y1={y}
                  x2={chartWidth - 20}
                  y2={y}
                  stroke="#E5E7EB"
                  strokeWidth={1}
                  strokeDasharray="2,2"
                />
                <text
                  x={10}
                  y={y + 4}
                  fontSize={10}
                  fill="#6B7280"
                  textAnchor="end"
                >
                  {value}%
                </text>
              </g>
            );
          })}

          {/* Line path */}
          <path
            d={pathData}
            fill="none"
            stroke="#3B82F6"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Gradient fill */}
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path
            d={`${pathData} L ${points[points.length - 1].x} ${chartHeight - 20} L ${points[0].x} ${
              chartHeight - 20
            } Z`}
            fill="url(#areaGradient)"
          />

          {/* Data points */}
          {points.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r={4}
                fill="#3B82F6"
                stroke="white"
                strokeWidth={2}
              />
              <text
                x={point.x}
                y={chartHeight - 5}
                fontSize={10}
                fill="#6B7280"
                textAnchor="middle"
              >
                {point.term}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {data.map((item, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg ${
              item.term === currentTerm ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
            }`}
          >
            <p className="text-sm font-medium text-gray-900">{item.term}</p>
            <p
              className={`text-lg font-bold ${
                item.term === currentTerm ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              {item.average}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = () => {
  const total = subjectData.reduce((sum, item) => sum + item.score, 0);
  let currentAngle = 0;
  const radius = 80;
  const centerX = 100;
  const centerY = 100;

  const slices = subjectData.map((item, index) => {
    const percentage = (item.score / total) * 100;
    const angle = (item.score / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;

    const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
    const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
    const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
    const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);

    const largeArcFlag = angle > 180 ? 1 : 0;

    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z',
    ].join(' ');

    currentAngle += angle;

    return {
      ...item,
      pathData,
      color: subjectColors[index % subjectColors.length],
      percentage: Math.round(percentage * 10) / 10,
    };
  });

  const totalAverage = Math.round(total / subjectData.length);

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance Distribution</h3>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between">
        <div className="relative w-full max-w-[200px] mx-auto md:mx-0">
          <svg
            width="100%"
            height={200}
            viewBox="0 0 200 200"
            className="transform -rotate-90"
            role="img"
            aria-label="Subject Performance Pie Chart"
          >
            {slices.map((slice, index) => (
              <path
                key={index}
                d={slice.pathData}
                fill={slice.color}
                stroke="white"
                strokeWidth={2}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{totalAverage}%</p>
              <p className="text-sm text-gray-600">Average</p>
            </div>
          </div>
        </div>

        <div className="flex-1 mt-6 md:mt-0 md:ml-6 space-y-2 w-full max-w-md">
          {slices.map((slice, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: slice.color }} />
                <span className="text-sm font-medium text-gray-900">{slice.subject}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-gray-900">{slice.score}%</span>
                <span className="text-xs text-gray-500 ml-1">({slice.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-green-600">
              {Math.max(...subjectData.map((s) => s.score))}%
            </p>
            <p className="text-xs text-gray-600">Highest</p>
          </div>
          <div>
            <p className="text-lg font-bold text-blue-600">{totalAverage}%</p>
            <p className="text-xs text-gray-600">Average</p>
          </div>
          <div>
            <p className="text-lg font-bold text-red-600">
              {Math.min(...subjectData.map((s) => s.score))}%
            </p>
            <p className="text-xs text-gray-600">Lowest</p>
          </div>
        </div>
      </div>
    </div>
  );
};

return (
  <div className="space-y-6">
    <LineGraph />
    <PieChart />
  </div>
);
}