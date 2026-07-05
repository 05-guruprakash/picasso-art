import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import TranslateIcon from '@mui/icons-material/Translate';
import MarqueeStrip from './MarqueeStrip';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

const skillRows = [
  {
    skills: ['React.js', 'Node.js', 'TypeScript', 'Python', 'JavaScript', 'C++', 'Java'],
    direction: 'left' as const,
    speed: 35,
  },
  {
    skills: ['Firebase', 'Express.js', 'MySQL', 'REST APIs', 'HTML5', 'CSS3', 'Git'],
    direction: 'right' as const,
    speed: 40,
  },
  {
    skills: ['Figma', 'VS Code', 'N8N', 'Hugging Face', 'Kaggle', 'GitHub', 'Agile'],
    direction: 'left' as const,
    speed: 45,
  },
];

const skillCategories = [
  {
    title: 'Languages',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript'],
    icon: <CodeOutlinedIcon sx={{ fontSize: 20 }} />,
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Figma', 'Responsive Design'],
    icon: <BrushOutlinedIcon sx={{ fontSize: 20 }} />,
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Firebase', 'Firestore'],
    icon: <StorageOutlinedIcon sx={{ fontSize: 20 }} />,
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'N8N', 'Kaggle'],
    icon: <BuildOutlinedIcon sx={{ fontSize: 20 }} />,
  },
];

const spokenLanguages = [
  { lang: 'Tamil', level: 'Native', pct: 100 },
  { lang: 'English', level: 'Professional', pct: 85 },
  { lang: 'Hindi', level: 'Conversational', pct: 45 },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <Box
      ref={sectionRef}
      id="skills"
      component="section"
      sx={{
        py: { xs: 10, md: 16 },
        position: 'relative',
        overflow: 'hidden',
        bgcolor: (t) => (t.palette.mode === 'dark' ? '#080808' : '#F0F0ED'),
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: (t) =>
            `linear-gradient(${t.palette.divider} 1px, transparent 1px),
             linear-gradient(90deg, ${t.palette.divider} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          opacity: 0.2,
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-5%',
          y: bgY,
        }}
      >
        <Box
          sx={{
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}15 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

      <Box sx={{ maxWidth: 1280, mx: 'auto', px: { xs: 3, md: 6 }, position: 'relative', zIndex: 1 }}>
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
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'block',
                mb: 2,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Technical Arsenal
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
              }}
            >
              <SplitText text="Skills &" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="Technologies" delay={0.3} />
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,
                maxWidth: 500,
                mx: 'auto',
                color: 'text.secondary',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.9rem',
                lineHeight: 1.7,
              }}
            >
              A curated collection of tools and technologies I use to build modern web applications.
            </Typography>
          </motion.div>
        </Box>

        <Box
          sx={{
            mb: { xs: 8, md: 12 },
            py: 3,
            borderTop: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          {skillRows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, type: 'tween' }}
            >
              <Box sx={{ py: 1.5 }}>
                <MarqueeStrip items={row.skills} direction={row.direction} speed={row.speed} accent={i === 1} />
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* Skill categories grid — equal height cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 2, md: 2.5 },
            mb: { xs: 4, md: 6 },
          }}
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, type: 'tween' }}
              style={{ height: '100%' }}
            >
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  p: { xs: 2.5, md: 3 },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.3s',
                  '&:hover': {
                    borderColor: ACCENT,
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 2.5 }}>
                  <Box sx={{ color: ACCENT }}>{cat.icon}</Box>
                  <Typography
                    sx={{
                      color: ACCENT,
                      letterSpacing: '0.08em',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      fontFamily: '"Inter", sans-serif',
                      textTransform: 'uppercase',
                    }}
                  >
                    {cat.title}
                  </Typography>
                </Stack>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, flex: 1 }}>
                  {cat.items.map((skill) => (
                    <Typography
                      key={skill}
                      sx={{
                        fontWeight: 500,
                        color: 'text.secondary',
                        fontFamily: '"Inter", sans-serif',
                        fontSize: '0.85rem',
                      }}
                    >
                      {skill}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* Spoken languages — themed card, matches skill cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, type: 'tween' }}
        >
          <Box
            sx={{
              p: { xs: 2.5, md: 3.5 },
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
            }}
          >
            <Stack direction="row" alignItems="center" gap={1.5} sx={{ mb: 3 }}>
              <TranslateIcon sx={{ fontSize: 20, color: ACCENT }} />
              <Typography
                sx={{
                  color: ACCENT,
                  letterSpacing: '0.08em',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  fontFamily: '"Inter", sans-serif',
                  textTransform: 'uppercase',
                }}
              >
                Languages
              </Typography>
            </Stack>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                gap: { xs: 2, sm: 4 },
              }}
            >
              {spokenLanguages.map(({ lang, level, pct }) => (
                <Box key={lang}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
                    <Typography sx={{ fontWeight: 600, fontFamily: '"Inter", sans-serif', fontSize: '0.85rem' }}>
                      {lang}
                    </Typography>
                    <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.75rem' }}>
                      {level}
                    </Typography>
                  </Stack>
                  <Box sx={{ height: 3, bgcolor: 'divider', borderRadius: 100, overflow: 'hidden' }}>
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
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}