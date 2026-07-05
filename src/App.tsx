import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { lightTheme, darkTheme } from './theme';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';

type ColorMode = 'light' | 'dark';

export const ColorModeContext = createContext<{
  mode: ColorMode;
  toggleMode: () => void;
}>({ mode: 'dark', toggleMode: () => {} });

export function useColorMode() {
  return useContext(ColorModeContext);
}

function getInitialMode(): ColorMode {
  try {
    const stored = localStorage.getItem('color-mode') as ColorMode | null;
    if (stored === 'light' || stored === 'dark') return stored;
    return 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mode, setMode] = useState<ColorMode>(getInitialMode);

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('color-mode', next); } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    document.body.style.cursor = 'none';
  }, [mode]);

  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode]);

  if (isLoading) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ColorModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: '100vh',
            width: '100%',
            overflowX: 'hidden',
            bgcolor: 'background.default',
            color: 'text.primary',
            position: 'relative',
            transition: 'background-color 0.5s ease, color 0.5s ease',
          }}
        >
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <Box component="main" sx={{ position: 'relative', zIndex: 1, width: '100%', overflowX: 'hidden' }}>
            <Hero />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <AchievementsSection />
            <ContactSection />
          </Box>
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}