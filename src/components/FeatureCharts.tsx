import React from 'react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

// Disease Detection Chart - Accuracy over time
export const DiseaseDetectionChart = () => {
  const data = [
    { month: 'Jan', accuracy: 89, detections: 1200 },
    { month: 'Feb', accuracy: 91, detections: 1350 },
    { month: 'Mar', accuracy: 92, detections: 1420 },
    { month: 'Apr', accuracy: 93, detections: 1580 },
    { month: 'May', accuracy: 94, detections: 1650 },
    { month: 'Jun', accuracy: 94, detections: 1720 }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">AI Accuracy Trend</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Line 
            type="monotone" 
            dataKey="accuracy" 
            stroke="#22C55E" 
            strokeWidth={3}
            dot={{ fill: '#22C55E', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: '#22C55E', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex justify-between items-center mt-4 text-sm text-muted-foreground">
        <span>Current: 94% accuracy</span>
        <span>17.2K detections</span>
      </div>
    </div>
  );
};

// Government Schemes Chart - Scheme distribution
export const GovernmentSchemesChart = () => {
  const data = [
    { name: 'PM-KISAN', value: 35, color: '#22C55E' },
    { name: 'Crop Insurance', value: 25, color: '#14B8A6' },
    { name: 'Soil Health', value: 20, color: '#F97316' },
    { name: 'Others', value: 20, color: '#8B5CF6' }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">Popular Schemes</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className="text-muted-foreground">{item.name}: {item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Market Analysis Chart - Price trends
export const MarketAnalysisChart = () => {
  const data = [
    { crop: 'Wheat', current: 2150, previous: 2050, change: 4.9 },
    { crop: 'Rice', current: 1980, previous: 1950, change: 1.5 },
    { crop: 'Cotton', current: 5800, previous: 6000, change: -3.3 },
    { crop: 'Sugarcane', current: 3200, previous: 3100, change: 3.2 }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">Live Market Prices</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="crop" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Bar dataKey="current" fill="#F97316" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-muted-foreground">{item.crop}</span>
            <span className={`font-medium ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {item.change > 0 ? '+' : ''}{item.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Water Calculator Chart - Water savings
export const WaterCalculatorChart = () => {
  const data = [
    { month: 'Jan', traditional: 500, optimized: 350, savings: 30 },
    { month: 'Feb', traditional: 520, optimized: 364, savings: 30 },
    { month: 'Mar', traditional: 480, optimized: 336, savings: 30 },
    { month: 'Apr', traditional: 600, optimized: 420, savings: 30 },
    { month: 'May', traditional: 650, optimized: 455, savings: 30 },
    { month: 'Jun', traditional: 700, optimized: 490, savings: 30 }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">Water Usage Optimization</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Area 
            type="monotone" 
            dataKey="traditional" 
            stackId="1" 
            stroke="#ef4444" 
            fill="#ef4444" 
            fillOpacity={0.3}
          />
          <Area 
            type="monotone" 
            dataKey="optimized" 
            stackId="2" 
            stroke="#22C55E" 
            fill="#22C55E" 
            fillOpacity={0.6}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex justify-between items-center mt-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-muted-foreground">Traditional</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-muted-foreground">Optimized</span>
        </div>
        <span className="font-semibold text-green-600">30% Savings</span>
      </div>
    </div>
  );
};
