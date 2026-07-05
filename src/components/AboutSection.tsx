import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TranslateIcon from '@mui/icons-material/Translate';
import BoltIcon from '@mui/icons-material/Bolt';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import SportsBasketballOutlinedIcon from '@mui/icons-material/SportsBasketballOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

function BentoTile({
  children,
  delay = 0,
  colSpan = 1,
  rowSpan = 1,
}: {
  children: React.ReactNode;
  delay?: number;
  colSpan?: number;
  rowSpan?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <Box
      ref={ref}
      component={motion.div}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
      sx={{
        gridColumn: { xs: 'span 1', md: `span ${colSpan}` },
        gridRow: { xs: 'auto', md: `span ${rowSpan}` },
        height: '100%',
        minHeight: { xs: 180, md: 'auto' },
        p: { xs: 2.5, md: 4 },
        bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.4s, border-color 0.3s, box-shadow 0.4s',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: ACCENT,
            boxShadow: `0 20px 60px rgba(200,255,0,0.08)`,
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
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <Box
      ref={sectionRef}
      id="about"
      component="section"
      sx={{ py: { xs: 10, md: 16 }, px: { xs: 3, md: 6 }, position: 'relative', overflow: 'hidden' }}
    >
      {/* Background accent - parallax */}
      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          y: parallaxY,
        }}
      >
        <Box
          sx={{
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}10 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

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
              letterSpacing: '0.15em',
              fontSize: '0.7rem',
              fontWeight: 700,
              display: 'block',
              mb: 2,
              fontFamily: '"Inter", sans-serif',
            }}
          >
            About Me
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              maxWidth: 700,
            }}
          >
            <SplitText text="Building digital products with" delay={0.15} duration={0.6} />
            <br />
            <Box component="span" sx={{ color: ACCENT }}>
              <SplitText text="precision & passion" delay={0.5} duration={0.6} />
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 3,
              maxWidth: 600,
              color: 'text.secondary',
              fontFamily: '"Inter", sans-serif',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              lineHeight: 1.7,
            }}
          >
            A software engineer who loves turning complex ideas into elegant, user-friendly solutions.
            I believe great software is built at the intersection of technical excellence and thoughtful design.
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
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {/* Education - Large tile */}
        <BentoTile colSpan={4} rowSpan={2} delay={0.1}>
          <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ xs: 'flex-start', md: 'flex-start' }} gap={3} sx={{ height: '100%' }}>
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 3,
                bgcolor: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0A0A0A',
                flexShrink: 0,
              }}
            >
              <SchoolIcon sx={{ fontSize: 26 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, textTransform: 'uppercase' }}>
                Education
              </Typography>
              <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, mt: 1, mb: 2, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
                Madras Institute of Technology
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3, fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>
                B.Tech Information Technology — Anna University
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} gap={3} flexWrap="wrap">
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif' }}>Aug 2024 – Present</Typography>
                  <Typography sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '1.75rem', color: ACCENT, lineHeight: 1.1 }}>
                    GPA 8.77
                  </Typography>
                </Box>
                <Box sx={{ width: { xs: '100%', sm: 1 }, height: { xs: 1, sm: 55 }, bgcolor: 'divider', borderRadius: 1, flexGrow: 1, maxWidth: { sm: 250 } }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '87.7%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.5, type: 'tween' }}
                    style={{ height: '100%', background: ACCENT, borderRadius: 4 }}
                  />
                </Box>
              </Stack>
              <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography sx={{ fontWeight: 600, mb: 0.5, color: 'text.secondary', fontFamily: '"Inter", sans-serif', fontSize: '0.75rem' }}>
                  Previously
                </Typography>
                <Typography sx={{ fontWeight: 700, fontFamily: '"Inter", sans-serif', fontSize: '0.95rem' }}>
                  Seshasayee Institute of Technology
                </Typography>
                <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.85rem' }}>
                  Diploma in Paper Technology — Gold Medalist with 96.52%
                </Typography>
              </Box>
            </Box>
          </Stack>
        </BentoTile>

        {/* Gold Medal */}
        <BentoTile colSpan={2} rowSpan={1} delay={0.2}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: '100%' }}>
            <Box>
              <Typography sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, textTransform: 'uppercase' }}>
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
                    fontSize: { xs: '2.75rem', md: '3.5rem' },
                    color: '#F59E0B',
                    lineHeight: 1.1,
                  }}
                >
                  #1
                </Typography>
              </motion.div>
              <Typography sx={{ fontWeight: 700, color: '#F59E0B', fontFamily: '"Inter", sans-serif', fontSize: '0.85rem' }}>
                Gold Medalist
              </Typography>
            </Box>
            <EmojiEventsIcon sx={{ fontSize: { xs: 50, md: 70 }, color: '#F59E0B', opacity: 0.2 }} />
          </Stack>
        </BentoTile>

        {/* Languages */}
        <BentoTile colSpan={2} rowSpan={1} delay={0.3}>
          <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 2 }}>
            <TranslateIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <Typography sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, textTransform: 'uppercase' }}>
              Languages
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            {languages.map(({ lang, level, pct }) => (
              <Box key={lang}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography sx={{ fontWeight: 600, fontFamily: '"Inter", sans-serif', fontSize: '0.85rem' }}>
                    {lang}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.75rem' }}>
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
          <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 2.5 }}>
            <BoltIcon sx={{ fontSize: 18, color: ACCENT }} />
            <Typography sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, textTransform: 'uppercase' }}>
              Core Competencies
            </Typography>
          </Stack>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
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
                    py: 0.75,
                    bgcolor: 'transparent',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 100,
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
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
          <Typography sx={{ color: 'text.secondary', letterSpacing: '0.1em', fontSize: '0.65rem', display: 'block', mb: 2.5, fontFamily: '"Inter", sans-serif', fontWeight: 500, textTransform: 'uppercase' }}>
            Beyond Code
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} gap={{ xs: 2, sm: 3 }} flexWrap="wrap">
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <GroupsOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
              <Box>
                <Typography sx={{ fontWeight: 700, fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>
                  Personality Development Association
                </Typography>
                <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.8rem' }}>
                  Front-end Developer & Designer
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <SportsBasketballOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
              <Box>
                <Typography sx={{ fontWeight: 700, fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>
                  National Sports Organisation
                </Typography>
                <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.8rem' }}>
                  Active Member
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <CodeOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
              <Box>
                <Typography sx={{ fontWeight: 700, fontFamily: '"Inter", sans-serif', fontSize: '0.9rem' }}>
                  Technical Symposiums
                </Typography>
                <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.8rem' }}>
                  5x Podium finishes
                </Typography>
              </Box>
            </Box>
          </Stack>
        </BentoTile>
      </Box>
    </Box>
  );
}
