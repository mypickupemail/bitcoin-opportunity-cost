import React from 'react';
import { motion } from 'framer-motion';
import { Car, Home, GraduationCap, Watch, Plane, Trophy, Crown, Rocket } from 'lucide-react';

interface MilestonesProps {
    opportunityCost: number;
}

const MILESTONES = [
    { price: 10000, label: "A nice vacation", icon: Plane },
    { price: 15000, label: "A Rolex watch", icon: Watch },
    { price: 50000, label: "A luxury car", icon: Car },
    { price: 150000, label: "A child's college tuition", icon: GraduationCap },
    { price: 250000, label: "A Lamborghini", icon: Trophy },
    { price: 500000, label: "A 3/2 House", icon: Home },
    { price: 1000000, label: "Financial Freedom", icon: Crown },
    { price: 5000000, label: "Generational Wealth", icon: Rocket },
];

export const Milestones: React.FC<MilestonesProps> = ({ opportunityCost }) => {
    // Find the highest milestone reached
    const reachedMilestones = MILESTONES.filter(m => opportunityCost >= m.price);

    if (reachedMilestones.length === 0) return null;

    const highestMilestone = reachedMilestones[reachedMilestones.length - 1];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center space-y-6"
        >
            <div className="inline-block">
                <p className="text-red-400 uppercase tracking-widest text-sm font-bold border-b border-red-500/30 pb-1">
                    Gone Forever
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
                {reachedMilestones.slice(-3).map((milestone, index) => {
                    const Icon = milestone.icon;
                    const isHighest = milestone === highestMilestone;

                    return (
                        <motion.div
                            key={milestone.label}
                            initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
                            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                            transition={{ delay: index * 0.1 }}
                            className={`
                 relative group flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all overflow-hidden
                 ${isHighest
                                    ? 'bg-red-900/10 border-red-500/30 shadow-lg shadow-red-900/20'
                                    : 'bg-dark-card/30 border-white/5 opacity-50'}
               `}
                        >
                            {/* "Lost" Overlay Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-red-900/20 pointer-events-none" />

                            <div className={`p-4 rounded-full relative z-10 ${isHighest ? 'bg-red-500/10 text-red-400' : 'bg-gray-800/50 text-gray-600'}`}>
                                <Icon className="w-8 h-8" />
                                {/* Slash effect */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                    <div className="w-full h-0.5 bg-current rotate-45 transform scale-125" />
                                </div>
                            </div>

                            <div className="relative z-10">
                                <p className={`font-medium ${isHighest ? 'text-red-200 line-through decoration-red-500/50' : 'text-gray-500 line-through'}`}>
                                    {milestone.label}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <p className="text-gray-500 text-sm max-w-md mx-auto italic">
                "The price of anything is the amount of life you exchange for it."
            </p>
        </motion.div>
    );
};
