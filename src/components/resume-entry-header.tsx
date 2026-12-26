import type { ReactNode } from "react";

interface ResumeEntryHeaderProps {
  logo: ReactNode;
  children: ReactNode;
  subtitle: string;
  start: string;
  end?: string;
  dateLabel?: string;
}

function shortDate(date: string) {
  const [month, year] = date.split(" ");
  return year ? `${month.slice(0, 3)} ${year}` : date;
}

export default function ResumeEntryHeader({
  logo,
  children,
  subtitle,
  start,
  end = "Present",
  dateLabel,
}: ResumeEntryHeaderProps) {
  return (
    <span className="grid w-full min-w-0 grid-cols-[auto_minmax(0,1fr)_max-content] items-center gap-x-2 gap-y-0.5 text-left sm:gap-x-3">
      <span className="row-span-2 flex">{logo}</span>
      <span className="flex min-w-0 items-center gap-1 font-semibold leading-tight sm:gap-2">
        {children}
      </span>
      <span className="col-start-3 row-start-1 justify-self-end whitespace-nowrap text-right text-[11px] font-medium tabular-nums text-muted-foreground sm:row-end-3 sm:text-xs">
        <span className="hidden sm:inline">{dateLabel ?? `${start} - ${end}`}</span>
        <span className="sm:hidden">{dateLabel ?? `${shortDate(start)} - ${shortDate(end)}`}</span>
      </span>
      <span className="col-start-2 -col-end-1 row-start-2 text-[13px] leading-[18px] text-muted-foreground sm:col-end-3 sm:text-sm">
        {subtitle}
      </span>
    </span>
  );
}
