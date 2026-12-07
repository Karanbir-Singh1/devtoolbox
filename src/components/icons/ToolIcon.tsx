import {
  AlignLeft,
  ArrowLeftRight,
  ArrowUpDown,
  Binary,
  Braces,
  Cake,
  CalendarRange,
  CaseSensitive,
  CheckCircle2,
  Code2,
  FileCode,
  FileCode2,
  FileEdit,
  FileText,
  Fingerprint,
  Hash,
  KeyRound,
  Link2,
  ListFilter,
  Percent,
  QrCode,
  Route,
  Wrench,
  type LucideProps,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Braces,
  CheckCircle2,
  Binary,
  Link2,
  Code2,
  FileCode2,
  FileCode,
  Fingerprint,
  FileText,
  Hash,
  CaseSensitive,
  Route,
  AlignLeft,
  FileEdit,
  ListFilter,
  ArrowUpDown,
  QrCode,
  KeyRound,
  Percent,
  Cake,
  CalendarRange,
  ArrowLeftRight,
};

export function ToolIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
