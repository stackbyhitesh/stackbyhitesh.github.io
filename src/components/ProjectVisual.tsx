import type { ReactNode } from 'react';
import type { ProjectVisualKind } from '../types';

/**
 * A small diagram for each project, drawn as inline SVG so it follows the light and dark theme and needs no image files.
 * Every diagram shows how the thing is put together, using only what the project description says.
 */

interface BoxProps { x: number; y: number; w: number; h?: number; label: string; sub?: string; tone?: 'accent' | 'plain' | 'ghost' }

function Box({ x, y, w, h = 34, label, sub, tone = 'plain' }: BoxProps) {
  const cy = y + h / 2;
  return (
    <g className={`pv-box pv-box--${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={8} />
      <text className="pv-label" x={x + w / 2} y={sub ? cy - 2 : cy} textAnchor="middle" dominantBaseline="central">{label}</text>
      {sub && <text className="pv-sub" x={x + w / 2} y={cy + 10} textAnchor="middle" dominantBaseline="central">{sub}</text>}
    </g>
  );
}

const Note = ({ x, y, children, anchor = 'middle' }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end' }) => (
  <text className="pv-note" x={x} y={y} textAnchor={anchor}>{children}</text>
);

const Line = ({ d, dashed = false }: { d: string; dashed?: boolean }) => (
  <path className={`pv-line${dashed ? ' pv-line--dashed' : ''}`} d={d} markerEnd="url(#pv-arrow)" />
);

function Diagram({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case 'caching':
      return (
        <>
          <Note x={41} y={46}>cache layer 1</Note>
          <Note x={209} y={46}>cache layer 2</Note>
          <Box x={8} y={54} w={66} label="Browser" tone="accent" />
          <Box x={92} y={54} w={66} label="API" sub="Node.js REST" />
          <Box x={176} y={54} w={66} label="Redis" tone="accent" />
          <Box x={260} y={54} w={72} label="Database" />
          <Line d="M74 71 H90" />
          <Line d="M158 71 H174" />
          <Line d="M242 71 H258" />
          <Note x={296} y={106}>indexed queries</Note>
          <Note x={170} y={128}>repeat requests are answered from cache, not the database</Note>
        </>
      );
    case 'virtual-list': {
      const rows = Array.from({ length: 9 }, (_, i) => i);
      return (
        <>
          <rect className="pv-frame" x={24} y={10} width={150} height={130} rx={10} />
          {rows.map((i) => {
            const shown = i >= 3 && i <= 5;
            return <rect key={i} className={shown ? 'pv-row pv-row--on' : 'pv-row'} x={34} y={18 + i * 13} width={130} height={9} rx={3} />;
          })}
          <path className="pv-bracket" d="M184 54 q8 0 8 8 v14 q0 8 8 8 q-8 0 -8 8 v14 q0 8 -8 8" />
          <text className="pv-big" x={210} y={52}>35K+</text>
          <Note x={210} y={68} anchor="start">records in the list</Note>
          <Note x={210} y={96} anchor="start">only the rows in</Note>
          <Note x={210} y={110} anchor="start">view are drawn</Note>
        </>
      );
    }
    case 'microfrontends':
      return (
        <>
          <Box x={20} y={12} w={300} h={32} label="Host app" sub="Module Federation" tone="accent" />
          <Line d="M70 44 V70" />
          <Line d="M170 44 V70" />
          <Line d="M270 44 V70" />
          <Box x={20} y={72} w={100} label="Module" />
          <Box x={120} y={72} w={100} label="Module" />
          <Box x={220} y={72} w={100} label="Module" />
          <rect className="pv-bar" x={20} y={124} width={300} height={16} rx={8} />
          <text className="pv-label pv-label--bar" x={170} y={132} textAnchor="middle" dominantBaseline="central">single codebase</text>
        </>
      );
    case 'crm':
      return (
        <>
          <Box x={14} y={14} w={84} label="Web UI" />
          <Box x={128} y={14} w={84} label="Node.js API" tone="accent" />
          <Box x={242} y={14} w={84} label="Data" />
          <Line d="M98 31 H126" />
          <Line d="M212 31 H240" />
          <path className="pv-line" d="M170 48 V70 M60 70 H280 M60 70 V86 M170 70 V86 M280 70 V86" />
          <Box x={14} y={90} w={92} label="Sprint tracking" tone="ghost" />
          <Box x={124} y={90} w={92} label="Automation" tone="ghost" />
          <Box x={234} y={90} w={92} label="Reporting" tone="ghost" />
          <Note x={170} y={138}>built from scratch, used by the whole team</Note>
        </>
      );
    case 'offline':
      return (
        <>
          <rect className="pv-box--plain pv-phone" x={14} y={10} width={104} height={128} rx={14} />
          <text className="pv-label" x={66} y={28} textAnchor="middle" dominantBaseline="central">Ionic app</text>
          <Box x={26} y={44} w={80} h={30} label="Screens" tone="ghost" />
          <Box x={26} y={86} w={80} h={36} label="Local store" sub="works offline" tone="accent" />
          <Line d="M118 104 H222" dashed />
          <Note x={170} y={96}>background sync</Note>
          <Note x={170} y={122}>when online</Note>
          <Box x={226} y={86} w={92} h={36} label="Node.js API" />
        </>
      );
    case 'payments':
      return (
        <>
          <Box x={8} y={58} w={56} h={34} label="App" />
          <Box x={92} y={46} w={92} h={58} label="Node.js" sub="services" tone="accent" />
          <Line d="M64 75 H90" />
          <Box x={226} y={10} w={104} h={28} label="Bajaj Pay SDK" tone="ghost" />
          <Box x={226} y={61} w={104} h={28} label="Stripe" tone="ghost" />
          <Box x={226} y={112} w={104} h={28} label="Razorpay" tone="ghost" />
          <Line d="M184 62 C205 62 205 24 224 24" />
          <Line d="M184 75 H224" />
          <Line d="M184 88 C205 88 205 126 224 126" />
          <Box x={58} y={116} w={138} h={26} label="OAuth 2.0 · JWT · SSO" tone="plain" />
        </>
      );
    case 'rbac':
      return (
        <>
          <Box x={8} y={56} w={64} label="Customer" />
          <Box x={100} y={56} w={70} label="JWT login" tone="accent" />
          <Line d="M72 73 H98" />
          <Line d="M170 73 H198" />
          <Note x={266} y={20}>access by plan</Note>
          <rect className="pv-bar pv-bar--1" x={202} y={30} width={50} height={20} rx={6} />
          <rect className="pv-bar pv-bar--2" x={202} y={58} width={90} height={20} rx={6} />
          <rect className="pv-bar pv-bar--3" x={202} y={86} width={128} height={20} rx={6} />
          <Note x={266} y={128}>more plan, more features</Note>
          <Note x={135} y={110}>RBAC roles</Note>
        </>
      );
  }
}

export default function ProjectVisual({ kind, label }: { kind: ProjectVisualKind; label: string }) {
  return (
    <svg className="pv" viewBox="0 0 340 150" role="img" aria-label={label} focusable="false">
      <defs>
        <marker id="pv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path className="pv-arrowhead" d="M0 0 L8 4 L0 8 z" />
        </marker>
      </defs>
      <Diagram kind={kind} />
    </svg>
  );
}
