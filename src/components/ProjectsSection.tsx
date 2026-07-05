import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

const projects = [
  {
    name: 'Tournament of Strategies',
    description:
      'Interactive browser-based strategy-simulation game with real-time multiplayer support. Built real-time game state synchronization using Firebase Firestore, enabling concurrent multi-player sessions with low-latency updates. Hosted for a college-wide event with zero downtime.',
    stack: ['React.js', 'Python', 'Firebase'],
    badge: '1st Place',
    badgeColor: '#F59E0B',
    gradient: 'linear-gradient(135deg, #5B5BD6 0%, #8B5CF6 100%)',
    href: '#',
  },
  {
    name: 'GDG Tech Sprint',
    description:
      'Full-stack web platform enabling college clubs to create, manage, and publish events with real-time participant registration. Features authentication, admin dashboard, and responsive accessible UI — live in production serving students.',
    stack: ['React.js', 'Node.js', 'Firebase', 'REST API'],
    badge: 'Production',
    badgeColor: '#22c55e',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
    href: '#',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: index === 0 ? -100 : 100 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative' }}
    >
      {/* Large background number */}
      <motion.div
        style={{
          position: 'absolute',
          top: -40,
          left: index === 0 ? -20 : 'auto',
          right: index !== 0 ? -20 : 'auto',
          zIndex: 0,
          opacity: 0.04,
          y,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 800,
            fontSize: { xs: '12rem', md: '16rem' },
            lineHeight: 0.85,
            letterSpacing: '-0.06em',
            color: 'text.primary',
            userSelect: 'none',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </Typography>
      </motion.div>

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          minHeight: { xs: 400, md: 500 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: { xs: 4, md: 6 },
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 4,
          overflow: 'hidden',
          transition: 'border-color 0.4s, box-shadow 0.4s',
          '&:hover': {
            borderColor: ACCENT,
            boxShadow: `0 40px 100px rgba(200,255,0,0.08)`,
          },
        }}
      >
        {/* Gradient accent line */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: project.gradient,
          }}
        />

        {/* Badge */}
        <Box sx={{ position: 'absolute', top: 24, right: 24 }}>
          <Box
            sx={{
              px: 2,
              py: 0.75,
              bgcolor: `${project.badgeColor}18`,
              color: project.badgeColor,
              border: '1px solid',
              borderColor: `${project.badgeColor}40`,
              borderRadius: 100,
              fontSize: '0.7rem',
              fontWeight: 700,
              fontFamily: '"Syne", sans-serif',
              letterSpacing: '0.05em',
            }}
          >
            {project.badge}
          </Box>
        </Box>

        {/* Content */}
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              letterSpacing: '-0.03em',
              mb: 2,
            }}
          >
            {project.name}
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 3, maxWidth: 600, lineHeight: 1.7 }}
          >
            {project.description}
          </Typography>

          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mb: 3 }}>
            {project.stack.map((tech) => (
              <Box
                key={tech}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  bgcolor: 'action.hover',
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'text.secondary',
                }}
              >
                {tech}
              </Box>
            ))}
          </Stack>

          <MagneticButton>
            <Box
              component="a"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: ACCENT,
                fontWeight: 700,
                fontSize: '0.9rem',
                fontFamily: '"Syne", sans-serif',
                textDecoration: 'none',
                transition: 'gap 0.2s',
                '&:hover': { gap: 1.5 },
              }}
            >
              View Project
              <OpenInNewIcon sx={{ fontSize: 16 }} />
            </Box>
          </MagneticButton>
        </Box>
      </Box>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);

  return (
    <Box
      ref={sectionRef}
      id="projects"
      component="section"
      sx={{
        py: { xs: 12, md: 20 },
        px: { xs: 3, md: 6 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
        {/* Section header */}
        <Box sx={{ mb: { xs: 10, md: 16 } }}>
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
              Selected Work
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
              <SplitText text="Projects that" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="push boundaries" delay={0.4} />
              </Box>
            </Typography>
          </motion.div>
        </Box>

        {/* Projects grid */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 } }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
