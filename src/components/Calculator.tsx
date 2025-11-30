import React, { useState } from 'react';
import { Plus, Settings2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Item, CalculatorSettings } from '../types';
import { ItemCard } from './ItemCard';
import { Summary } from './Summary';
import { Milestones } from './Milestones';

export const Calculator: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [newItemName, setNewItemName] = useState('');
    const [newItemAmount, setNewItemAmount] = useState('');
    const [settings, setSettings] = useState<CalculatorSettings>({
        years: 21,
        growthRate: 21
    });
    const [showSettings, setShowSettings] = useState(false);

    const addItem = () => {
        if (newItemName.trim() && newItemAmount) {
            setItems([...items, {
                id: Date.now(),
                name: newItemName.trim(),
                amount: parseFloat(newItemAmount)
            }]);
            setNewItemName('');
            setNewItemAmount('');
        }
    };

    const removeItem = (id: number) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') addItem();
    };

    return (
        <div className="max-w-3xl mx-auto w-full space-y-8">
            {/* Settings Toggle */}
            <div className="flex justify-end">
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${showSettings
                        ? 'bg-bitcoin-500/20 text-bitcoin-400 border border-bitcoin-500/50'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <Settings2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Configuration</span>
                </button>
            </div>

            {/* Settings Panel */}
            <AnimatePresence>
                {showSettings && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="glass-card rounded-xl p-6 border-bitcoin-500/20">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2 font-medium">Time Horizon (Years)</label>
                                    <input
                                        type="number"
                                        value={settings.years}
                                        onChange={(e) => setSettings({ ...settings, years: Math.max(1, parseInt(e.target.value) || 1) })}
                                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-bitcoin-500 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2 font-medium">Annual Growth Rate (%)</label>
                                    <input
                                        type="number"
                                        value={settings.growthRate}
                                        onChange={(e) => setSettings({ ...settings, growthRate: Math.max(0, parseFloat(e.target.value) || 0) })}
                                        className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-bitcoin-500 transition-colors"
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-4 text-center font-mono">
                                Compound Multiplier: {Math.pow(1 + settings.growthRate / 100, settings.years).toFixed(2)}x
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Input Area */}
            <div className="glass-card rounded-2xl p-2 md:p-3 flex flex-col md:flex-row gap-2 md:gap-3 shadow-2xl shadow-bitcoin-900/10">
                <input
                    type="text"
                    placeholder="What are you buying?"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 bg-transparent border-none rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:bg-white/5 transition-colors text-lg"
                />
                <div className="h-px md:h-auto w-full md:w-px bg-gray-800" />
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Cost ($)"
                        value={newItemAmount}
                        onChange={(e) => setNewItemAmount(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-40 bg-transparent border-none rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:bg-white/5 transition-colors text-lg font-mono"
                    />
                    <button
                        onClick={addItem}
                        disabled={!newItemName.trim() || !newItemAmount}
                        className="bg-bitcoin-500 hover:bg-bitcoin-400 disabled:opacity-50 disabled:hover:bg-bitcoin-500 text-white px-6 py-3 rounded-xl transition-all font-medium flex items-center gap-2 shadow-lg shadow-bitcoin-500/20"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="hidden md:inline">Add</span>
                    </button>
                </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
                <Summary items={items} settings={settings} />

                {items.length > 0 && (
                    <Milestones opportunityCost={items.reduce((sum, item) => {
                        return sum + (item.amount * Math.pow(1 + settings.growthRate / 100, settings.years));
                    }, 0) - items.reduce((sum, item) => sum + item.amount, 0)} />
                )}

                <div className="space-y-3">
                    <AnimatePresence mode='popLayout'>
                        {items.map(item => (
                            <ItemCard
                                key={item.id}
                                item={item}
                                settings={settings}
                                onRemove={removeItem}
                            />
                        ))}
                    </AnimatePresence>

                    {items.length === 0 && (
                        <div className="text-center py-20 opacity-30">
                            <p className="text-xl font-medium text-gray-400">Add an item to see the true cost</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
