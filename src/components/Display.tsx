"use client";

interface DisplayProps {
  value: string;
}

export default function Display({ value }: DisplayProps) {
  return (
    <div className="w-full bg-gray-800 rounded-t-2xl p-6 min-h-[6rem] flex items-end justify-end">
      <span className="text-white text-5xl font-light truncate w-full text-right">
        {value}
      </span>
    </div>
  );
}
