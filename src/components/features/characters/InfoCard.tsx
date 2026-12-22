import Link from 'next/link';
import { InfoIcon } from '@/components/ui/icons';

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
  children?: React.ReactNode;
}

export function InfoCard({
  icon,
  label,
  value,
  highlight = false,
  children,
}: InfoCardProps) {
  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#2D2D30] p-5 text-center">
      {icon}

      <div className="w-full min-w-0 space-y-1">
        <p className="text-xs text-[#9CA3AF]">{label}</p>
        <p
          className={`line-clamp-2 text-sm font-medium ${
            highlight ? 'text-[#11B0C8]' : 'text-white'
          }`}
        >
          {value}
        </p>
      </div>

      <Link
        href="/locations"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#11B0C8] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0e96ab]"
      >
        <InfoIcon className="h-3.5 w-3.5" strokeWidth={2} />
        Learn more
      </Link>

      {children}
    </div>
  );
}
