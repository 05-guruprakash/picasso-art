import { useRef, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import StarIcon from '@mui/icons-material/Star';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

function AnimatedNumber({ value, suffix = '', prefix = '' }: { value: number; suffix?: string; prefix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(value * eased));
      if (step >= steps) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <Typography
      ref={ref}
      component="span"
      sx={{
        fontFamily: '"Syne", sans-serif',
        fontWeight: 800,
        fontSize: { xs: '4rem', md: '6rem' },
        lineHeight: 0.9,
        letterSpacing: '-0.05em',
      }}
    >
      {prefix}{display}{suffix}
    </Typography>
  );
}

const achievements = [
  {
    stat: 96.52,
    suffix: '%',
    label: 'Gold Medal',
    detail: 'Highest academic rank in Diploma program',
    icon: <EmojiEventsIcon sx={{ fontSize: 36 }} />,
    color: '#F59E0B',
  },
  {
    stat: 1,
    prefix: '#',
    label: 'Tournament of Strategies',
    detail: 'College-wide competition winner',
    icon: <MilitaryTechIcon sx={{ fontSize: 36 }} />,
    color: '#5B5BD6',
  },
  {
    stat: 5,
    label: 'Podium Finishes',
    detail: 'Technical symposium achievements',
    icon: <WorkspacePremiumIcon sx={{ fontSize: 36 }} />,
    color: '#0EA5E9',
  },
  {
    stat: 8.77,
    suffix: ' GPA',
    label: 'Current CGPA',
    detail: 'MIT Anna University',
    icon: <StarIcon sx={{ fontSize: 36 }} />,
    color: ACCENT,
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <Box
      ref={sectionRef}
      id="achievements"
      component="section"
      sx={{
        py: { xs: 12, md: 20 },
        px: { xs: 3, md: 6 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Accent glow */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: bgY,
          width: 800,
          height: 800,
          background: `radial-gradient(circle, ${ACCENT}15 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <Box sx={{ maxWidth: 1400, mx: 'auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <Box sx={{ mb: { xs: 10, md: 16 }, textAlign: 'center' }}>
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
              Recognition
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '4.5rem' },
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
              }}
            >
              <SplitText text="Achievements &" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="Milestones" delay={0.35} />
              </Box>
            </Typography>
          </motion.div>
        </Box>

        {/* Stats grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3,
          }}
        >
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
            >
              <Box
                sx={{
                  p: { xs: 4, md: 5 },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 4,
                  textAlign: 'center',
                  transition: 'all 0.4s',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    borderColor: a.color,
                    transform: 'translateY(-8px)',
                    boxShadow: `0 30px 80px rgba(0,0,0,0.2)`,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    bgcolor: a.color,
                  },
                }}
              >
                {/* Icon */}
                <Box sx={{ mb: 2, color: a.color }}>{a.icon}</Box>

                {/* Animated number */}
                <Box sx={{ color: a.color, mb: 1 }}>
                  <AnimatedNumber value={a.stat} suffix={a.suffix} prefix={a.prefix} />
                </Box>

                {/* Label */}
                <Typography
                  sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700,
                    fontSize: '1rem',
                    mb: 0.5,
                  }}
                >
                  {a.label}
                </Typography>

                {/* Detail */}
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                  {a.detail}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* Additional achievements list */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Box
            sx={{
              mt: { xs: 8, md: 12 },
              p: { xs: 4, md: 6 },
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 4,
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: ACCENT,
                letterSpacing: '0.12em',
                fontSize: '0.65rem',
                fontWeight: 700,
                display: 'block',
                mb: 3,
              }}
            >
              Additional Highlights
            </Typography>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              gap={{ xs: 2, md: 6 }}
              flexWrap="wrap"
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                  National Sports Organisation
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Active member promoting fitness and teamwork
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                  Personality Development Association
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Front-end Developer & UI Designer
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                  Technical Symposiums
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Paper presentations on emerging technologies
                </Typography>
              </Box>
            </Stack>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
