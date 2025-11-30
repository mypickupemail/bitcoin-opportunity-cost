import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle } from 'lucide-react';
import type { Item, CalculatorSettings } from '../types';

interface SummaryProps {
    items: Item[];
    settings: CalculatorSettings;
}

export const Summary: React.FC<SummaryProps> = ({ items, settings }) => {
    const totalNow = items.reduce((sum, item) => sum + item.amount, 0);
    const totalFuture = items.reduce((sum, item) => {
        return sum + (item.amount * Math.pow(1 + settings.growthRate / 100, settings.years));
    }, 0);
    const opportunityCost = totalFuture - totalNow;

    const formatCurrency = (num: number) => {
        if (num >= 1000000000) return `$${(num / 1000000000).toFixed(2)}B`;
        if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
        if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
        return `$${num.toFixed(2)}`;
    };

    if (items.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-bitcoin-900/20 to-bitcoin-600/10 rounded-2xl p-6 border border-bitcoin-500/30 backdrop-blur-sm relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-bitcoin-500/20 blur-3xl rounded-full pointer-events-none" />

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
                <div className="text-center md:text-left">
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Total Spending Today</p>
                    <p className="text-3xl font-bold text-white font-mono">${totalNow.toFixed(2)}</p>
                </div>

                <div className="hidden md:flex flex-col items-center text-bitcoin-500">
                    <TrendingUp className="w-8 h-8 animate-pulse-slow" />
                    <div className="h-px w-24 bg-gradient-to-r from-transparent via-bitcoin-500/50 to-transparent mt-2" />
                </div>

                <div className="text-center md:text-right">
                    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">
                        Value in {settings.years} Years
                    </p>
                    <p className="text-4xl font-bold text-bitcoin-400 font-mono text-shadow-glow">
                        {formatCurrency(totalFuture)}
                    </p>
                </div>
            </div>

            <div className="mt-6 pt-6 border-t border-bitcoin-500/20 text-center">
                <div className="inline-flex items-center gap-2 bg-red-500/10 px-4 py-2 rounded-full border border-red-500/20">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <p className="text-red-200 text-sm">
                        You are giving up <span className="font-bold text-red-400">{formatCurrency(opportunityCost)}</span> in potential wealth
                    </p>
                </div>
            </div>
        </motion.div>
    );
};
