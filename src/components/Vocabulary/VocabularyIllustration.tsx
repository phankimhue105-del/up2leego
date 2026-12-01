import React from 'react';
import { VocabularyItem } from '../../types/curriculum';

interface VocabularyIllustrationProps {
  item: VocabularyItem;
  size?: 'sm' | 'md' | 'lg';
}

const ClockFace: React.FC<{ hour: number; minute: number; label?: string }> = ({
  hour,
  minute,
}) => {
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      <circle cx="60" cy="60" r="48" fill="#FFFFFF" stroke="#D91B2B" strokeWidth="6" />
      <circle cx="60" cy="60" r="41" fill="#FFFDF8" stroke="#E2E8F0" strokeWidth="1.5" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="60"
          y1="21"
          x2="60"
          y2={deg % 90 === 0 ? '27' : '24'}
          stroke={deg % 90 === 0 ? '#1E293B' : '#94A3B8'}
          strokeWidth={deg % 90 === 0 ? '3' : '1.8'}
          strokeLinecap="round"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="36"
        stroke="#1E293B"
        strokeWidth="5"
        strokeLinecap="round"
        transform={`rotate(${hourAngle} 60 60)`}
      />
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="25"
        stroke="#D91B2B"
        strokeWidth="3.2"
        strokeLinecap="round"
        transform={`rotate(${minuteAngle} 60 60)`}
      />
      <circle cx="60" cy="60" r="4.5" fill="#1E293B" />
    </svg>
  );
};

const CalendarDay: React.FC<{ abbr: string; color: string; num: string }> = ({
  abbr,
  color,
  num,
}) => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <rect x="16" y="20" width="88" height="84" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
    <path d="M16 34 C16 26 22 20 30 20 L90 20 C98 20 104 26 104 34 L104 46 L16 46 Z" fill={color} />
    <rect x="34" y="13" width="8" height="14" rx="4" fill="#475569" />
    <rect x="78" y="13" width="8" height="14" rx="4" fill="#475569" />
    <text x="60" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
      {abbr}
    </text>
    <text x="60" y="84" textAnchor="middle" fill="#1E293B" fontSize="34" fontWeight="800">
      {num}
    </text>
  </svg>
);

const NumberBlock: React.FC<{ value: string; bg: string }> = ({ value, bg }) => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <rect x="16" y="18" width="88" height="84" rx="20" fill={bg} />
    <rect x="22" y="24" width="76" height="72" rx="15" fill="#FFFFFF" fillOpacity="0.92" />
    <text
      x="60"
      y="72"
      textAnchor="middle"
      fill="#1E293B"
      fontSize={value.length >= 3 ? '32' : '40'}
      fontWeight="800"
    >
      {value}
    </text>
  </svg>
);

function renderArtwork(visualId: string, word: string): React.ReactNode {
  switch (visualId) {
    // Days of the Week
    case 'day-sunday':
      return <CalendarDay abbr="SUN" color="#EF4444" num="1" />;
    case 'day-monday':
      return <CalendarDay abbr="MON" color="#F97316" num="2" />;
    case 'day-tuesday':
      return <CalendarDay abbr="TUE" color="#EAB308" num="3" />;
    case 'day-wednesday':
      return <CalendarDay abbr="WED" color="#10B981" num="4" />;
    case 'day-thursday':
      return <CalendarDay abbr="THU" color="#06B6D4" num="5" />;
    case 'day-friday':
      return <CalendarDay abbr="FRI" color="#3B82F6" num="6" />;
    case 'day-saturday':
      return <CalendarDay abbr="SAT" color="#8B5CF6" num="7" />;

    // Clocks
    case 'clock-100':
      return <ClockFace hour={1} minute={0} />;
    case 'clock-115':
      return <ClockFace hour={1} minute={15} />;
    case 'clock-130':
      return <ClockFace hour={1} minute={30} />;
    case 'clock-145':
      return <ClockFace hour={1} minute={45} />;
    case 'clock-200':
      return <ClockFace hour={2} minute={0} />;
    case 'clock-800':
      return <ClockFace hour={8} minute={0} />;

    // Numbers
    case 'num-0':
      return <NumberBlock value="0" bg="#64748B" />;
    case 'num-10':
      return <NumberBlock value="10" bg="#0EA5E9" />;
    case 'num-24':
      return <NumberBlock value="24" bg="#D91B2B" />;
    case 'num-50':
      return <NumberBlock value="50" bg="#10B981" />;
    case 'num-100':
      return <NumberBlock value="100" bg="#F59E0B" />;

    // Countries (Flags)
    case 'brazil':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="12" y="24" width="96" height="72" rx="10" fill="#16A34A" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="60,34 98,60 60,86 22,60" fill="#FACC15" />
          <circle cx="60" cy="60" r="15" fill="#1D4ED8" />
          <path d="M46 57 Q60 64 74 61" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'canada':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="12" y="24" width="96" height="72" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="12" y="24" width="24" height="72" rx="4" fill="#DC2626" />
          <rect x="84" y="24" width="24" height="72" rx="4" fill="#DC2626" />
          <path d="M60 39 L64 50 L75 48 L69 57 L76 62 L63 65 L62 77 L58 77 L57 65 L44 62 L51 57 L45 48 L56 50 Z" fill="#DC2626" />
        </svg>
      );
    case 'egypt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="12" y="24" width="96" height="72" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="12" y="24" width="96" height="24" rx="4" fill="#DC2626" />
          <rect x="12" y="72" width="96" height="24" rx="4" fill="#0F172A" />
          <polygon points="60,50 66,68 54,68" fill="#CA8A04" />
          <circle cx="60" cy="54" r="4" fill="#CA8A04" />
        </svg>
      );
    case 'south-korea':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="12" y="24" width="96" height="72" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="60" cy="60" r="16" fill="#2563EB" />
          <path d="M44 60 A16 16 0 0 1 76 60 A8 8 0 0 1 60 60 A8 8 0 0 0 44 60 Z" fill="#DC2626" />
          <line x1="26" y1="42" x2="36" y2="34" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="84" y1="34" x2="94" y2="42" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="26" y1="78" x2="36" y2="86" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="84" y1="86" x2="94" y2="78" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    // Feelings (Unit 1)
    case 'happy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="42" fill="#FDE047" stroke="#EAB308" strokeWidth="4" />
          <circle cx="45" cy="50" r="5" fill="#1E293B" />
          <circle cx="75" cy="50" r="5" fill="#1E293B" />
          <circle cx="38" cy="62" r="5" fill="#FB7185" fillOpacity="0.6" />
          <circle cx="82" cy="62" r="5" fill="#FB7185" fillOpacity="0.6" />
          <path d="M42 66 Q60 85 78 66" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'sad':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="42" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
          <circle cx="45" cy="50" r="5" fill="#1E293B" />
          <circle cx="75" cy="50" r="5" fill="#1E293B" />
          <path d="M77 57 Q83 66 77 71 Q71 66 77 57 Z" fill="#0EA5E9" />
          <path d="M44 77 Q60 64 76 77" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'hot':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="56" cy="62" r="38" fill="#FDBA74" stroke="#EA580C" strokeWidth="4" />
          <circle cx="44" cy="54" r="4.5" fill="#1E293B" />
          <circle cx="68" cy="54" r="4.5" fill="#1E293B" />
          <path d="M46 72 Q56 66 66 72" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="92" cy="28" r="14" fill="#FACC15" />
          <path d="M84 44 Q89 52 84 56 Q79 52 84 44 Z" fill="#38BDF8" />
        </svg>
      );
    case 'cold':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="62" r="38" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
          <circle cx="47" cy="52" r="4.5" fill="#1E293B" />
          <circle cx="73" cy="52" r="4.5" fill="#1E293B" />
          <path d="M44 72 Q52 67 60 72 Q68 67 76 72" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M26 24 L42 24 M34 16 L34 32 M28 18 L40 30 M40 18 L28 30" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <rect x="34" y="84" width="52" height="14" rx="7" fill="#EF4444" />
        </svg>
      );
    case 'hungry':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="62" r="36" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="4" />
          <circle cx="60" cy="62" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M20 34 L20 90 M15 34 L15 52 M25 34 L25 52" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M100 50 L100 90" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="100" cy="40" rx="7" ry="11" fill="#64748B" />
        </svg>
      );
    case 'thirsty':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="36,30 84,30 76,98 44,98" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="41,54 79,54 75,95 45,95" fill="#38BDF8" />
          <path d="M68 20 L62 68" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          <circle cx="54" cy="70" r="3" fill="#FFFFFF" />
          <circle cx="64" cy="82" r="4" fill="#FFFFFF" />
        </svg>
      );
    case 'sick':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="62" r="38" fill="#DCFCE7" stroke="#16A34A" strokeWidth="4" />
          <path d="M40 52 L50 56 M80 52 L70 56" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M46 76 Q60 69 74 76" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <rect x="40" y="22" width="40" height="14" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="74" y1="68" x2="98" y2="52" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'tired':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="62" r="38" fill="#E2E8F0" stroke="#64748B" strokeWidth="4" />
          <path d="M40 56 Q46 61 52 56 M68 56 Q74 61 80 56" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="76" rx="7" ry="9" fill="#1E293B" />
          <text x="86" y="34" fill="#475569" fontSize="18" fontWeight="800">Z</text>
          <text x="96" y="24" fill="#64748B" fontSize="14" fontWeight="800">z</text>
        </svg>
      );
    case 'bored':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="40" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="4" />
          <line x1="39" y1="48" x2="51" y2="48" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="69" y1="48" x2="81" y2="48" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="45" cy="52" r="3" fill="#1E293B" />
          <circle cx="75" cy="52" r="3" fill="#1E293B" />
          <line x1="46" y1="74" x2="74" y2="74" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'excited':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="62" r="38" fill="#FDE047" stroke="#F59E0B" strokeWidth="4" />
          <polygon points="45,42 48,49 55,49 49,53 51,60 45,56 39,60 41,53 35,49 42,49" fill="#D91B2B" />
          <polygon points="75,42 78,49 85,49 79,53 81,60 75,56 69,60 71,53 65,49 72,49" fill="#D91B2B" />
          <path d="M44 68 Q60 88 76 68 Z" fill="#D91B2B" />
          <path d="M22 24 L26 32 M98 24 L94 32 M60 12 L60 20" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    // Senses (Unit 1 L4)
    case 'see':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M16 60 Q60 22 104 60 Q60 98 16 60 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <circle cx="60" cy="60" r="18" fill="#0EA5E9" />
          <circle cx="60" cy="60" r="8" fill="#0F172A" />
          <circle cx="65" cy="55" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    case 'hear':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M48 34 C32 34 26 48 30 62 C34 74 44 76 44 86 C44 95 56 98 62 90" fill="none" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
          <path d="M52 46 C44 46 42 56 46 64" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <path d="M74 42 Q84 58 74 74 M86 32 Q100 58 86 84" fill="none" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'smell':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="44" cy="56" r="10" fill="#F472B6" />
          <circle cx="58" cy="46" r="10" fill="#F472B6" />
          <circle cx="58" cy="66" r="10" fill="#F472B6" />
          <circle cx="34" cy="46" r="10" fill="#F472B6" />
          <circle cx="46" cy="56" r="8" fill="#FACC15" />
          <path d="M46 66 L46 98" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M74 44 Q86 38 82 26 M88 56 Q100 50 96 38" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'taste':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M24 52 Q60 28 96 52 Q92 92 60 94 Q28 92 24 52 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="4" />
          <rect x="34" y="46" width="52" height="12" rx="4" fill="#FFFFFF" />
          <path d="M44 74 Q60 98 76 74 Z" fill="#F43F5E" />
        </svg>
      );
    case 'touch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 62 L36 38 A5 5 0 0 1 46 38 L46 56 L46 28 A5 5 0 0 1 56 28 L56 54 L56 24 A5 5 0 0 1 66 24 L66 54 L66 32 A5 5 0 0 1 76 32 L76 62 L84 54 A5 5 0 0 1 92 61 L74 88 C68 96 42 96 36 84 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
        </svg>
      );

    // Classroom verbs & actions
    case 'read':
    case 'open':
    case 'english-class':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M18 34 Q38 26 60 36 Q82 26 102 34 L102 88 Q82 80 60 90 Q38 80 18 88 Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" strokeLinejoin="round" />
          <line x1="60" y1="36" x2="60" y2="90" stroke="#2563EB" strokeWidth="3" />
          <line x1="28" y1="48" x2="50" y2="48" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="28" y1="60" x2="50" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="48" x2="92" y2="48" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="60" x2="92" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'close':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="30" y="22" width="60" height="76" rx="8" fill="#D91B2B" stroke="#991B1B" strokeWidth="3" />
          <rect x="36" y="22" width="8" height="76" fill="#991B1B" />
          <rect x="50" y="40" width="30" height="18" rx="4" fill="#FFFFFF" />
        </svg>
      );
    case 'write':
    case 'do-homework':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="24" y="26" width="58" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="34" y1="44" x2="70" y2="44" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="58" x2="64" y2="58" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <g transform="rotate(-35 80 65)">
            <rect x="74" y="34" width="14" height="50" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
            <polygon points="74,84 88,84 81,96" fill="#FDBA74" />
            <polygon points="79,92 83,92 81,96" fill="#1E293B" />
          </g>
        </svg>
      );
    case 'spell':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="16" y="42" width="28" height="36" rx="6" fill="#EF4444" />
          <rect x="46" y="34" width="28" height="36" rx="6" fill="#3B82F6" />
          <rect x="76" y="42" width="28" height="36" rx="6" fill="#10B981" />
          <text x="30" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">A</text>
          <text x="60" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">B</text>
          <text x="90" y="66" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">C</text>
        </svg>
      );
    case 'come':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="20" y="24" width="80" height="50" rx="6" fill="#15803D" stroke="#92400E" strokeWidth="5" />
          <path d="M24 94 L68 94 L68 84 L86 98 L68 112 L68 102 L24 102 Z" fill="#D91B2B" />
        </svg>
      );

    // Jobs & Places (Unit 2)
    case 'doctor':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="26" y="24" width="68" height="72" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <rect x="52" y="36" width="16" height="44" rx="4" fill="#D91B2B" />
          <rect x="38" y="50" width="44" height="16" rx="4" fill="#D91B2B" />
        </svg>
      );
    case 'nurse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M26 76 L34 38 L86 38 L94 76 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <rect x="55" y="46" width="10" height="22" rx="2" fill="#D91B2B" />
          <rect x="49" y="52" width="22" height="10" rx="2" fill="#D91B2B" />
        </svg>
      );
    case 'teacher':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="16" y="24" width="88" height="58" rx="8" fill="#166534" stroke="#B45309" strokeWidth="5" />
          <text x="60" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">A B C</text>
          <line x1="36" y1="96" x2="72" y2="70" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'student':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="30" y="30" width="60" height="68" rx="16" fill="#2563EB" />
          <rect x="40" y="58" width="40" height="28" rx="8" fill="#60A5FA" />
          <path d="M46 30 A14 14 0 0 1 74 30" fill="none" stroke="#1E40AF" strokeWidth="6" />
        </svg>
      );
    case 'pilot':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M18 62 L52 54 L66 24 L76 24 L68 54 L96 50 L104 42 L108 42 L104 58 L108 74 L104 74 L96 66 L68 62 L76 92 L66 92 L52 62 Z" fill="#0284C7" />
        </svg>
      );
    case 'cook':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 62 C22 60 22 40 36 38 C38 22 82 22 84 38 C98 40 98 60 84 62 L84 86 L36 86 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="4" strokeLinejoin="round" />
          <line x1="36" y1="74" x2="84" y2="74" stroke="#CBD5E1" strokeWidth="3" />
        </svg>
      );
    case 'police-officer':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M60 20 L92 34 L88 72 C86 88 60 100 60 100 C60 100 34 88 32 72 L28 34 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
          <polygon points="60,40 65,54 80,54 68,62 72,76 60,68 48,76 52,62 40,54 55,54" fill="#FACC15" />
        </svg>
      );
    case 'firefighter':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M26 70 C26 42 42 28 60 28 C78 28 94 42 94 70 L104 82 L16 82 Z" fill="#DC2626" />
          <rect x="48" y="40" width="24" height="24" rx="5" fill="#FACC15" />
        </svg>
      );
    case 'bus-driver':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="18" y="34" width="84" height="46" rx="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          <rect x="26" y="42" width="18" height="18" rx="3" fill="#E0F2FE" />
          <rect x="50" y="42" width="18" height="18" rx="3" fill="#E0F2FE" />
          <rect x="74" y="42" width="20" height="18" rx="3" fill="#E0F2FE" />
          <circle cx="38" cy="84" r="10" fill="#1E293B" />
          <circle cx="82" cy="84" r="10" fill="#1E293B" />
        </svg>
      );
    case 'soccer-player':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
          <polygon points="60,44 74,54 69,70 51,70 46,54" fill="#1E293B" />
          <line x1="60" y1="22" x2="60" y2="44" stroke="#1E293B" strokeWidth="3" />
          <line x1="96" y1="48" x2="74" y2="54" stroke="#1E293B" strokeWidth="3" />
          <line x1="24" y1="48" x2="46" y2="54" stroke="#1E293B" strokeWidth="3" />
          <line x1="36" y1="90" x2="51" y2="70" stroke="#1E293B" strokeWidth="3" />
          <line x1="84" y1="90" x2="69" y2="70" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'hospital':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="24" y="28" width="72" height="70" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <rect x="54" y="38" width="12" height="28" rx="2" fill="#D91B2B" />
          <rect x="46" y="46" width="28" height="12" rx="2" fill="#D91B2B" />
          <rect x="48" y="74" width="24" height="24" rx="4" fill="#38BDF8" />
        </svg>
      );
    case 'school':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="60,20 104,50 16,50" fill="#D91B2B" />
          <rect x="24" y="50" width="72" height="48" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <rect x="50" y="68" width="20" height="30" fill="#92400E" />
          <circle cx="60" cy="38" r="7" fill="#FFFFFF" />
        </svg>
      );
    case 'home':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="60,20 102,56 18,56" fill="#EA580C" />
          <rect x="28" y="56" width="64" height="44" rx="4" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3" />
          <rect x="50" y="70" width="20" height="30" rx="3" fill="#9A3412" />
        </svg>
      );
    case 'restaurant':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="22" y="42" width="76" height="56" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M18 42 L26 24 L94 24 L102 42 Z" fill="#D91B2B" />
          <circle cx="60" cy="70" r="16" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
        </svg>
      );

    // Food, Fruit, Dairy (Unit 3)
    case 'soup':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M22 56 L98 56 C96 86 78 96 60 96 C42 96 24 86 22 56 Z" fill="#D91B2B" />
          <ellipse cx="60" cy="56" rx="38" ry="10" fill="#FDBA74" />
          <path d="M44 28 Q50 36 44 42 M60 24 Q66 32 60 38 M76 28 Q82 36 76 42" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'salad':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="44" cy="52" r="16" fill="#4ADE80" />
          <circle cx="72" cy="50" r="16" fill="#22C55E" />
          <circle cx="58" cy="44" r="14" fill="#86EFAC" />
          <circle cx="50" cy="48" r="6" fill="#EF4444" />
          <circle cx="70" cy="48" r="6" fill="#EF4444" />
          <path d="M22 58 L98 58 C94 86 76 96 60 96 C44 96 26 86 22 58 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" />
        </svg>
      );
    case 'spaghetti':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="76" rx="44" ry="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="60" cy="64" rx="30" ry="16" fill="#FACC15" />
          <circle cx="54" cy="56" r="7" fill="#DC2626" />
          <circle cx="68" cy="58" r="6" fill="#DC2626" />
        </svg>
      );
    case 'french-fries':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="36" y="24" width="9" height="44" rx="3" fill="#FACC15" />
          <rect x="48" y="18" width="9" height="50" rx="3" fill="#FDE047" />
          <rect x="60" y="20" width="9" height="48" rx="3" fill="#FACC15" />
          <rect x="72" y="26" width="9" height="42" rx="3" fill="#FDE047" />
          <polygon points="30,52 90,52 82,98 38,98" fill="#D91B2B" />
        </svg>
      );
    case 'steak':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="64" rx="42" ry="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M36 56 C36 44 82 44 84 62 C86 78 44 80 36 66 Z" fill="#9A3412" />
          <line x1="48" y1="54" x2="58" y2="70" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
          <line x1="62" y1="52" x2="72" y2="68" stroke="#431407" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'eggs':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="44" cy="62" rx="22" ry="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <ellipse cx="76" cy="66" rx="22" ry="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="76" cy="66" r="10" fill="#FACC15" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M60 36 C42 30 26 44 30 68 C34 90 48 98 60 92 C72 98 86 90 90 68 C94 44 78 30 60 36 Z" fill="#EF4444" />
          <path d="M60 36 Q62 20 72 18" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="74" cy="24" rx="10" ry="6" fill="#22C55E" transform="rotate(-20 74 24)" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M32 76 Q64 96 90 36 Q96 42 88 64 Q72 104 30 84 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="64" r="34" fill="#F97316" />
          <ellipse cx="66" cy="26" rx="11" ry="6" fill="#22C55E" transform="rotate(-25 66 26)" />
        </svg>
      );
    case 'peach':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M60 36 C40 32 28 50 32 70 C36 88 54 96 60 94 C66 96 84 88 88 70 C92 50 80 32 60 36 Z" fill="#FB923C" />
          <ellipse cx="66" cy="24" rx="10" ry="6" fill="#22C55E" transform="rotate(-20 66 24)" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="36,36 60,20 84,36 84,96 36,96" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="36" y="54" width="48" height="24" fill="#38BDF8" />
          <path d="M60 58 C55 64 53 68 53 71 C53 75 56 77 60 77 C64 77 67 75 67 71 C67 68 65 64 60 58 Z" fill="#FFFFFF" />
        </svg>
      );
    case 'yogurt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="34,42 86,42 78,94 42,94" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="30" y="34" width="60" height="10" rx="4" fill="#EC4899" />
          <circle cx="60" cy="68" r="10" fill="#F472B6" />
        </svg>
      );
    case 'cheese':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="22,64 88,36 96,84 22,84" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="52" cy="72" r="6" fill="#CA8A04" fillOpacity="0.45" />
          <circle cx="76" cy="62" r="5" fill="#CA8A04" fillOpacity="0.45" />
          <circle cx="80" cy="76" r="4" fill="#CA8A04" fillOpacity="0.45" />
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="84" rx="44" ry="12" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
          <rect x="32" y="52" width="56" height="28" rx="6" fill="#FDE047" stroke="#EAB308" strokeWidth="3" />
        </svg>
      );

    // Clothes (Unit 4)
    case 'shirt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 28 L48 24 L60 34 L72 24 L84 28 L102 48 L90 60 L82 52 L82 94 L38 94 L38 52 L30 60 L18 48 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="60" y1="34" x2="60" y2="94" stroke="#CBD5E1" strokeWidth="2.5" />
        </svg>
      );
    case 'dress':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M44 26 L50 38 L70 38 L76 26 L82 30 L76 52 L94 96 L26 96 L44 52 L38 30 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'skirt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="38" y="32" width="44" height="10" rx="3" fill="#7C3AED" />
          <polygon points="38,42 82,42 96,90 24,90" fill="#A78BFA" stroke="#7C3AED" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'pants':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 26 L84 26 L88 96 L64 96 L60 56 L56 96 L32 96 Z" fill="#64748B" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'socks':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M38 26 L58 26 L58 72 L72 82 A8 8 0 0 1 62 94 L38 78 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          <path d="M66 32 L86 32 L86 78 L96 86 A8 8 0 0 1 86 96 L66 84 Z" fill="#FB7185" stroke="#E11D48" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'shoes':
    case 'sneakers':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M24 68 L42 46 L58 58 L88 64 C98 66 100 84 88 86 L24 86 Z" fill="#D91B2B" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="22" y="80" width="76" height="10" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
        </svg>
      );
    case 'cap':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M26 70 C26 44 44 34 60 34 C76 34 88 46 88 70 Z" fill="#EF4444" />
          <path d="M58 68 L104 72 C104 78 92 80 58 76 Z" fill="#B91C1C" />
        </svg>
      );
    case 't-shirt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M38 28 Q60 40 82 28 L104 46 L92 60 L82 52 L82 94 L38 94 L38 52 L28 60 L16 46 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'shorts':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M32 32 L88 32 L94 80 L66 80 L60 58 L54 80 L26 80 Z" fill="#22C55E" stroke="#15803D" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="34" y="34" width="52" height="38" rx="14" fill="#F59E0B" />
          <ellipse cx="60" cy="74" rx="46" ry="11" fill="#D97706" />
        </svg>
      );
    case 'coat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 26 L60 34 L84 26 L102 64 L88 70 L82 52 L82 96 L38 96 L38 52 L32 70 L18 64 Z" fill="#0F766E" stroke="#115E59" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'sweater':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M38 28 L82 28 L102 58 L88 66 L80 50 L80 92 L40 92 L40 50 L32 66 L18 58 Z" fill="#F43F5E" />
          <line x1="40" y1="62" x2="80" y2="62" stroke="#FFE4E6" strokeWidth="6" />
        </svg>
      );
    case 'boots':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M34 26 L56 26 L56 72 L78 76 C84 78 84 92 74 92 L34 92 Z" fill="#92400E" stroke="#78350F" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );

    // Home & Rooms (Unit 6)
    case 'bed':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="18" y="40" width="10" height="54" rx="3" fill="#92400E" />
          <rect x="92" y="54" width="10" height="40" rx="3" fill="#92400E" />
          <rect x="28" y="60" width="64" height="22" rx="4" fill="#38BDF8" />
          <rect x="28" y="50" width="20" height="12" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );
    case 'bookshelf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="28" y="20" width="64" height="80" rx="6" fill="#B45309" />
          <rect x="34" y="26" width="52" height="20" fill="#FEF3C7" />
          <rect x="34" y="52" width="52" height="20" fill="#FEF3C7" />
          <rect x="38" y="28" width="10" height="18" fill="#EF4444" />
          <rect x="50" y="28" width="10" height="18" fill="#3B82F6" />
          <rect x="64" y="54" width="10" height="18" fill="#10B981" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="20" y="44" width="80" height="12" rx="4" fill="#B45309" />
          <rect x="28" y="56" width="8" height="38" rx="2" fill="#92400E" />
          <rect x="84" y="56" width="8" height="38" rx="2" fill="#92400E" />
        </svg>
      );
    case 'sofa':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="24" y="42" width="72" height="34" rx="10" fill="#10B981" />
          <rect x="16" y="56" width="14" height="28" rx="6" fill="#059669" />
          <rect x="90" y="56" width="14" height="28" rx="6" fill="#059669" />
          <rect x="26" y="64" width="68" height="20" rx="4" fill="#047857" />
        </svg>
      );
    case 'clock':
      return <ClockFace hour={3} minute={0} />;
    case 'computer':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="20" y="26" width="80" height="52" rx="8" fill="#1E293B" />
          <rect x="26" y="32" width="68" height="40" rx="4" fill="#38BDF8" />
          <rect x="52" y="78" width="16" height="10" fill="#64748B" />
          <rect x="38" y="88" width="44" height="6" rx="3" fill="#475569" />
        </svg>
      );

    // Phonics, Actions, Subjects, Meals & Values (clean recognizable icons)
    case 'phone':
    case 'phone-number':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="38" y="18" width="44" height="84" rx="10" fill="#1E293B" />
          <rect x="43" y="28" width="34" height="58" rx="4" fill="#E0F2FE" />
          <circle cx="60" cy="94" r="4" fill="#94A3B8" />
          {visualId === 'phone-number' && (
            <text x="60" y="61" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800">
              829-3071
            </text>
          )}
        </svg>
      );
    case 'play-the-guitar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <line x1="60" y1="18" x2="60" y2="62" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
          <circle cx="60" cy="76" r="24" fill="#D97706" />
          <circle cx="60" cy="72" r="8" fill="#451A03" />
        </svg>
      );
    case 'listen-to-music':
    case 'music':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="40" cy="82" r="12" fill="#D91B2B" />
          <circle cx="76" cy="74" r="12" fill="#D91B2B" />
          <path d="M50 82 L50 32 L86 24 L86 74" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'watch-tv':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="18" y="34" width="84" height="54" rx="10" fill="#334155" />
          <rect x="26" y="42" width="68" height="38" rx="6" fill="#BAE6FD" />
          <line x1="48" y1="22" x2="60" y2="34" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <line x1="72" y1="22" x2="60" y2="34" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M48 24 L72 24 L72 44 L94 88 C96 94 90 98 84 98 L36 98 C30 98 24 94 26 88 L48 44 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <path d="M35 76 L85 76 L90 92 L30 92 Z" fill="#10B981" />
        </svg>
      );
    case 'art':
    case 'draw':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M60 22 C34 22 20 42 22 64 C24 84 44 96 64 92 C72 90 74 78 68 72 C64 68 74 62 84 62 C96 62 100 44 90 32 C82 24 70 22 60 22 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="44" cy="44" r="6" fill="#EF4444" />
          <circle cx="64" cy="38" r="6" fill="#3B82F6" />
          <circle cx="40" cy="64" r="6" fill="#10B981" />
          <circle cx="56" cy="76" r="6" fill="#A855F7" />
        </svg>
      );
    case 'math':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="20" y="24" width="80" height="72" rx="14" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3.5" />
          <text x="60" y="68" textAnchor="middle" fill="#1D4ED8" fontSize="26" fontWeight="800">1 + 2 = 3</text>
        </svg>
      );
    case 'pe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#F97316" stroke="#9A3412" strokeWidth="4" />
          <line x1="22" y1="60" x2="98" y2="60" stroke="#9A3412" strokeWidth="3" />
          <line x1="60" y1="22" x2="60" y2="98" stroke="#9A3412" strokeWidth="3" />
        </svg>
      );
    case 'social-studies':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />
          <path d="M36 46 Q50 38 56 54 Q46 66 36 58 Z" fill="#22C55E" />
          <path d="M64 38 Q82 40 84 58 Q70 74 62 60 Z" fill="#22C55E" />
        </svg>
      );

    // Unit 5 Actions
    case 'talk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M18 32 C18 24 24 18 32 18 L72 18 C80 18 86 24 86 32 L86 58 C86 66 80 72 72 72 L44 72 L28 84 L30 72 C23 71 18 65 18 58 Z" fill="#3B82F6" />
          <circle cx="40" cy="45" r="4.5" fill="#FFFFFF" />
          <circle cx="52" cy="45" r="4.5" fill="#FFFFFF" />
          <circle cx="64" cy="45" r="4.5" fill="#FFFFFF" />
          <path d="M54 58 C54 52 59 48 65 48 L96 48 C102 48 106 52 106 58 L106 78 C106 84 102 88 96 88 L88 88 L92 98 L76 88 L65 88 C59 88 54 84 54 78 Z" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
    case 'sing':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="52" cy="42" r="18" fill="#475569" />
          <line x1="34" y1="42" x2="70" y2="42" stroke="#94A3B8" strokeWidth="3" />
          <path d="M44 58 L60 58 L56 96 L48 96 Z" fill="#1E293B" />
          <circle cx="88" cy="48" r="7" fill="#D91B2B" />
          <path d="M93 48 L93 24 L106 20 L106 30 L93 34" fill="none" stroke="#D91B2B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'dance':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="28" r="11" fill="#FDBA74" />
          <path d="M36 46 Q60 38 84 44" fill="none" stroke="#EC4899" strokeWidth="7" strokeLinecap="round" />
          <polygon points="50,44 70,44 82,76 38,76" fill="#EC4899" />
          <path d="M52 76 L44 100 M68 76 L80 96" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="30" r="4" fill="#FACC15" />
          <circle cx="94" cy="28" r="4" fill="#3B82F6" />
        </svg>
      );
    case 'eat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="64" r="34" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="4" />
          <circle cx="60" cy="64" r="22" fill="#FEF3C7" />
          <circle cx="54" cy="60" r="8" fill="#EF4444" />
          <circle cx="68" cy="66" r="7" fill="#22C55E" />
          <path d="M18 32 L18 92 M14 32 L14 50 M22 32 L22 50" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <path d="M102 32 L102 92 M102 32 C108 38 108 54 102 58" fill="#64748B" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'drink':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="36,36 84,36 76,98 44,98" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="41,56 79,56 74,94 46,94" fill="#FB923C" />
          <path d="M68 18 L60 72" stroke="#D91B2B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="52" cy="72" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    case 'sleep':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 30 A24 24 0 1 0 64 68 A19 19 0 1 1 36 30 Z" fill="#FACC15" />
          <rect x="20" y="68" width="80" height="24" rx="8" fill="#6366F1" />
          <rect x="24" y="58" width="24" height="12" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="82" y="42" fill="#475569" fontSize="18" fontWeight="800">Z</text>
          <text x="95" y="30" fill="#64748B" fontSize="14" fontWeight="800">z</text>
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="60,18 92,46 60,78 28,46" fill="#EF4444" />
          <polygon points="60,18 92,46 60,46" fill="#FACC15" />
          <polygon points="28,46 60,46 60,78" fill="#3B82F6" />
          <path d="M60 78 Q50 92 66 102" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // Unit 6 Rooms
    case 'bedroom':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="16" y="22" width="88" height="76" rx="10" fill="#EFF6FF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="24" y="44" width="10" height="44" rx="3" fill="#92400E" />
          <rect x="86" y="56" width="10" height="32" rx="3" fill="#92400E" />
          <rect x="34" y="60" width="52" height="20" rx="4" fill="#38BDF8" />
          <rect x="34" y="50" width="18" height="10" rx="4" fill="#FFFFFF" />
          <rect x="64" y="28" width="22" height="18" rx="3" fill="#BAE6FD" stroke="#60A5FA" strokeWidth="2" />
        </svg>
      );
    case 'bathroom':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M22 58 L98 58 L92 84 C90 92 82 94 60 94 C38 94 30 92 28 84 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          <path d="M84 58 L84 32 Q84 22 72 22 L66 22" fill="none" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="46" r="7" fill="#BAE6FD" />
          <circle cx="58" cy="40" r="9" fill="#E0F2FE" />
          <circle cx="70" cy="48" r="6" fill="#BAE6FD" />
        </svg>
      );
    case 'living-room':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="16" y="20" width="88" height="78" rx="10" fill="#FEF3C7" stroke="#E2E8F0" strokeWidth="2.5" />
          <rect x="28" y="52" width="64" height="28" rx="8" fill="#10B981" />
          <rect x="20" y="62" width="12" height="22" rx="5" fill="#059669" />
          <rect x="88" y="62" width="12" height="22" rx="5" fill="#059669" />
          <polygon points="48,28 72,28 76,40 44,40" fill="#F59E0B" />
          <line x1="60" y1="40" x2="60" y2="50" stroke="#78350F" strokeWidth="3" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="22" y="34" width="76" height="62" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
          <rect x="22" y="34" width="76" height="16" rx="4" fill="#EF4444" />
          <circle cx="38" cy="42" r="4" fill="#FFFFFF" />
          <circle cx="52" cy="42" r="4" fill="#FFFFFF" />
          <circle cx="82" cy="42" r="4" fill="#FFFFFF" />
          <rect x="34" y="60" width="52" height="26" rx="4" fill="#1E293B" />
          <rect x="40" y="66" width="40" height="14" rx="2" fill="#FDBA74" />
        </svg>
      );

    // Unit 7 Meals & Daily Routine
    case 'breakfast':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="76" rx="42" ry="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="60" cy="68" rx="28" ry="11" fill="#D97706" />
          <ellipse cx="60" cy="58" rx="26" ry="10" fill="#F59E0B" />
          <rect x="53" y="48" width="14" height="8" rx="2" fill="#FEF08A" />
        </svg>
      );
    case 'lunch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="22,68 60,30 98,68" fill="#F59E0B" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          <rect x="24" y="68" width="72" height="9" rx="4" fill="#22C55E" />
          <rect x="24" y="77" width="72" height="9" rx="4" fill="#EF4444" />
          <rect x="22" y="86" width="76" height="12" rx="5" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
        </svg>
      );
    case 'snack':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="58" cy="62" r="34" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <circle cx="46" cy="52" r="5" fill="#451A03" />
          <circle cx="68" cy="48" r="4.5" fill="#451A03" />
          <circle cx="52" cy="74" r="5" fill="#451A03" />
          <circle cx="72" cy="70" r="5" fill="#451A03" />
          <circle cx="60" cy="60" r="4" fill="#451A03" />
        </svg>
      );
    case 'dinner':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="64" r="36" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3.5" />
          <ellipse cx="52" cy="66" rx="18" ry="13" fill="#B45309" />
          <rect x="68" y="62" width="16" height="8" rx="4" fill="#FEF3C7" />
          <circle cx="52" cy="46" r="8" fill="#22C55E" />
          <circle cx="72" cy="48" r="7" fill="#F97316" />
        </svg>
      );
    case 'wake-up':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="64" r="32" fill="#FFFFFF" stroke="#D91B2B" strokeWidth="6" />
          <circle cx="34" cy="34" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="86" cy="34" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <line x1="60" y1="64" x2="60" y2="44" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="64" x2="76" y2="64" stroke="#D91B2B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'go-to-school':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="28" y="30" width="64" height="68" rx="18" fill="#D91B2B" />
          <rect x="38" y="58" width="44" height="28" rx="8" fill="#FCA5A5" />
          <path d="M44 30 A16 16 0 0 1 76 30" fill="none" stroke="#991B1B" strokeWidth="6" />
          <rect x="52" y="46" width="16" height="8" rx="3" fill="#FACC15" />
        </svg>
      );
    case 'come-home':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="60,20 100,52 20,52" fill="#D91B2B" />
          <rect x="28" y="52" width="64" height="44" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <rect x="50" y="68" width="20" height="28" fill="#92400E" />
          <path d="M12 82 L32 82 L32 76 L44 86 L32 96 L32 90 L12 90 Z" fill="#10B981" />
        </svg>
      );
    case 'go-to-bed':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="16" y="20" width="88" height="80" rx="14" fill="#1E293B" />
          <path d="M46 32 A18 18 0 1 0 68 58 A14 14 0 1 1 46 32 Z" fill="#FDE047" />
          <polygon points="82,32 85,39 92,39 86,43 88,50 82,46 76,50 78,43 72,39 79,39" fill="#FACC15" />
          <rect x="24" y="68" width="72" height="20" rx="5" fill="#38BDF8" />
          <rect x="26" y="60" width="20" height="10" rx="4" fill="#FFFFFF" />
        </svg>
      );

    // Unit 8 Classes
    case 'karate-class':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 26 L54 34 L60 44 L66 34 L84 26 L100 48 L88 58 L80 48 L80 94 L40 94 L40 48 L32 58 L20 48 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" strokeLinejoin="round" />
          <rect x="38" y="62" width="44" height="10" rx="3" fill="#1E293B" />
          <path d="M56 72 L46 90 M64 72 L74 90" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'dance-class':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M34 46 C26 68 38 90 54 90 C62 90 64 74 58 60 L48 44 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="3" />
          <path d="M72 44 C64 62 66 90 78 90 C94 90 96 64 84 44 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="3" />
          <path d="M36 52 Q48 64 56 50 M72 52 Q82 64 88 50" fill="none" stroke="#DB2777" strokeWidth="2.5" />
        </svg>
      );
    case 'swimming-class':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="18" y="54" width="84" height="42" rx="12" fill="#38BDF8" />
          <path d="M22 66 Q36 58 50 66 Q64 74 78 66 Q92 58 98 66" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="40" r="11" fill="#FDBA74" />
          <rect x="38" y="34" width="24" height="8" rx="4" fill="#D91B2B" />
        </svg>
      );

    // Check Up 1 Phonics
    case 'cave':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M18 96 C20 42 42 22 60 22 C78 22 100 42 102 96 Z" fill="#64748B" />
          <path d="M38 96 C38 64 48 50 60 50 C72 50 82 64 82 96 Z" fill="#0F172A" />
        </svg>
      );
    case 'cub':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="34" cy="36" r="12" fill="#92400E" />
          <circle cx="86" cy="36" r="12" fill="#92400E" />
          <circle cx="60" cy="62" r="32" fill="#B45309" />
          <ellipse cx="60" cy="70" rx="14" ry="11" fill="#FDE68A" />
          <circle cx="48" cy="54" r="4.5" fill="#1E293B" />
          <circle cx="72" cy="54" r="4.5" fill="#1E293B" />
          <circle cx="60" cy="66" r="4.5" fill="#1E293B" />
        </svg>
      );
    case 'girl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="30" cy="46" r="12" fill="#78350F" />
          <circle cx="90" cy="46" r="12" fill="#78350F" />
          <circle cx="60" cy="60" r="28" fill="#FDBA74" />
          <path d="M32 54 C36 32 84 32 88 54 C76 42 44 42 32 54 Z" fill="#78350F" />
          <circle cx="50" cy="60" r="4" fill="#1E293B" />
          <circle cx="70" cy="60" r="4" fill="#1E293B" />
          <path d="M52 74 Q60 82 68 74" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'game':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="26" y="26" width="68" height="68" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
          <circle cx="44" cy="44" r="6" fill="#D91B2B" />
          <circle cx="76" cy="44" r="6" fill="#D91B2B" />
          <circle cx="60" cy="60" r="6" fill="#D91B2B" />
          <circle cx="44" cy="76" r="6" fill="#D91B2B" />
          <circle cx="76" cy="76" r="6" fill="#D91B2B" />
        </svg>
      );
    case 'jam':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="34" y="34" width="52" height="62" rx="12" fill="#FB7185" stroke="#E11D48" strokeWidth="3" />
          <rect x="38" y="22" width="44" height="14" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <rect x="42" y="52" width="36" height="24" rx="5" fill="#FFFFFF" />
          <circle cx="60" cy="64" r="6" fill="#E11D48" />
        </svg>
      );
    case 'jug':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M44 26 L72 26 L76 40 C86 48 88 94 74 96 L42 96 C28 94 30 48 40 40 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M76 44 C96 44 96 78 78 78" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'hippo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="38" cy="34" r="9" fill="#94A3B8" />
          <circle cx="82" cy="34" r="9" fill="#94A3B8" />
          <ellipse cx="60" cy="56" rx="30" ry="26" fill="#94A3B8" />
          <ellipse cx="60" cy="74" rx="34" ry="20" fill="#CBD5E1" />
          <circle cx="46" cy="48" r="4" fill="#1E293B" />
          <circle cx="74" cy="48" r="4" fill="#1E293B" />
          <circle cx="48" cy="72" r="4" fill="#475569" />
          <circle cx="72" cy="72" r="4" fill="#475569" />
        </svg>
      );
    case 'hose':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="52" cy="64" r="28" fill="none" stroke="#22C55E" strokeWidth="10" />
          <circle cx="52" cy="64" r="16" fill="none" stroke="#16A34A" strokeWidth="8" />
          <path d="M76 48 L96 34" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
          <path d="M98 30 L108 24 M100 36 L110 34" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'king':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="22,82 22,38 44,58 60,30 76,58 98,38 98,82" fill="#FACC15" stroke="#CA8A04" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="60" cy="64" r="6" fill="#D91B2B" />
          <circle cx="38" cy="68" r="5" fill="#2563EB" />
          <circle cx="82" cy="68" r="5" fill="#10B981" />
        </svg>
      );
    case 'kitten':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="30,52 34,24 54,40" fill="#FDBA74" />
          <polygon points="90,52 86,24 66,40" fill="#FDBA74" />
          <circle cx="60" cy="64" r="30" fill="#FDBA74" />
          <circle cx="48" cy="58" r="4.5" fill="#1E293B" />
          <circle cx="72" cy="58" r="4.5" fill="#1E293B" />
          <polygon points="56,66 64,66 60,72" fill="#EC4899" />
          <line x1="22" y1="64" x2="38" y2="66" stroke="#9A3412" strokeWidth="2.5" />
          <line x1="98" y1="64" x2="82" y2="66" stroke="#9A3412" strokeWidth="2.5" />
        </svg>
      );
    case 'six':
      return <NumberBlock value="6" bg="#8B5CF6" />;
    case 'box':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="24" y="34" width="72" height="62" rx="8" fill="#D97706" stroke="#92400E" strokeWidth="3.5" />
          <rect x="20" y="28" width="80" height="16" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <line x1="60" y1="28" x2="60" y2="96" stroke="#FEF3C7" strokeWidth="6" />
        </svg>
      );

    // Check Up 2 Phonics
    case 'black':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#0F172A" />
          <path d="M40 44 Q52 34 66 40" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'blob':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M48 26 C70 18 96 34 94 58 C92 84 68 98 44 92 C22 86 18 58 28 42 C34 32 40 28 48 26 Z" fill="#8B5CF6" />
          <circle cx="48" cy="54" r="4.5" fill="#FFFFFF" />
          <circle cx="68" cy="54" r="4.5" fill="#FFFFFF" />
          <path d="M52 68 Q58 74 64 68" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'clam':
    case 'shell':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M20 68 C20 34 42 24 60 24 C78 24 100 34 100 68 L84 90 L36 90 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="60" y1="24" x2="60" y2="90" stroke="#D97706" strokeWidth="2.5" />
          <line x1="42" y1="30" x2="50" y2="90" stroke="#D97706" strokeWidth="2.5" />
          <line x1="78" y1="30" x2="70" y2="90" stroke="#D97706" strokeWidth="2.5" />
        </svg>
      );
    case 'flag':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <line x1="32" y1="20" x2="32" y2="100" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <polygon points="34,24 94,40 34,58" fill="#D91B2B" />
        </svg>
      );
    case 'fly':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="44" cy="44" rx="18" ry="11" fill="#E0F2FE" stroke="#64748B" strokeWidth="2.5" transform="rotate(-25 44 44)" />
          <ellipse cx="76" cy="44" rx="18" ry="11" fill="#E0F2FE" stroke="#64748B" strokeWidth="2.5" transform="rotate(25 76 44)" />
          <ellipse cx="60" cy="64" rx="16" ry="22" fill="#334155" />
          <circle cx="54" cy="48" r="5" fill="#EF4444" />
          <circle cx="66" cy="48" r="5" fill="#EF4444" />
        </svg>
      );
    case 'brush':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <g transform="rotate(-35 60 60)">
            <rect x="53" y="48" width="14" height="50" rx="6" fill="#D97706" />
            <rect x="50" y="38" width="20" height="14" rx="2" fill="#94A3B8" />
            <path d="M50 38 C46 22 60 12 60 12 C60 12 74 22 70 38 Z" fill="#D91B2B" />
          </g>
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M28 48 C20 34 36 22 60 22 C84 22 100 34 92 48 L88 94 L32 94 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      );
    case 'crab':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="68" rx="30" ry="22" fill="#EF4444" />
          <circle cx="34" cy="38" r="11" fill="#DC2626" />
          <circle cx="86" cy="38" r="11" fill="#DC2626" />
          <circle cx="50" cy="56" r="4" fill="#1E293B" />
          <circle cx="70" cy="56" r="4" fill="#1E293B" />
          <path d="M30 74 L16 82 M32 82 L20 92 M90 74 L104 82 M88 82 L100 92" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'crayon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <g transform="rotate(-35 60 60)">
            <rect x="48" y="38" width="24" height="58" rx="4" fill="#2563EB" />
            <polygon points="48,38 72,38 60,16" fill="#1D4ED8" />
            <rect x="48" y="52" width="24" height="26" fill="#1E40AF" />
          </g>
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="42" cy="40" r="12" fill="#22C55E" />
          <circle cx="78" cy="40" r="12" fill="#22C55E" />
          <ellipse cx="60" cy="66" rx="36" ry="26" fill="#22C55E" />
          <circle cx="42" cy="40" r="6" fill="#FFFFFF" />
          <circle cx="78" cy="40" r="6" fill="#FFFFFF" />
          <circle cx="42" cy="40" r="3" fill="#1E293B" />
          <circle cx="78" cy="40" r="3" fill="#1E293B" />
          <path d="M42 70 Q60 82 78 70" fill="none" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'friend':
    case 'story-hand':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="42" cy="44" r="14" fill="#FDBA74" />
          <circle cx="78" cy="44" r="14" fill="#F59E0B" />
          <path d="M22 94 C22 72 62 72 62 94" fill="#3B82F6" />
          <path d="M58 94 C58 72 98 72 98 94" fill="#10B981" />
          <path d="M52 24 C56 18 64 18 64 24 C64 18 72 18 76 24 C76 32 64 38 64 38 C64 38 52 32 52 24 Z" fill="#EF4444" />
        </svg>
      );

    // Check Up 3 Phonics
    case 'sheep':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="44" cy="52" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="74" cy="52" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="60" cy="40" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="60" cy="68" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <ellipse cx="60" cy="62" rx="16" ry="18" fill="#334155" />
          <circle cx="54" cy="58" r="3" fill="#FFFFFF" />
          <circle cx="66" cy="58" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'chair':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="34" y="22" width="52" height="36" rx="6" fill="#B45309" />
          <rect x="30" y="58" width="60" height="12" rx="4" fill="#D97706" />
          <rect x="36" y="70" width="8" height="30" rx="2" fill="#92400E" />
          <rect x="76" y="70" width="8" height="30" rx="2" fill="#92400E" />
        </svg>
      );
    case 'chin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="54" r="34" fill="#FDBA74" />
          <circle cx="48" cy="46" r="4" fill="#1E293B" />
          <circle cx="72" cy="46" r="4" fill="#1E293B" />
          <path d="M50 62 Q60 68 70 62" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M46 82 Q60 92 74 82" fill="none" stroke="#D91B2B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'three':
      return <NumberBlock value="3" bg="#10B981" />;
    case 'think':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M36 48 C24 48 22 30 36 28 C40 16 64 14 74 24 C90 22 98 38 88 48 C96 58 84 72 70 68 L44 68 C30 70 26 56 36 48 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
          <circle cx="40" cy="82" r="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="30" cy="94" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="60" y="52" textAnchor="middle" fill="#0369A1" fontSize="24" fontWeight="800">?</text>
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M22 68 C22 44 48 36 74 44 C92 50 96 68 96 76 L26 76 C22 76 22 72 22 68 Z" fill="#0EA5E9" />
          <polygon points="88,68 106,52 106,78" fill="#0284C7" />
          <circle cx="42" cy="58" r="4" fill="#1E293B" />
          <path d="M54 36 Q50 22 40 22 M58 36 Q62 22 72 22" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'wheel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="none" stroke="#1E293B" strokeWidth="10" />
          <circle cx="60" cy="60" r="10" fill="#D91B2B" />
          <line x1="60" y1="22" x2="60" y2="98" stroke="#64748B" strokeWidth="4" />
          <line x1="22" y1="60" x2="98" y2="60" stroke="#64748B" strokeWidth="4" />
        </svg>
      );
    case 'photo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="20" y="34" width="80" height="56" rx="10" fill="#334155" />
          <rect x="44" y="24" width="32" height="12" rx="4" fill="#475569" />
          <circle cx="60" cy="62" r="18" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="84" cy="46" r="4" fill="#FACC15" />
        </svg>
      );

    // Check Up 4 Phonics
    case 'rain':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M32 62 C20 62 18 44 30 42 C34 26 58 24 68 34 C84 30 98 44 90 58 C92 62 84 62 80 62 Z" fill="#94A3B8" />
          <line x1="38" y1="74" x2="32" y2="92" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="74" x2="54" y2="92" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="82" y1="74" x2="76" y2="92" stroke="#0EA5E9" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );
    case 'beach':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="84" cy="30" r="13" fill="#FACC15" />
          <path d="M16 74 Q60 64 104 74 L104 98 L16 98 Z" fill="#FDE68A" />
          <path d="M16 66 Q40 58 64 66 Q84 72 104 66 L104 76 Q60 66 16 76 Z" fill="#38BDF8" />
          <line x1="48" y1="42" x2="48" y2="82" stroke="#92400E" strokeWidth="4" />
          <path d="M24 44 Q48 20 72 44 Z" fill="#EF4444" />
        </svg>
      );
    case 'candy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="18,46 38,60 18,74" fill="#F472B6" />
          <polygon points="102,46 82,60 102,74" fill="#F472B6" />
          <rect x="34" y="42" width="52" height="36" rx="18" fill="#EC4899" />
          <line x1="50" y1="42" x2="50" y2="78" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="70" y1="42" x2="70" y2="78" stroke="#FFFFFF" strokeWidth="5" />
        </svg>
      );
    case 'cry':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="40" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" />
          <path d="M40 50 L50 54 M80 50 L70 54" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M42 58 L42 78 M78 58 L78 78" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
          <path d="M46 78 Q60 68 74 78" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'pie':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="70" rx="42" ry="22" fill="#FDE68A" stroke="#D97706" strokeWidth="4" />
          <ellipse cx="60" cy="64" rx="34" ry="15" fill="#F59E0B" />
          <line x1="36" y1="58" x2="84" y2="70" stroke="#B45309" strokeWidth="3" />
          <line x1="36" y1="70" x2="84" y2="58" stroke="#B45309" strokeWidth="3" />
        </svg>
      );
    case 'glue':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <polygon points="52,18 68,18 64,34 56,34" fill="#F97316" />
          <rect x="38" y="34" width="44" height="62" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3.5" />
          <rect x="44" y="52" width="32" height="28" rx="4" fill="#DBEAFE" />
          <path d="M60 58 C56 64 54 67 54 70 C54 73 57 76 60 76 C63 76 66 73 66 70 C66 67 64 64 60 58 Z" fill="#2563EB" />
        </svg>
      );
    case 'juice':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="36" y="34" width="48" height="62" rx="8" fill="#FB923C" stroke="#EA580C" strokeWidth="3" />
          <circle cx="60" cy="64" r="14" fill="#FACC15" />
          <path d="M64 16 L60 34" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    // Stories & Values (clean vector badges matching Everybody Up style)
    case 'story-ouch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
          <rect x="36" y="34" width="48" height="16" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" transform="rotate(-12 60 42)" />
          <circle cx="48" cy="58" r="4" fill="#1E293B" />
          <circle cx="72" cy="58" r="4" fill="#1E293B" />
          <ellipse cx="60" cy="74" rx="7" ry="6" fill="#1E293B" />
        </svg>
      );
    case 'story-ask':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="4" />
          <text x="60" y="76" textAnchor="middle" fill="#1D4ED8" fontSize="48" fontWeight="800">?</text>
        </svg>
      );
    case 'story-leg':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <rect x="24" y="42" width="72" height="36" rx="16" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" transform="rotate(-25 60 60)" />
          <rect x="44" y="48" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" transform="rotate(-25 60 60)" />
        </svg>
      );
    case 'story-no-thanks':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="38" fill="#FFF1F2" stroke="#D91B2B" strokeWidth="4" />
          <path d="M44 44 L76 76 M76 44 L44 76" stroke="#D91B2B" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'value-kind':
    case 'value-polite':
    case 'value-nice':
    case 'value-friendly':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="40" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3.5" />
          <path d="M60 82 C60 82 32 64 32 48 C32 39 40 34 48 34 C54 34 58 38 60 42 C62 38 66 34 72 34 C80 34 88 39 88 48 C88 64 60 82 60 82 Z" fill="#D91B2B" />
        </svg>
      );
    case 'value-careful':
    case 'value-safe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <path d="M60 20 L94 34 L90 70 C88 86 60 100 60 100 C60 100 32 86 30 70 L26 34 Z" fill="#10B981" stroke="#047857" strokeWidth="3.5" />
          <path d="M46 60 L56 70 L76 48" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'value-helpful':
    case 'value-healthy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <circle cx="60" cy="60" r="40" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
          <polygon points="60,28 68,48 90,48 72,62 78,84 60,70 42,84 48,62 30,48 52,48" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
        </svg>
      );

    default:
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Word Card
          </span>
          <span className="text-lg font-extrabold text-slate-800 mt-1">
            {word}
          </span>
        </div>
      );
  }
}

const AVAILABLE_STATIC_IMAGES = new Set<string>();

export const VocabularyIllustration: React.FC<VocabularyIllustrationProps> = ({
  item,
  size = 'lg',
}) => {
  const [hasImageError, setHasImageError] = React.useState(false);

  React.useEffect(() => {
    setHasImageError(false);
  }, [item.id]);

  const sizeClass =
    size === 'sm'
      ? 'w-14 h-14 p-1.5 rounded-xl'
      : size === 'md'
      ? 'w-24 h-24 p-2.5 rounded-2xl'
      : 'w-40 h-40 sm:w-44 sm:h-44 p-4 rounded-2xl';

  const customArtwork = renderArtwork(item.visualId, item.word);
  const shouldLoadImg =
    Boolean(item.image) &&
    AVAILABLE_STATIC_IMAGES.has(item.image) &&
    !hasImageError;

  return (
    <div
      className={`${sizeClass} mx-auto bg-[#FFFDF8] border border-slate-200/80 flex items-center justify-center overflow-hidden shadow-2xs`}
    >
      {shouldLoadImg ? (
        <img
          src={item.image}
          alt={item.word}
          referrerPolicy="no-referrer"
          onError={() => setHasImageError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        customArtwork
      )}
    </div>
  );
};
