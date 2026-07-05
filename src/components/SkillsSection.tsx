import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion, useInView } from 'framer-motion';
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
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript (ES6+)', 'TypeScript'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Figma'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Firebase Firestore'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'N8N', 'Kaggle'],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <Box
      ref={sectionRef}
      id="skills"
      component="section"
      sx={{
        py: { xs: 12, md: 20 },
        position: 'relative',
        overflow: 'hidden',
        bgcolor: (t) => (t.palette.mode === 'dark' ? '#080808' : '#FAFAFA'),
      }}
    >
      {/* Background grid */}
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

      <Box sx={{ maxWidth: 1400, mx: 'auto', px: { xs: 3, md: 6 }, position: 'relative', zIndex: 1 }}>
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
              Technical Arsenal
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '2.5rem', md: '5rem' },
                lineHeight: 1,
                letterSpacing: '-0.04em',
              }}
            >
              <SplitText text="Skills &" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="Technologies" delay={0.3} />
              </Box>
            </Typography>
          </motion.div>
        </Box>

        {/* Marquee strips */}
        <Box sx={{ mb: { xs: 10, md: 16 }, py: 4, borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          {skillRows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, type: 'tween' }}
            >
              <Box sx={{ py: 2 }}>
                <MarqueeStrip items={row.skills} direction={row.direction} speed={row.speed} accent={i === 1} />
              </Box>
            </motion.div>
          ))}
        </Box>

        {/* Skill categories grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, type: 'tween' }}
            >
              <Box
                sx={{
                  p: 3,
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
                <Typography
                  variant="overline"
                  sx={{
                    color: ACCENT,
                    letterSpacing: '0.1em',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    display: 'block',
                    mb: 2,
                  }}
                >
                  {cat.title}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {cat.items.map((skill) => (
                    <Typography key={skill} variant="body2" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                      {skill}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
