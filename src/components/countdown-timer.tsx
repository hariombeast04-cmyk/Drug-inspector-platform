'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

interface CountdownTimerProps {
  totalSeconds: number;
  onTimeUp: () => void;
  isActive?: boolean;
}

export function CountdownTimer({
  totalSeconds,
  onTimeUp,
  isActive = true,
}: CountdownTimerProps) {
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds);
  const [isWarning, setIsWarning] = useState(false);
  const [isCritical, setIsCritical] = useState(false);

  useEffect(() => {
    if (!isActive || remainingSeconds <= 0) return;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          onTimeUp();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, remainingSeconds, onTimeUp]);

  // Update warning states
  useEffect(() => {
    setIsCritical(remainingSeconds <= 60);
    setIsWarning(remainingSeconds <= 300 && remainingSeconds > 60);
  }, [remainingSeconds]);

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  const getTimerColor = () => {
    if (isCritical) return 'from-destructive/20 to-destructive/10';
    if (isWarning) return 'from-yellow-100 to-yellow-50 dark:from-yellow-900/20 dark:to-yellow-900/10';
    return 'from-accent/20 to-accent/10';
  };

  const getTextColor = () => {
    if (isCritical) return 'text-destructive';
    if (isWarning) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-accent';
  };

  return (
    <motion.div
      className={`rounded-lg bg-gradient-to-r ${getTimerColor()} border-2 ${
        isCritical ? 'border-destructive/50' : isWarning ? 'border-yellow-200 dark:border-yellow-900/30' : 'border-accent/50'
      } p-4 flex items-center justify-between transition-all duration-300`}
      animate={isCritical ? { scale: [1, 1.02, 1] } : {}}
      transition={isCritical ? { duration: 1, repeat: Infinity } : {}}
    >
      <div className="flex items-center gap-3">
        {isCritical && <AlertCircle className="w-5 h-5 text-destructive" />}
        <span className="text-sm font-semibold text-foreground">
          {isCritical ? 'Time Running Out!' : isWarning ? 'Time Limit Warning' : 'Time Remaining'}
        </span>
      </div>

      <div className={`font-mono font-bold text-2xl ${getTextColor()} tracking-wider`}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      {/* Progress indicator */}
      <div className="w-24 h-2 bg-background rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${
            isCritical
              ? 'bg-destructive'
              : isWarning
                ? 'bg-yellow-500 dark:bg-yellow-400'
                : 'bg-accent'
          }`}
          initial={{ width: '100%' }}
          animate={{ width: `${(remainingSeconds / totalSeconds) * 100}%` }}
          transition={{ duration: 1, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}
