import { supabase } from './supabase';

const DEMO_EMAIL = 'demo@capricorn.tours';
const DEMO_PASSWORD = 'capricorn2024';

export const auth = {
  async signIn(email: string, password: string) {
    if (!supabase) return { success: false, error: 'No Supabase connection' };
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, error: error.message };
    return { success: true, user: data.user };
  },

  async signInAsDemo() {
    if (!supabase) return { success: true }; // offline mode — skip auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
    });
    if (error) return { success: false, error: error.message };
    return { success: true, user: data.user };
  },

  async getSession() {
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data.session;
  },

  async getUserId(): Promise<string | null> {
    if (!supabase) return 'demo-user';
    const { data } = await supabase.auth.getUser();
    return data.user?.id || null;
  },

  onAuthStateChange(callback: (userId: string | null) => void) {
    if (!supabase) return { unsubscribe: () => {} };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user?.id || null);
    });
    return subscription;
  },
};
