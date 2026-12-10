'use client';

import React from 'react';
import * as echarts from 'echarts';
import { useEffect, useRef } from 'react';
import { escapeVelocityMetrics } from '@/data/escape-velocity';

const RevenueTracker: React.FC = () => {
    const chartRef = useRef<HTMLDivElement>(null);
    const showChart =
        escapeVelocityMetrics.totalRevenue !== null ||
        escapeVelocityMetrics.revenueMonthly !== null;

    useEffect(() => {
        if (!showChart || !chartRef.current) return;
        const chart = echarts.init(chartRef.current);

        const option = {
            grid: {
                left: '15%',
                right: '15%',
                top: '20%',
                bottom: '20%',
            },
            title: {
                text: 'Revenue Tracker',
                textStyle: { color: '#fff' },
            },
            tooltip: {
                textStyle: { color: '#fff' },
                backgroundColor: 'rgba(30,30,30,0.95)',
            },
            xAxis: {
                type: 'category',
                data: [''],
                axisLabel: { color: '#fff' },
                axisLine: { lineStyle: { color: '#fff' } },
            },
            yAxis: {
                type: 'value',
                splitLine: { show: false },
                axisLabel: { color: '#fff' },
                axisLine: { lineStyle: { color: '#fff' } },
            },
            series: [
                {
                    name: 'Revenue',
                    type: 'line',
                    data: [escapeVelocityMetrics.totalRevenue ?? 0],
                    lineStyle: { width: 4, color: '#5470C6' },
                },
            ],
        };

        chart.setOption(option);
        const handleResize = () => chart.resize();
        window.addEventListener('resize', handleResize);
        return () => {
            chart.dispose();
            window.removeEventListener('resize', handleResize);
        };
    }, [showChart]);

    if (!showChart) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[200px] md:min-h-[280px] px-6 py-10 text-center">
                <p className="text-xl font-semibold text-[#46584b] mb-2">Revenue tracker</p>
                <p className="text-[#46584b]">Numbers coming soon</p>
                <p className="text-[#46584b] text-sm mt-2 max-w-md">
                    Robin will publish charts here after updating{' '}
                    <code className="text-[#46584b]">src/data/escape-velocity.ts</code>.
                </p>
            </div>
        );
    }

    return (
        <div
            ref={chartRef}
            className="w-full h-[250px] md:h-[400px]"
        />
    );
};

export default RevenueTracker;