import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface DiceProps extends Omit<HTMLMotionProps<"div">, "onClick"> {
  value: number;
  skin?: string;
  locked?: boolean;
  rolling?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export const Dice: React.FC<DiceProps> = ({
  value,
  skin = 'dice_bone_standard',
  locked = false,
  rolling = false,
  size = 'md',
  onClick,
  className,
  ...props
}) => {
  const getSkinStyles = () => {
    switch (skin) {
      case 'dice_crimson_fire':
        return {
          bg: "bg-gradient-to-br from-red-800 via-red-950 to-black border-2 border-red-500 shadow-red-900/50 glow-red",
          dot: "bg-gradient-to-r from-amber-400 to-yellow-200 shadow-[0_0_8px_#f59e0b]"
        };
      case 'dice_void_purple':
        return {
          bg: "bg-gradient-to-br from-purple-900 via-indigo-950 to-black border-2 border-purple-400 shadow-purple-900/50 glow-purple",
          dot: "bg-gradient-to-r from-cyan-400 to-fuchsia-300 shadow-[0_0_8px_#c084fc]"
        };
      case 'dice_dragon_gold':
        return {
          bg: "bg-gradient-to-br from-yellow-300 via-amber-600 to-amber-900 border-2 border-yellow-200 shadow-amber-500/50 glow-amber",
          dot: "bg-stone-950 shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]"
        };
      case 'dice_emerald_serpent':
        return {
          bg: "bg-gradient-to-br from-emerald-800 via-emerald-950 to-black border-2 border-emerald-400 shadow-emerald-900/50",
          dot: "bg-gradient-to-r from-lime-300 to-emerald-200 shadow-[0_0_8px_#4ade80]"
        };
      case 'dice_bone_standard':
      default:
        return {
          bg: "bg-gradient-to-br from-stone-200 via-stone-300 to-stone-400 border-2 border-stone-400 shadow-stone-900/40",
          dot: "bg-stone-900 shadow-[inset_0_2px_2px_rgba(0,0,0,0.6)]"
        };
    }
  };

  const skinStyles = getSkinStyles();

  const sizeStyles = {
    sm: "w-10 h-10 rounded-lg p-1.5",
    md: "w-14 h-14 rounded-xl p-2",
    lg: "w-16 h-16 rounded-2xl p-2.5"
  };

  const dotSize = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-3.5 h-3.5"
  };

  const renderDots = () => {
    const dStyle = cn("rounded-full", dotSize[size], skinStyles.dot);
    const validValue = Math.max(1, Math.min(6, value));

    switch (validValue) {
      case 1:
        return <div className={dStyle} />;
      case 2:
        return (
          <>
            <div className={cn(dStyle, "self-start")} />
            <div className={cn(dStyle, "self-end")} />
          </>
        );
      case 3:
        return (
          <>
            <div className={cn(dStyle, "self-start")} />
            <div className={dStyle} />
            <div className={cn(dStyle, "self-end")} />
          </>
        );
      case 4:
        return (
          <>
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
          </>
        );
      case 5:
        return (
          <>
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
            <div className={dStyle} />
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
          </>
        );
      case 6:
        return (
          <>
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
            <div className="flex flex-col justify-between h-full">
              <div className={dStyle} />
              <div className={dStyle} />
              <div className={dStyle} />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      onClick={onClick}
      whileHover={onClick ? { scale: 1.05 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
      animate={
        rolling
          ? {
              rotateX: [0, 360, 720],
              rotateY: [0, 360, 720],
              scale: [1, 1.2, 1],
              transition: { duration: 0.6, ease: "easeInOut" }
            }
          : {}
      }
      className={cn(
        "relative flex items-center justify-around shadow-xl transition-all cursor-pointer select-none",
        sizeStyles[size],
        skinStyles.bg,
        locked && "ring-4 ring-amber-400 scale-95 opacity-80",
        className
      )}
      {...props}
    >
      {renderDots()}
      {locked && (
        <div className="absolute -top-2 -right-2 bg-amber-500 text-stone-950 p-1 rounded-full shadow-lg">
          🔒
        </div>
      )}
    </motion.div>
  );
};
