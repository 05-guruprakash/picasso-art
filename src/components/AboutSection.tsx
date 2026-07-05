import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useInView } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TranslateIcon from '@mui/icons-material/Translate';
import BoltIcon from '@mui/icons-material/Bolt';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

function BentoTile({
  children,
  delay = 0,
  colSpan = 1,
  rowSpan = 1,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  colSpan?: number;
  rowSpan?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
      style={{
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
      }}
      className={className}
    >
      <Box
        sx={{
          height: '100%',
          p: { xs: 3, md: 4 },
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.4s, border-color 0.3s, box-shadow 0.4s',
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: ACCENT,
            boxShadow: `0 30px 80px rgba(200,255,0,0.1)`,
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${ACCENT}08 0%, transparent 60%)`,
            opacity: 0,
            transition: 'opacity 0.4s',
          },
          '&:hover::before': { opacity: 1 },
        }}
      >
        {children}
      </Box>
    </motion.div>
  );
}

const languages = [
  { lang: 'Tamil', level: 'Native', pct: 100 },
  { lang: 'English', level: 'Professional', pct: 85 },
  { lang: 'Hindi', level: 'Conversational', pct: 45 },
];

const competencies = [
  'Rapid Learning',
  'Problem Solver',
  'Team Lead',
  'Analytical',
  'Adaptable',
  'Detail-Oriented',
];

export default function AboutSection() {
  return (
    <Box
      id="about"
      component="section"
      sx={{ py: { xs: 10, md: 16 }, px: { xs: 3, md: 6 }, position: 'relative', overflow: 'hidden' }}
    >
      {/* Section header */}
      <Box sx={{ maxWidth: 1400, mx: 'auto', mb: { xs: 8, md: 12 } }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: 'tween' }}
        >
          <Typography
            variant="overline"
            sx={{
              color: ACCENT,
              letterSpacing: '0.2em',
              fontSize: '0.7rem',
              fontWeight: 700,
              display: 'block',
              mb: 2,
            }}
          >
            About Me
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '4rem' },
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
              maxWidth: 800,
            }}
          >
            <SplitText text="Building digital products with" delay={0.15} duration={0.6} />
            <br />
            <Box component="span" sx={{ color: ACCENT }}>
              <SplitText text="precision & passion" delay={0.5} duration={0.6} />
            </Box>
          </Typography>
        </motion.div>
      </Box>

      {/* Bento Grid */}
      <Box
        sx={{
          maxWidth: 1400,
          mx: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(6, 1fr)' },
          gridTemplateRows: { xs: 'auto', md: 'repeat(3, 200px)' },
          gap: 2.5,
        }}
      >
        {/* Education - Large tile */}
        <BentoTile colSpan={4} rowSpan={2} delay={0.1}>
          <Stack direction="row" alignItems="flex-start" gap={3} sx={{ height: '100%' }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 3,
                bgcolor: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0A0A0A',
                flexShrink: 0,
              }}
            >
              <SchoolIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.12em', fontSize: '0.65rem' }}>
                Education
              </Typography>
              <Typography variant="h4" sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, mt: 1, mb: 3, fontSize: '1.5rem' }}>
                Madras Institute of Technology
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                B.Tech Information Technology · Anna University
              </Typography>
              <Stack direction="row" alignItems="center" gap={3} flexWrap="wrap">
                <Box>
                  <Typography variant="caption" color="text.secondary">Aug 2024 – Present</Typography>
                  <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '2rem', color: ACCENT, lineHeight: 1.1 }}>
                    GPA 8.77
                  </Typography>
                </Box>
                <Box sx={{ width: 1, height: 60, bgcolor: 'divider', borderRadius: 1, flexGrow: 1, maxWidth: 300 }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '87.7%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.5, type: 'tween' }}
                    style={{ height: '100%', background: ACCENT, borderRadius: 4 }}
                  />
                </Box>
              </Stack>
              <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, color: 'text.secondary' }}>
                  Previously
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 700 }}>
                  Seshasayee Institute of Technology
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Diploma in Paper Technology · Gold Medalist with 96.52%
                </Typography>
              </Box>
            </Box>
          </Stack>
        </BentoTile>

        {/* Gold Medal */}
        <BentoTile colSpan={2} rowSpan={1} delay={0.2}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: '100%' }}>
            <Box>
              <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem' }}>
                Achievement
              </Typography>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, type: 'tween' }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: '3.5rem', md: '4rem' },
                    color: '#F59E0B',
                    lineHeight: 1,
                  }}
                >
                  #1
                </Typography>
              </motion.div>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#F59E0B' }}>
                Gold Medalist
              </Typography>
            </Box>
            <EmojiEventsIcon sx={{ fontSize: 80, color: '#F59E0B', opacity: 0.2 }} />
          </Stack>
        </BentoTile>

        {/* Languages */}
        <BentoTile colSpan={2} rowSpan={1} delay={0.3}>
          <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 2 }}>
            <TranslateIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
            <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem' }}>
              Languages
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            {languages.map(({ lang, level, pct }) => (
              <Box key={lang}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {lang}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {level}
                  </Typography>
                </Stack>
                <Box sx={{ mt: 0.5, height: 3, bgcolor: 'divider', borderRadius: 100, overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3, type: 'tween' }}
                    style={{ height: '100%', background: ACCENT, borderRadius: 100 }}
                  />
                </Box>
              </Box>
            ))}
          </Stack>
        </BentoTile>

        {/* Competencies */}
        <BentoTile colSpan={3} rowSpan={1} delay={0.4}>
          <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 3 }}>
            <BoltIcon sx={{ fontSize: 20, color: ACCENT }} />
            <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem' }}>
              Core Competencies
            </Typography>
          </Stack>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {competencies.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08, type: 'tween' }}
              >
                <Box
                  sx={{
                    px: 2,
                    py: 1,
                    bgcolor: 'transparent',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 100,
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    fontFamily: '"Syne", sans-serif',
                    transition: 'all 0.25s',
                    '&:hover': { borderColor: ACCENT, color: ACCENT },
                  }}
                >
                  {c}
                </Box>
              </motion.div>
            ))}
          </Box>
        </BentoTile>

        {/* Beyond Code */}
        <BentoTile colSpan={3} rowSpan={1} delay={0.5}>
          <Typography variant="overline" sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', display: 'block', mb: 2 }}>
            Beyond Code
          </Typography>
          <Stack direction="row" gap={4} flexWrap="wrap">
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Personality Development Association
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Front-end Developer & Designer
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                National Sports Organisation
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Active Member
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Technical Symposiums
              </Typography>
              <Typography variant="caption" color="text.secondary">
                5x Podium finishes
              </Typography>
            </Box>
          </Stack>
        </BentoTile>
      </Box>
    </Box>
  );
}
