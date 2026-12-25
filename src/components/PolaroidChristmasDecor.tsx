const bulbs = [
  { x: 6, y: 4, color: '#ff5c5c', shine: '#ffe3e3', delay: '0s' },
  { x: 15, y: 7, color: '#ffcc4d', shine: '#fff8d1', delay: '-0.7s' },
  { x: 22, y: 5, color: '#5cc4ff', shine: '#e0f4ff', delay: '-0.35s' },
  { x: 29, y: 2, color: '#4ee696', shine: '#dcffec', delay: '-1.05s' },
  { x: 36, y: 5, color: '#ff5c5c', shine: '#ffe3e3', delay: '0s' },
  { x: 43, y: 7, color: '#ffcc4d', shine: '#fff8d1', delay: '-0.7s' },
  { x: 52, y: 4, color: '#5cc4ff', shine: '#e0f4ff', delay: '-0.35s' },
] as const

const treeOrnaments = [
  { x: 49, y: 59, color: '#ff5c5c', delay: '-0.35s' },
  { x: 52, y: 63, color: '#ffcc4d', delay: '0s' },
  { x: 48, y: 64, color: '#5cc4ff', delay: '-0.7s' },
  { x: 53, y: 68, color: '#ff5c5c', delay: '-1.05s' },
  { x: 49, y: 69, color: '#ffcc4d', delay: '-0.35s' },
] as const

export function PolaroidChristmasDecor({ enabled }: { enabled: boolean }) {
  return (
    <svg
      viewBox="0 0 60 80"
      aria-hidden="true"
      data-enabled={enabled}
      shapeRendering="crispEdges"
      className="pointer-events-none absolute inset-0 z-[2] size-full overflow-visible transition-opacity duration-300 data-[enabled=false]:opacity-0 motion-reduce:transition-none"
    >
      {/* Fairy lights wire draped in two symmetric swags across the top rim */}
      <path
        fill="#1b3545"
        d="M2 1h2v1H2zM4 2h2v1H4zM6 3h2v1H6zM8 4h2v1H8zM10 5h3v1h-3zM13 6h6v1h-6zM19 5h3v1h-3zM22 4h2v1h-2zM24 3h2v1h-2zM26 2h2v1h-2zM28 1h4v1h-4zM32 2h2v1h-2zM34 3h2v1h-2zM36 4h2v1h-2zM38 5h3v1h-3zM41 6h6v1h-6zM47 5h3v1h-3zM50 4h2v1h-2zM52 3h2v1h-2zM54 2h2v1h-2zM56 1h2v1h-2z"
      />

      {/* Blinking pixel bulbs */}
      {bulbs.map(({ x, y, color, shine, delay }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y - 1} width="2" height="1" fill="#2b4454" />
          {/* Unlit glass bulb stays visible between blinks */}
          <rect x={x} y={y} width="2" height="3" fill={color} opacity="0.32" />
          {/* Lit bulb + warm pixel glow blinks on and off */}
          <g
            className="motion-safe:animate-polaroid-blink"
            style={{ animationDelay: delay }}
          >
            <rect
              x={x - 2}
              y={y - 1}
              width="6"
              height="6"
              fill={color}
              opacity="0.18"
            />
            <rect
              x={x - 1}
              y={y}
              width="4"
              height="4"
              fill={color}
              opacity="0.45"
            />
            <rect x={x} y={y} width="2" height="3" fill={color} />
            <rect x={x} y={y} width="1" height="1" fill={shine} />
          </g>
        </g>
      ))}

      {/* Subtle pixel snowflakes in the upper corners */}
      <path
        fill="#eef9ff"
        opacity="0.85"
        d="M5 10h1v3H5zM4 11h3v1H4zM54 10h1v3h-1zM53 11h3v1h-3z"
      />

      {/* Miniature pixel Christmas tree & gift on the bottom-right chin */}
      <g className="drop-shadow-[0_1px_0_#101b3538]">
        {/* Trunk */}
        <path fill="#5c3a32" d="M49 71h3v4h-3z" />
        <path fill="#3d2520" d="M51 71h1v4h-1z" />
        {/* Dark pine silhouette (3 symmetric tiers centered at x=50) */}
        <path
          fill="#103f40"
          d="M50 56h1v1h-1zM49 57h3v1h-3zM48 58h5v1h-5zM47 59h7v1h-7zM46 60h9v1h-9zM48 61h5v1h-5zM47 62h7v1h-7zM46 63h9v1h-9zM45 64h11v1H45zM44 65h13v1H44zM46 66h9v1h-9zM45 67h11v1H45zM44 68h13v1H44zM43 69h15v2H43z"
        />
        {/* Lighter pine layers */}
        <path
          fill="#218066"
          d="M50 57h1v1h-1zM49 58h3v1h-3zM48 59h5v1h-5zM48 62h5v1h-5zM47 63h7v1h-7zM46 64h9v1h-9zM46 67h9v1h-9zM45 68h11v2H45z"
        />
        {/* Snowy branch tips */}
        <path
          fill="#e1fff6"
          d="M46 60h2v1h-2zM53 60h2v1h-2zM44 65h2v1h-2zM55 65h2v1h-2zM43 70h3v1h-3zM55 70h3v1h-3z"
        />
        {/* Star */}
        <path fill="#ffcc58" d="M50 53h1v1h1v1h-1v1h-1v-1h-1v-1h1z" />
        <rect
          x="50"
          y="54"
          width="1"
          height="1"
          fill="#fff6cc"
          className="motion-safe:animate-polaroid-blink"
        />
        {/* Blinking tree ornaments */}
        {treeOrnaments.map(({ x, y, color, delay }) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="1" height="1" fill={color} opacity="0.4" />
            <g
              className="motion-safe:animate-polaroid-blink"
              style={{ animationDelay: delay }}
            >
              <rect
                x={x - 1}
                y={y - 1}
                width="3"
                height="3"
                fill={color}
                opacity="0.28"
              />
              <rect x={x} y={y} width="1" height="1" fill={color} />
            </g>
          </g>
        ))}
        {/* Tiny wrapped gift box beside the trunk */}
        <rect x="42" y="72" width="5" height="3" fill="#e84855" />
        <path fill="#ffcc58" d="M44 72h1v3h-1zM42 73h5v1h-5z" />
        <path fill="#ffe08a" d="M43 71h1v1h-1zM45 71h1v1h-1z" />
      </g>

      {/* Holly leaves & berries on the bottom-left chin */}
      <g>
        <path
          fill="#155e49"
          d="M4 72h3v1h2v2H6v-1H4zM13 72h3v2h-2v1h-3v-2h2z"
        />
        <path
          fill="#28966e"
          d="M5 72h2v1h1v1H6v-1H5zM13 72h2v1h-1v1h-2v-1h1z"
        />
        <path fill="#e84855" d="M9 73h2v2H9zM8 74h1v1H8zM11 74h1v1h-1z" />
        <rect x="9" y="73" width="1" height="1" fill="#ffd1d6" />
      </g>
    </svg>
  )
}
