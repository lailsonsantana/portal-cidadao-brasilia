

export function BrasiliaBanner({
  topText = "Governo de",
  bottomText = "BRASÍLIA",
  bgColor = "#0B4B48",
  className = "",
}) {
  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`inline-flex items-center justify-center gap-6 px-10  text-white select-none ${className}`}
    >
      {/* Brasão de Brasília (Distrito Federal) em SVG Monocromático */}
      <svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-28 w-auto shrink-0"
        aria-label="Brasão de Brasília"
      >
        {/* Coluna/Pilar central estilizado */}
        <path
          d="M110 12 C98 92, 62 152, 14 196 L110 232 Z"
          fill="currentColor"
        />
        <path
          d="M110 12 C122 92, 158 152, 206 196 L110 232 Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Base inferior invertida */}
        <path
          d="M14 196 L110 232 L110 212 Z"
          stroke="currentColor"
          strokeWidth="3"
          fill={bgColor}
        />
        <path
          d="M206 196 L110 232 L110 212 Z"
          fill="currentColor"
        />

        {/* Fundo do Escudo Central */}
        <path
          d="M72 118 H148 V182 C148 196, 130 202, 110 206 C90 202, 72 196, 72 182 Z"
          fill={bgColor}
          stroke="currentColor"
          strokeWidth="3"
        />

        {/* Coroa Mural */}
        <g fill="currentColor">
          <rect x="74" y="110" width="72" height="5" />
          <rect x="76" y="102" width="12" height="8" />
          <rect x="92" y="99" width="14" height="11" />
          <rect x="114" y="99" width="14" height="11" />
          <rect x="132" y="102" width="12" height="8" />
          <rect x="78" y="99" width="3" height="3" />
          <rect x="83" y="99" width="3" height="3" />
          <rect x="94" y="96" width="4" height="3" />
          <rect x="100" y="96" width="4" height="3" />
          <rect x="116" y="96" width="4" height="3" />
          <rect x="122" y="96" width="4" height="3" />
          <rect x="134" y="99" width="3" height="3" />
          <rect x="139" y="99" width="3" height="3" />
        </g>

        {/* Interior branco do Escudo */}
        <path
          d="M77 121 H143 V178 C143 190, 127 195, 110 199 C93 195, 77 190, 77 178 Z"
          fill="currentColor"
        />

        {/* Cruz de Brasília */}
        <g fill={bgColor}>
          <polygon points="110,147 121,158 110,169 99,158" />
          <rect x="108" y="133" width="4" height="16" />
          <polygon points="110,127 104,135 116,135" />
          <rect x="108" y="167" width="4" height="16" />
          <polygon points="110,189 104,181 116,181" />
          <rect x="87" y="156" width="14" height="4" />
          <polygon points="81,158 89,152 89,164" />
          <rect x="119" y="156" width="14" height="4" />
          <polygon points="139,158 131,152 131,164" />
        </g>

        {/* Listel inferior "VENTVRIS VENTIS" */}
        <rect
          x="66"
          y="204"
          width="88"
          height="15"
          rx="1.5"
          fill={bgColor}
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <text
          x="110"
          y="214.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="sans-serif"
          letterSpacing="0.5"
        >
          VENTVRIS VENTIS
        </text>
      </svg>

      {/* Bloco de Texto Institucional */}
      <div className="flex flex-col leading-none">
        <span className="text-xl sm:text-2xl font-normal tracking-tight">
          {topText}
        </span>
        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
          {bottomText}
        </span>
      </div>
    </div>
  );
}