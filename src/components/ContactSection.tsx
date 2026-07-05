import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import CodeIcon from '@mui/icons-material/Code';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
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
  const y = useTransform(scrollYProgress, [0, 1], [150, -150]);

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
      {/* Background accent */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: 600,
          height: 600,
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
          opacity: 0.15,
        }}
      />

      <Box sx={{ maxWidth: 1400, mx: 'auto', width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Large CTA */}
        <Box sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, type: 'tween', ease: [0.16, 1, 0.3, 1] }}
          >
            <Typography
              variant="overline"
              sx={{
                color: ACCENT,
                letterSpacing: '0.2em',
                fontSize: '0.7rem',
                fontWeight: 700,
                display: 'block',
                mb: 3,
              }}
            >
              Let's Connect
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                fontSize: { xs: '3rem', sm: '4.5rem', md: '7rem', lg: '9rem' },
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                mb: 4,
              }}
            >
              <Box component="span" sx={{ display: 'block' }}>
                <SplitText text="Have an idea?" delay={0.2} duration={0.7} />
              </Box>
              <Box component="span" sx={{ display: 'block', color: ACCENT }}>
                <SplitText text="Let's build it." delay={0.5} duration={0.7} />
              </Box>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '1rem', md: '1.25rem' },
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.7,
                mb: 5,
              }}
            >
              I'm actively looking for software engineering internships and exciting projects.
              If you have an opportunity or just want to chat about tech, I'd love to hear from you.
            </Typography>

            {/* Email CTA button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.6, type: 'tween' }}
            >
              <MagneticButton strength={0.4}>
                <Box
                  component="a"
                  href="mailto:guruprakashramya@gmail.com"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 3 },
                    bgcolor: ACCENT,
                    color: '#0A0A0A',
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 800,
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    textDecoration: 'none',
                    borderRadius: 100,
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'scale(1.03)',
                      boxShadow: `0 0 60px ${ACCENT}50`,
                    },
                  }}
                >
                  <MailOutlineIcon sx={{ fontSize: 24 }} />
                  guruprakashramya@gmail.com
                  <ArrowOutwardIcon sx={{ fontSize: 20 }} />
                </Box>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </Box>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8, type: 'tween' }}
        >
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            sx={{ mb: { xs: 8, md: 12 } }}
          >
            {socials.map(({ icon, label, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
              >
                <MagneticButton>
                  <IconButton
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    sx={{
                      width: 56,
                      height: 56,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 3,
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
          transition={{ duration: 0.7, delay: 1.2 }}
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
            <Typography variant="caption" color="text.secondary">
              © {new Date().getFullYear()} Guruprakash P
            </Typography>
            <Typography variant="caption" color="text.secondary">
              MIT Anna University · Chennai, India
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              Made with
              <Box component="span" sx={{ color: ACCENT }}>●</Box>
              passion
            </Typography>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
