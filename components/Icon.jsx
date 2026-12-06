import {
  BadgeIndianRupee,
  BadgePercent,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CarFront,
  FileCheck2,
  Gauge,
  Headset,
  House,
  Landmark,
  LockKeyhole,
  PhoneCall,
  ReceiptIndianRupee,
  RefreshCw,
  Repeat2,
  Scale,
  TrendingUp,
  Wallet
} from "lucide-react";

// Icons named in data/site.js, so the content can say which icon it wants as plain text.
const icons = {
  BadgeIndianRupee,
  BadgePercent,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CarFront,
  FileCheck2,
  Gauge,
  Headset,
  House,
  Landmark,
  LockKeyhole,
  PhoneCall,
  ReceiptIndianRupee,
  RefreshCw,
  Repeat2,
  Scale,
  TrendingUp,
  Wallet
};

export default function Icon({ name, size = 20, ...props }) {
  const Component = icons[name] ?? BadgeIndianRupee;
  return <Component size={size} aria-hidden="true" {...props} />;
}
