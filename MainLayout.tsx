import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';

interface AttendanceChartProps {
  data: {
    attended: number;
    noShow: number;
    cancelled: number;
  };
}

const AttendanceChart: React.FC<AttendanceChartProps> = ({ data }) => {
  const chartData = [
    { name: 'حضور', value: data.attended, color: '#10B981' },
    { name: 'غياب', value: data.noShow, color: '#EF4444' },
    { name: 'إلغاء', value: data.cancelled, color: '#FACC15' },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const total = chartData.reduce((sum, d) => sum + d.value, 0);
      const percentage = ((item.value / total) * 100).toFixed(1);
      
      return (
        <div className="bg-white p-4 rounded-xl shadow-lg border border-neutral-200">
          <p className="font-medium text-neutral-900 mb-1">{item.name}</p>
          <p className="text-sm text-neutral-600">
            العدد: <span className="font-bold">{item.value}</span>
          </p>
          <p className="text-sm text-neutral-600">
            النسبة: <span className="font-bold">{percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-neutral-600">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full h-[280px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default AttendanceChart;
