import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const Stats = () => {
   
    const timeline = useMemo(() => {
        return JSON.parse(localStorage.getItem("timeline")) || [];
    }, []);

   
    const data = useMemo(() => {
        const counts = timeline.reduce((acc, item) => {
            acc[item.type] = (acc[item.type] || 0) + 1;
            return acc;
        }, { Call: 0, Text: 0, Video: 0 });

        return [
            { name: 'Call', value: counts.Call, color: '#1a4332' },  
            { name: 'Text', value: counts.Text, color: '#8b5cf6' },   
            { name: 'Video', value: counts.Video, color: '#22c55e' }  
        ];
    }, [timeline]);

    return (
        <div className="max-w-4xl mb-5 mx-auto mt-5 p-8 bg-white border rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a2b23] mb-2">Friendship Analytics</h2>
            <p className="text-sm text-green-800 font-medium mb-8">By Interaction Type</p>

            <div className="h-[300px] w-full flex justify-center items-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}  
                            outerRadius={100}
                            paddingAngle={8}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        
                        
                        <Legend 
                            verticalAlign="bottom" 
                            align="center" 
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => <span className="text-xs text-gray-600">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            
            {timeline.length === 0 && (
                <p className="text-center text-gray-400 text-sm mt-4">No interaction data available yet.</p>
            )}
        </div>
    );
};

export default Stats;