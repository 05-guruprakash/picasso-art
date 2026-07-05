import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import CodeIcon from '@mui/icons-material/Code';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';

const ACCENT = '#C8FF00';

const socials = [
  { icon: <LinkedInIcon />, label: 'LinkedIn', href: 'https://linkedin.com/in/guruprakashp' },
  { icon: <GitHubIcon />, label: 'GitHub', href: 'https://github.com/guruprakashp' },
  { icon: <CodeIcon />, label: 'LeetCode', href: 'https://leetcode.com/guruprakashp' },
];

export default function ContactSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <Box
      ref={sectionRef}
      id="contact"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        px: { xs: 3, md: 6 },
        py: { xs: 10, md: 16 },
      }}
    >
      {/* Background accent - parallax */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-8%',
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${ACCENT}12 0%, transparent 70%)`,
          y,
        }}
      />

      {/* Grid background */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: (t) =>
            `linear-gradient(${t.palette.divider} 1px, transparent 1px),
             linear-gradient(90deg, ${t.palette.divider} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          opacity: 0.12,
        }}
      />

      <Box sx={{ maxWidth: 1200, mx: 'auto', width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Main CTA */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 10 } }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
          >
            <Typography
              sx={{
                color: ACCENT,
                letterSpacing: '0.15em',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'block',
                mb: 3,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              Let's Connect
            </Typography>

            <Typography
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '5rem', lg: '6rem' },
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                mb: 4,
              }}
            >
              <Box component="span" sx={{ display: 'block' }}>
                <SplitText text="Have an idea?" delay={0.2} duration={0.6} />
              </Box>
              <Box component="span" sx={{ display: 'block', color: ACCENT }}>
                <SplitText text="Let's build it." delay={0.45} duration={0.6} />
              </Box>
            </Typography>

            <Typography
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '0.95rem', md: '1.1rem' },
                maxWidth: 550,
                mx: 'auto',
                lineHeight: 1.7,
                mb: 4,
                fontFamily: '"Inter", sans-serif',
              }}
            >
              I'm actively looking for software engineering internships and exciting projects.
              If you have an opportunity or just want to chat about tech, I'd love to hear from you.
            </Typography>

            {/* Quick info chips */}
            <Stack
              direction="row"
              spacing={1.5}
              justifyContent="center"
              flexWrap="wrap"
              useFlexGap
              sx={{ mb: 5 }}
            >
              <Chip
                icon={<LocationOnOutlinedIcon sx={{ fontSize: '16px !important' }} />}
                label="Chennai, India"
                variant="outlined"
                size="small"
                sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, borderRadius: 2 }}
              />
              <Chip
                icon={<WorkOutlineOutlinedIcon sx={{ fontSize: '16px !important' }} />}
                label="Open to Internships"
                variant="outlined"
                size="small"
                sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, borderRadius: 2 }}
              />
              <Chip
                icon={<ScheduleOutlinedIcon sx={{ fontSize: '16px !important' }} />}
                label="Available Now"
                variant="outlined"
                size="small"
                sx={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 500,
                  borderRadius: 2,
                  borderColor: ACCENT,
                  color: ACCENT,
                  '& .MuiChip-icon': { color: ACCENT },
                }}
              />
            </Stack>

            {/* Email CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5, type: 'tween' }}
            >
              <MagneticButton strength={0.4}>
                <Box
                  component="a"
                  href="mailto:guruprakashramya@gmail.com"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                    px: { xs: 3, md: 5 },
                    py: { xs: 1.75, md: 2.5 },
                    bgcolor: ACCENT,
                    color: '#0A0A0A',
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    textDecoration: 'none',
                    borderRadius: 100,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'scale(1.03)',
                      boxShadow: `0 0 50px ${ACCENT}50`,
                    },
                  }}
                >
                  <MailOutlineIcon sx={{ fontSize: 20 }} />
                  guruprakashramya@gmail.com
                  <ArrowOutwardIcon sx={{ fontSize: 18 }} />
                </Box>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </Box>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, type: 'tween' }}
        >
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ mb: { xs: 6, md: 10 } }}
          >
            {socials.map(({ icon, label, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
              >
                <MagneticButton>
                  <IconButton
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{
                      width: 52,
                      height: 52,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2.5,
                      color: 'text.secondary',
                      transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                      '&:hover': {
                        borderColor: ACCENT,
                        color: ACCENT,
                        bgcolor: `${ACCENT}08`,
                      },
                    }}
                  >
                    {icon}
                  </IconButton>
                </MagneticButton>
              </motion.div>
            ))}
          </Stack>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <Box
            sx={{
              pt: 4,
              borderTop: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Typography sx={{ color: 'text.secondary', fontFamily: '"Inter", sans-serif', fontSize: '0.8rem' }}>
              © {new Date().getFullYear()} Guruprakash P
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontFamily: '"Inter", sans-serif', fontSize: '0.8rem' }}>
              MIT Anna University — Chennai, India
            </Typography>
            <Typography
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                fontFamily: '"Inter", sans-serif',
                fontSize: '0.8rem',
              }}
            >
              Built with
              <Box component="span" sx={{ color: ACCENT }}>●</Box>
              passion
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
