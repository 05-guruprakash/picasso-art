import { useRef, useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import StarIcon from '@mui/icons-material/Star';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import SportsBasketballOutlinedIcon from '@mui/icons-material/SportsBasketballOutlined';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';
const FONT = '"VT323", monospace';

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
        fontFamily: FONT,
        fontWeight: 400,
        fontSize: { xs: '2.75rem', md: '3.5rem' },
        lineHeight: 0.9,
        letterSpacing: '-0.01em',
      }}
    >
      {prefix}{display}{suffix}
    </Typography>
  );
}

const achievements = [
  {
    stat: 1,
    prefix: '#',
    label: 'Tournament Winner',
    detail: 'College-wide competition',
    icon: <MilitaryTechIcon sx={{ fontSize: 28 }} />,
    color: '#5B5BD6',
  },
  {
    stat: 5,
    label: 'Podium Finishes',
    detail: 'Technical symposium wins',
    icon: <WorkspacePremiumIcon sx={{ fontSize: 28 }} />,
    color: '#0EA5E9',
  },
  {
    stat: 8.77,
    suffix: ' GPA',
    label: 'Current CGPA',
    detail: 'MIT Anna University',
    icon: <StarIcon sx={{ fontSize: 28 }} />,
    color: ACCENT,
  },
  {
    stat: 96.52,
    suffix: '%',
    label: 'Diploma Score',
    detail: 'Paper Technology, prior program',
    icon: <EmojiEventsIcon sx={{ fontSize: 28 }} />,
    color: '#F59E0B',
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
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 6 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: bgY,
          width: 700,
          height: 700,
          background: `radial-gradient(circle, ${ACCENT}12 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <Box sx={{ maxWidth: 1280, mx: 'auto', position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: { xs: 8, md: 12 }, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, type: 'tween' }}
          >
            <Typography
              sx={{
                color: ACCENT,
                letterSpacing: '0.15em',
                fontSize: { xs: '0.85rem', md: '0.95rem' },
                fontWeight: 400,
                display: 'block',
                mb: 2,
                fontFamily: FONT,
              }}
            >
              Recognition
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: FONT,
                fontWeight: 400,
                fontSize: { xs: '2.25rem', sm: '2.75rem', md: '3.5rem' },
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
              }}
            >
              <SplitText text="Achievements &" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="Milestones" delay={0.35} />
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,
                maxWidth: 500,
                mx: 'auto',
                color: 'text.secondary',
                fontFamily: FONT,
                fontWeight: 400,
                fontSize: { xs: '1.05rem', md: '1.2rem' },
                lineHeight: 1.6,
              }}
            >
              Celebrating the milestones that mark my journey of continuous learning and excellence.
            </Typography>
          </motion.div>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            >
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  p: { xs: 3, md: 3.5 },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                  transition: 'all 0.4s',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    borderColor: a.color,
                    transform: 'translateY(-6px)',
                    boxShadow: `0 25px 60px rgba(0,0,0,0.15)`,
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
                <Box sx={{ mb: 1.5, color: a.color }}>{a.icon}</Box>
                <Box sx={{ color: a.color, mb: 0.75 }}>
                  <AnimatedNumber value={a.stat} suffix={a.suffix} prefix={a.prefix} />
                </Box>
                <Typography
                  sx={{
                    fontFamily: FONT,
                    fontWeight: 400,
                    fontSize: '1.15rem',
                    mb: 0.5,
                  }}
                >
                  {a.label}
                </Typography>
                <Typography color="text.secondary" sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '1rem' }}>
                  {a.detail}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Box
            sx={{
              mt: { xs: 6, md: 10 },
              p: { xs: 3, md: 4.5 },
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
            }}
          >
            <Typography
              sx={{
                color: ACCENT,
                letterSpacing: '0.1em',
                fontSize: { xs: '0.8rem', md: '0.9rem' },
                fontWeight: 400,
                display: 'block',
                mb: 3,
                fontFamily: FONT,
              }}
            >
              Additional Highlights
            </Typography>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              gap={{ xs: 2.5, md: 5 }}
              flexWrap="wrap"
            >
              <Stack direction="row" alignItems="flex-start" gap={1.5}>
                <GroupsOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
                <Box>
                  <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '1.05rem', mb: 0.25 }}>
                    Personality Development Association
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '0.95rem' }}>
                    Front-end Developer & UI Designer
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" alignItems="flex-start" gap={1.5}>
                <SportsBasketballOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
                <Box>
                  <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '1.05rem', mb: 0.25 }}>
                    National Sports Organisation
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '0.95rem' }}>
                    Active member promoting fitness and teamwork
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" alignItems="flex-start" gap={1.5}>
                <CodeOutlinedIcon sx={{ fontSize: 20, color: ACCENT, mt: 0.25 }} />
                <Box>
                  <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '1.05rem', mb: 0.25 }}>
                    Technical Symposiums
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontFamily: FONT, fontWeight: 400, fontSize: '0.95rem' }}>
                    Paper presentations on emerging technologies
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
