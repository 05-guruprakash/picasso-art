import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GitHubIcon from '@mui/icons-material/GitHub';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

const projects = [
  {
    name: 'Tournament of Strategies',
    description:
      'Interactive browser-based strategy-simulation game with real-time multiplayer support. Built real-time game state synchronization using Firebase Firestore, enabling concurrent multi-player sessions with low-latency updates.',
    stack: ['React.js', 'Python', 'Firebase'],
    badge: '1st Place',
    badgeColor: '#F59E0B',
    gradient: 'linear-gradient(135deg, #5B5BD6 0%, #8B5CF6 100%)',
    href: '#',
    icon: <RocketLaunchOutlinedIcon sx={{ fontSize: 28 }} />,
  },
  {
    name: 'GDG Tech Sprint',
    description:
      'Full-stack web platform enabling college clubs to create, manage, and publish events with real-time participant registration. Features authentication, admin dashboard, and responsive accessible UI — live in production.',
    stack: ['React.js', 'Node.js', 'Firebase', 'REST API'],
    badge: 'Production',
    badgeColor: '#22c55e',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
    href: '#',
    icon: <StorageOutlinedIcon sx={{ fontSize: 28 }} />,
  },
];

const techHighlights = [
  { label: 'Frontend', desc: 'React, TypeScript, Modern CSS', icon: <CodeOutlinedIcon sx={{ fontSize: 20 }} /> },
  { label: 'Backend', desc: 'Node.js, Python, REST APIs', icon: <StorageOutlinedIcon sx={{ fontSize: 20 }} /> },
  { label: 'Cloud', desc: 'Firebase, Firestore, Real-time', icon: <RocketLaunchOutlinedIcon sx={{ fontSize: 20 }} /> },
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
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'relative' }}
    >
      {/* Large background number - parallax */}
      <motion.div
        style={{
          position: 'absolute',
          top: -30,
          left: index === 0 ? -10 : 'auto',
          right: index !== 0 ? -10 : 'auto',
          zIndex: 0,
          opacity: 0.03,
          y,
        }}
      >
        <Typography
          sx={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 800,
            fontSize: { xs: '8rem', md: '12rem' },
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
          minHeight: { xs: 340, md: 420 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: { xs: 3, md: 5 },
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          overflow: 'hidden',
          transition: 'border-color 0.4s, box-shadow 0.4s',
          '&:hover': {
            borderColor: ACCENT,
            boxShadow: `0 30px 80px rgba(200,255,0,0.06)`,
          },
        }}
      >
        {/* Gradient accent */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: project.gradient }} />

        {/* Icon and Badge row */}
        <Box sx={{ position: 'absolute', top: { xs: 20, md: 24 }, right: { xs: 20, md: 24 }, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              px: 1.75,
              py: 0.5,
              bgcolor: `${project.badgeColor}15`,
              color: project.badgeColor,
              border: '1px solid',
              borderColor: `${project.badgeColor}30`,
              borderRadius: 100,
              fontSize: '0.7rem',
              fontWeight: 700,
              fontFamily: '"Inter", sans-serif',
            }}
          >
            {project.badge}
          </Box>
        </Box>

        {/* Content */}
        <Box>
          <Stack direction="row" alignItems="center" gap={2} sx={{ mb: 2 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0A0A0A',
              }}
            >
              {project.icon}
            </Box>
            <Typography
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '1.4rem', md: '2rem' },
                letterSpacing: '-0.02em',
              }}
            >
              {project.name}
            </Typography>
          </Stack>

          <Typography
            color="text.secondary"
            sx={{
              mb: 3,
              maxWidth: 600,
              lineHeight: 1.7,
              fontFamily: '"Inter", sans-serif',
              fontSize: { xs: '0.85rem', md: '0.95rem' },
            }}
          >
            {project.description}
          </Typography>

          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mb: 3 }}>
            {project.stack.map((tech) => (
              <Box
                key={tech}
                sx={{
                  px: 1.25,
                  py: 0.5,
                  bgcolor: 'action.hover',
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  fontFamily: '"Inter", sans-serif',
                  color: 'text.secondary',
                }}
              >
                {tech}
              </Box>
            ))}
          </Stack>

          <Stack direction="row" spacing={2}>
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
                  fontSize: '0.85rem',
                  fontFamily: '"Inter", sans-serif',
                  textDecoration: 'none',
                  transition: 'gap 0.2s',
                  '&:hover': { gap: 1.5 },
                }}
              >
                View Project
                <OpenInNewIcon sx={{ fontSize: 16 }} />
              </Box>
            </MagneticButton>
            <MagneticButton>
              <Box
                component="a"
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  color: 'text.secondary',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  fontFamily: '"Inter", sans-serif',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                <GitHubIcon sx={{ fontSize: 16 }} />
                Code
              </Box>
            </MagneticButton>
          </Stack>
        </Box>
      </Box>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgX = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <Box
      ref={sectionRef}
      id="projects"
      component="section"
      sx={{
        py: { xs: 10, md: 16 },
        px: { xs: 3, md: 6 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent - parallax */}
      <motion.div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-5%',
          x: bgX,
        }}
      >
        <Box
          sx={{
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}12 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

      <Box sx={{ maxWidth: 1400, mx: 'auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <Box sx={{ mb: { xs: 8, md: 12 } }}>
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
              Selected Work
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
              }}
            >
              <SplitText text="Projects that" delay={0.1} />
              <br />
              <Box component="span" sx={{ color: ACCENT }}>
                <SplitText text="push boundaries" delay={0.4} />
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,
                maxWidth: 500,
                color: 'text.secondary',
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.95rem',
                lineHeight: 1.6,
              }}
            >
              From concept to deployment — building products that solve real problems and deliver meaningful experiences.
            </Typography>
          </motion.div>
        </Box>

        {/* Tech highlights */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 2, md: 4 }}
          sx={{ mb: { xs: 6, md: 10 } }}
        >
          {techHighlights.map((tech, i) => (
            <motion.div
              key={tech.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2.5,
                  py: 1.5,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                }}
              >
                <Box sx={{ color: ACCENT }}>{tech.icon}</Box>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontFamily: '"Inter", sans-serif', fontSize: '0.85rem' }}>
                    {tech.label}
                  </Typography>
                  <Typography color="text.secondary" sx={{ fontFamily: '"Inter", sans-serif', fontSize: '0.75rem' }}>
                    {tech.desc}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Stack>

        {/* Projects */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 5 } }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
