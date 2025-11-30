import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, TrendingUp } from 'lucide-react';
import type { Item, CalculatorSettings } from '../types';

interface ItemCardProps {
    item: Item;
    settings: CalculatorSettings;
    onRemove: (id: number) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, settings, onRemove }) => {
    const futureValue = item.amount * Math.pow(1 + settings.growthRate / 100, settings.years);
    const multiplier = futureValue / item.amount;

    const formatCurrency = (num: number) => {
        if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
        if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
        return `$${num.toFixed(2)}`;
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-card rounded-xl p-4 flex items-center justify-between group hover:border-bitcoin-500/50 transition-colors"
        >
            <div className="flex-1">
                <h3 className="font-medium text-white text-lg">{item.name}</h3>
                <div className="flex items-center gap-3 mt-1">
                    <span className="text-gray-400 font-mono">${item.amount.toFixed(2)}</span>
                    <TrendingUp className="w-4 h-4 text-bitcoin-500" />
                    <span className="text-bitcoin-400 font-bold font-mono text-lg">
                        {formatCurrency(futureValue)}
                    </span>
                    <span className="text-xs text-gray-500 bg-dark-bg px-2 py-0.5 rounded-full border border-dark-border">
                        {multiplier.toFixed(1)}x
                    </span>
                </div>
            </div>
            <button
                onClick={() => onRemove(item.id)}
                className="text-gray-500 hover:text-red-400 transition-colors p-2 opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Remove item"
            >
                <Trash2 className="w-5 h-5" />
            </button>
        </motion.div>
    );
};
