
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/auth';
import { toast } from 'sonner';

type ThemePreference = 'light' | 'dark' | 'system';

export const useThemePreferences = () => {
  const { user } = useAuth();
  const [theme, setTheme] = useState<ThemePreference>('light');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Apply theme to document
  const applyTheme = (themeValue: ThemePreference) => {
    // console.log("Applying theme:", themeValue);
    
    const root = document.documentElement;
    
    if (themeValue === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      // console.log("System theme detected:", systemTheme);
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      // console.log("Setting theme to:", themeValue);
      root.classList.toggle('dark', themeValue === 'dark');
    }
    
    // Log the final state
    // console.log("HTML element classes after theme change:", root.className);
  };

  // Load theme preference from database
  useEffect(() => {
    const loadThemePreference = async () => {
      if (!user?.id) {
        // Apply default theme for non-logged in users
        applyTheme('light');
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('user_profiles')
          .select('theme_preference')
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error('Error loading theme preference:', error);
          toast.error('Failed to load theme preference');
          applyTheme('light');
        } else if (data?.theme_preference) {
          const savedTheme = data.theme_preference as ThemePreference;
          setTheme(savedTheme);
          applyTheme(savedTheme);
        } else {
          // No theme preference saved, use default
          applyTheme('light');
        }
      } catch (error) {
        console.error('Error loading theme preference:', error);
        applyTheme('light');
      } finally {
        setIsLoading(false);
      }
    };

    loadThemePreference();
  }, [user?.id]);

  // Listen for system theme changes when using system preference
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        // console.log("System theme changed, reapplying system theme");
        applyTheme('system');
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  // Save theme preference to database
  const saveThemePreference = async (newTheme: ThemePreference) => {
    if (!user?.id) {
      toast.error('You must be logged in to save preferences');
      return false;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({ theme_preference: newTheme })
        .eq('user_id', user.id);

      if (error) {
        console.error('Error saving theme preference:', error);
        toast.error('Failed to save theme preference');
        return false;
      }

      toast.success('Theme preference saved successfully');
      return true;
    } catch (error) {
      console.error('Error saving theme preference:', error);
      toast.error('Failed to save theme preference');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Update theme without saving (for preview)
  const updateTheme = (newTheme: ThemePreference) => {
    // console.log("Updating theme to:", newTheme);
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  return {
    theme,
    isLoading,
    isSaving,
    updateTheme,
    saveThemePreference
  };
};
