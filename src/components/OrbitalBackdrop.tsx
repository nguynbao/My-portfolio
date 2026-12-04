import {motion, useReducedMotion} from 'framer-motion';
import {Text} from '@astryxdesign/core/Text';

interface OrbitNode {
  id: string;
  label: string;
  angleDeg: number;
  ring: 'outer' | 'inner';
  kind:
    | 'flutter'
    | 'dart'
    | 'web'
    | 'backend'
    | 'db'
    | 'firebase'
    | 'claude'
    | 'n8n'
    | 'git'
    | 'satellite';
}

const ORBIT_NODES: OrbitNode[] = [
  {id: 'flutter', label: 'Flutter', angleDeg: 18, ring: 'outer', kind: 'flutter'},
  {id: 'web', label: 'Web / TS', angleDeg: 78, ring: 'outer', kind: 'web'},
  {id: 'backend', label: 'REST API', angleDeg: 138, ring: 'outer', kind: 'backend'},
  {id: 'db', label: 'Database', angleDeg: 198, ring: 'outer', kind: 'db'},
  {id: 'claude', label: 'Claude', angleDeg: 258, ring: 'outer', kind: 'claude'},
  {id: 'n8n', label: 'n8n', angleDeg: 318, ring: 'outer', kind: 'n8n'},
  {id: 'satellite', label: 'Aviation', angleDeg: 35, ring: 'inner', kind: 'satellite'},
  {id: 'dart', label: 'Dart', angleDeg: 125, ring: 'inner', kind: 'dart'},
  {id: 'firebase', label: 'Firebase', angleDeg: 215, ring: 'inner', kind: 'firebase'},
  {id: 'git', label: 'Git', angleDeg: 305, ring: 'inner', kind: 'git'},
];

function BrandGlyph({kind}: {kind: OrbitNode['kind']}) {
  switch (kind) {
    case 'flutter':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M14.3 2L4 12.3l3.2 3.2L20.7 2H14.3z" fill="#54C5F8" />
          <path d="M14.3 11.4L8.8 16.9l3.2 3.2 8.7-8.7h-6.4z" fill="#29B6F6" />
          <path d="M12 20.1l2.3 2.3h6.4l-5.5-5.5L12 20.1z" fill="#01579B" />
        </svg>
      );
    case 'dart':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l6-3 8 8-3 6-11-11z" fill="#40C4FF" />
          <path d="M3 10l3-4 11 11-4 3-10-10z" fill="#0175C2" />
        </svg>
      );
    case 'web':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#0EA5E9" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M3.5 12h17" stroke="#0EA5E9" strokeWidth="1.5" />
        </svg>
      );
    case 'backend':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="2" fill="#10B981" fillOpacity="0.25" stroke="#10B981" strokeWidth="1.7" />
          <rect x="3" y="14" width="18" height="6" rx="2" fill="#10B981" fillOpacity="0.25" stroke="#10B981" strokeWidth="1.7" />
          <circle cx="7" cy="7" r="1.2" fill="#10B981" />
          <circle cx="7" cy="17" r="1.2" fill="#10B981" />
        </svg>
      );
    case 'db':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#F59E0B" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1.7" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" stroke="#F59E0B" strokeWidth="1.7" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#D97706" strokeWidth="1.7" />
        </svg>
      );
    case 'firebase':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 18L7.5 3.5 12 11l3-5 4 12-7 4-7-4z" fill="#FFA000" />
          <path d="M5 18l7-7 7 7-7 4-7-4z" fill="#FFCA28" />
        </svg>
      );
    case 'claude':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"
            fill="#D97757"
          />
        </svg>
      );
    case 'n8n':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5" cy="12" r="2.6" fill="#EA4B71" />
          <circle cx="12" cy="7" r="2.6" fill="#EA4B71" />
          <circle cx="19" cy="12" r="2.6" fill="#FF6D5A" />
          <circle cx="12" cy="17" r="2.6" fill="#FF6D5A" />
          <path d="M7.3 10.7L9.8 8.4M14.2 8.4l2.5 2.3M7.3 13.3l2.5 2.3M14.2 15.6l2.5-2.3" stroke="#EA4B71" strokeWidth="1.6" />
        </svg>
      );
    case 'git':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.5" fill="#F05032" />
          <circle cx="7" cy="18" r="2.5" fill="#F05032" />
          <circle cx="17" cy="12" r="2.5" fill="#F05032" />
          <path d="M7 8.5v7M7 8.5c0 2.5 3.5 3.5 7.5 3.5" stroke="#F05032" strokeWidth="1.8" />
        </svg>
      );
    case 'satellite':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13 7l4 4-6 6-4-4 6-6z" fill="#6366F1" fillOpacity="0.25" stroke="#6366F1" strokeWidth="1.7" />
          <path d="M4 10l3-3 3 3-3 3-3-3zM14 20l3-3 3 3-3 3-3-3z" fill="#818CF8" />
          <path d="M18 4a4 4 0 012 2M15 3a7 7 0 016 6" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function OrbitalBackdrop() {
  const prefersReduced = useReducedMotion();

  const outerNodes = ORBIT_NODES.filter((n) => n.ring === 'outer');
  const innerNodes = ORBIT_NODES.filter((n) => n.ring === 'inner');

  return (
    <section className="story-orbit-layer" aria-hidden="true">
      {/* Diagonal Outer Orbital Ring */}
      <motion.section
        className="story-orbit-ring story-orbit-ring-outer"
        animate={prefersReduced ? undefined : {rotate: 360}}
        transition={{duration: 74, repeat: Infinity, ease: 'linear'}}>
        {outerNodes.map((node) => (
          <section
            key={node.id}
            className="story-orbit-anchor"
            style={{transform: `rotate(${node.angleDeg}deg)`}}>
            <motion.section
              className="story-orbit-chip"
              animate={prefersReduced ? undefined : {rotate: -360}}
              transition={{duration: 74, repeat: Infinity, ease: 'linear'}}
              style={{transform: `rotate(-${node.angleDeg}deg)`}}>
              <BrandGlyph kind={node.kind} />
              <Text type="code" size="3xs" weight="semibold">
                {node.label}
              </Text>
            </motion.section>
          </section>
        ))}
      </motion.section>

      {/* Diagonal Inner Counter-Rotating Ring */}
      <motion.section
        className="story-orbit-ring story-orbit-ring-inner"
        animate={prefersReduced ? undefined : {rotate: -360}}
        transition={{duration: 50, repeat: Infinity, ease: 'linear'}}>
        {innerNodes.map((node) => (
          <section
            key={node.id}
            className="story-orbit-anchor"
            style={{transform: `rotate(${node.angleDeg}deg)`}}>
            <motion.section
              className="story-orbit-chip"
              animate={prefersReduced ? undefined : {rotate: 360}}
              transition={{duration: 50, repeat: Infinity, ease: 'linear'}}
              style={{transform: `rotate(-${node.angleDeg}deg)`}}>
              <BrandGlyph kind={node.kind} />
              <Text type="code" size="3xs" weight="semibold">
                {node.label}
              </Text>
            </motion.section>
          </section>
        ))}
      </motion.section>
    </section>
  );
}
