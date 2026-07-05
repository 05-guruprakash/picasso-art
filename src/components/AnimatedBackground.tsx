import Box from '@mui/material/Box';

export default function AnimatedBackground() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        '& .blob': {
          position: 'absolute',
          borderRadius: '50%',
          filter: 'blur(100px)',
          opacity: 0.12,
          willChange: 'transform',
        },
        '& .blob-1': {
          width: 600,
          height: 600,
          top: '-10%',
          left: '-5%',
          background: 'var(--mui-palette-primary-main)',
          animation: 'drift1 28s ease-in-out infinite',
        },
        '& .blob-2': {
          width: 500,
          height: 500,
          bottom: '10%',
          right: '-5%',
          background: 'var(--mui-palette-secondary-main)',
          animation: 'drift2 34s ease-in-out infinite',
        },
        '& .blob-3': {
          width: 400,
          height: 400,
          top: '40%',
          left: '40%',
          background: 'var(--mui-palette-primary-light)',
          animation: 'drift3 22s ease-in-out infinite',
        },
        '@keyframes drift1': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(80px, -60px) scale(1.05)' },
          '66%': { transform: 'translate(-40px, 80px) scale(0.95)' },
        },
        '@keyframes drift2': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-70px, 50px) scale(1.08)' },
          '66%': { transform: 'translate(60px, -80px) scale(0.92)' },
        },
        '@keyframes drift3': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(-100px, -60px) scale(1.1)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '& .blob': { animation: 'none' },
        },
      }}
    >
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
    </Box>
  );
}
