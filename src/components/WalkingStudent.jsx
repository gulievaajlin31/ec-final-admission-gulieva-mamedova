// src/components/WalkingStudent.jsx
// Анимированный абитуриент, который шагает к колледжу.
// Нарисован на SVG и анимирован только CSS (см. WalkingStudent.css), без библиотек.
//
// <StudentFigure />   сам человечек (группа <svg>), его можно вставить в любую сцену
// <WalkerScene />     готовая сцена. variant:
//   'loop'        идёт к колледжу по кругу, у входа получает шапку выпускника (герой страницы)
//   'transition'  один быстрый проход (оверлей при смене страницы)
//   'lost'        ходит туда-сюда у указателя (страница 404)
import { useLanguage } from '../i18n/LanguageContext';
import './WalkingStudent.css';

export function StudentFigure({ withCap = false }) {
  return (
    <svg className="ws-figure" viewBox="0 0 60 100" width="42" height="70" overflow="visible">
      <g className="ws-body">
        {/* Дальняя рука и нога рисуются первыми, чтобы оказаться «сзади» */}
        <g className="ws-limb ws-arm ws-arm--back">
          <line x1="30" y1="38" x2="30" y2="56" stroke="#2a4fa6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="58" r="2.6" fill="#e2b48c" />
        </g>
        <g className="ws-limb ws-leg ws-leg--back">
          <line x1="30" y1="60" x2="30" y2="86" stroke="#142045" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="30" cy="89" rx="6" ry="3" fill="#0b1328" />
        </g>

        {/* Рюкзак */}
        <rect x="13" y="36" width="11" height="21" rx="4" fill="#9b1b3d" />
        <rect x="14.5" y="47" width="8" height="5" rx="2" fill="#7a1430" />

        {/* Туловище */}
        <rect x="22" y="33" width="17" height="31" rx="7" fill="#3b6fd8" />
        <line x1="25" y1="35" x2="31" y2="56" stroke="#7a1430" strokeWidth="2.2" strokeLinecap="round" />

        <g className="ws-limb ws-leg ws-leg--front">
          <line x1="30" y1="60" x2="30" y2="86" stroke="#24356b" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="30" cy="89" rx="6" ry="3" fill="#0f1a33" />
        </g>

        {/* Голова */}
        <circle cx="31" cy="22" r="10" fill="#f1c7a1" />
        <path d="M21 22 C20 11 30 7 37 10 C41 12 42 16 41 19 C35 16 28 16 24 23 Z" fill="#2a1d17" />
        <circle cx="36" cy="22" r="1.3" fill="#0f1a33" />
        <path d="M34 27 Q36.5 29 39 26.5" fill="none" stroke="#0f1a33" strokeWidth="1.3" strokeLinecap="round" />

        {/* Шапка выпускника — появляется у входа в колледж */}
        {withCap && (
          <g className="ws-cap">
            <polygon points="18,13 31,7 44,13 31,19" fill="#0f1a33" />
            <rect x="25" y="14" width="12" height="5" rx="1.5" fill="#0f1a33" />
            <line x1="44" y1="13" x2="45" y2="21" stroke="#e3b341" strokeWidth="1.5" />
            <circle cx="45" cy="22" r="1.6" fill="#e3b341" />
          </g>
        )}

        <g className="ws-limb ws-arm ws-arm--front">
          <line x1="30" y1="38" x2="30" y2="56" stroke="#2f5fcc" strokeWidth="5" strokeLinecap="round" />
          <circle cx="30" cy="58" r="2.6" fill="#f1c7a1" />
        </g>
      </g>
    </svg>
  );
}

function College() {
  return (
    <g className="ws-college">
      {/* Флаг на крыше */}
      <line x1="355" y1="56" x2="355" y2="28" stroke="#0f1a33" strokeWidth="2" />
      <path className="ws-flag" d="M356 29 L376 33 L356 39 Z" fill="#9b1b3d" />

      <polygon points="298,90 355,56 412,90" fill="#13204a" />
      <text x="355" y="83" textAnchor="middle" className="ws-college__sign">
        E|C
      </text>
      <rect x="304" y="90" width="102" height="60" fill="#ffffff" stroke="#13204a" strokeWidth="2" />
      {[314, 330, 372, 388].map((x) => (
        <rect key={x} x={x} y="98" width="8" height="52" rx="2" fill="#dfe6f5" />
      ))}
      <rect className="ws-door" x="346" y="114" width="18" height="36" rx="3" fill="#9b1b3d" />
      <circle cx="360" cy="133" r="1.4" fill="#f6d36b" />
    </g>
  );
}

function Signpost() {
  const { t } = useLanguage();
  return (
    <g className="ws-signpost">
      <rect className="ws-pole" x="207" y="66" width="6" height="84" rx="2" fill="#13204a" />
      <path d="M214 72 H262 L272 81 L262 90 H214 Z" fill="#3b6fd8" />
      <text x="241" y="85" textAnchor="middle" className="ws-signpost__text">
        {t('scene.there')}
      </text>
      <path d="M206 96 H158 L148 105 L158 114 H206 Z" fill="#9b1b3d" />
      <text x="179" y="109" textAnchor="middle" className="ws-signpost__text">
        {t('scene.here')}
      </text>
      <text x="210" y="58" textAnchor="middle" className="ws-signpost__q">
        ?
      </text>
    </g>
  );
}

export default function WalkerScene({ variant = 'loop', className = '' }) {
  const { t } = useLanguage();
  const isLost = variant === 'lost';

  return (
    <svg
      className={`ws-scene ws-scene--${variant} ${className}`}
      viewBox="0 0 420 170"
      role="img"
      aria-label={
        isLost
          ? t('scene.lost')
          : t('scene.walk')
      }
    >
      {/* Облака */}
      <g className="ws-clouds" fill="#ffffff" opacity="0.9">
        <ellipse cx="70" cy="30" rx="22" ry="8" />
        <ellipse cx="86" cy="25" rx="14" ry="8" />
        <ellipse cx="230" cy="40" rx="18" ry="6" />
        <ellipse cx="243" cy="36" rx="11" ry="6" />
      </g>

      {/* Деревья на фоне */}
      <g opacity="0.85">
        <rect x="58" y="118" width="4" height="32" fill="#8a6a4f" />
        <circle cx="60" cy="112" r="15" fill="#bcd3f5" />
        {!isLost && (
          <>
            <rect x="248" y="124" width="4" height="26" fill="#8a6a4f" />
            <circle cx="250" cy="118" r="12" fill="#c9daf6" />
          </>
        )}
      </g>

      {/* Земля и пунктирная дорожка, как на маршруте поступления */}
      <line className="ws-ground" x1="0" y1="150" x2="420" y2="150" stroke="#d5dcea" strokeWidth="2" />
      <line
        className="ws-trail"
        x1="12"
        y1="156"
        x2={isLost ? 408 : 350}
        y2="156"
        stroke="#13204a"
        strokeWidth="2.5"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />

      {isLost ? <Signpost /> : <College />}

      {/* Вспышка «поступил!» у двери */}
      {variant === 'loop' && (
        <g className="ws-sparkles" fill="#e3b341">
          <path d="M330 104 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
          <path d="M385 100 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
          <path d="M372 70 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" />
        </g>
      )}

      {/* Человечек: внешняя группа двигает его по сцене, внутренняя разворачивает */}
      <g className="ws-walker">
        <g className="ws-walker__flip">
          <svg x="0" y="84" width="42" height="70" overflow="visible">
            <StudentFigure withCap={variant === 'loop'} />
          </svg>
        </g>
      </g>
    </svg>
  );
}
