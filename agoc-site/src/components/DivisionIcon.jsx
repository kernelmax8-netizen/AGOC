import {
  Activity,
  BrainCircuit,
  CloudCog,
  Code2,
  Cpu,
  Database,
  HardHat,
  HeartPulse,
  Landmark,
  LineChart,
  Microscope,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'

export function DivisionIcon({ slug, size = 20 }) {
  switch (slug) {
    case 'research-development':
      return <Microscope size={size} strokeWidth={1.8} />
    case 'construction-infrastructure':
      return <HardHat size={size} strokeWidth={1.8} />
    case 'finance-investment':
      return <Landmark size={size} strokeWidth={1.8} />
    case 'healthcare-life-sciences':
      return <HeartPulse size={size} strokeWidth={1.8} />
    case 'ecommerce-digital-business':
      return <ShoppingBag size={size} strokeWidth={1.8} />
    case 'economics-development':
      return <TrendingUp size={size} strokeWidth={1.8} />
    case 'software-technology':
      return <Code2 size={size} strokeWidth={1.8} />
    default:
      return <Microscope size={size} strokeWidth={1.8} />
  }
}

export function ResearchIcon({ index, size = 20 }) {
  const icons = [
    <BrainCircuit key="ai" size={size} strokeWidth={1.8} />,
    <ShieldCheck key="cyber" size={size} strokeWidth={1.8} />,
    <Database key="data" size={size} strokeWidth={1.8} />,
    <CloudCog key="cloud" size={size} strokeWidth={1.8} />,
    <Activity key="health" size={size} strokeWidth={1.8} />,
    <LineChart key="fin" size={size} strokeWidth={1.8} />,
    <Cpu key="eng" size={size} strokeWidth={1.8} />,
  ]
  return icons[index % icons.length]
}
