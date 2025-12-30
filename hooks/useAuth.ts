import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    firstName?: string,
    lastName?: string,
  ) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isLoading: true,
        error: null,

        signIn: async (email, password) => {
          set({ isLoading: true, error: null });
          try {
            const { data, error } = await supabase.auth.signInWithPassword({
              email,
              password,
            });
            if (error) throw error;

            if (data.user) {
              set({
                user: {
                  id: data.user.id,
                  email: data.user.email!,
                  firstName: data.user.user_metadata?.first_name as string,
                  lastName: data.user.user_metadata?.last_name as string,
                },
                isLoading: false,
              });
              toast.success("Welcome back!", {
                description: "Logged in successfully",
              });
            }
          } catch (error: any) {
            set({ error: error.message, isLoading: false });
            toast.error("Error", { description: error.message });
            throw error;
          }
        },

        signUp: async (email, password, firstName, lastName) => {
          set({ isLoading: true, error: null });
          try {
            const { data, error } = await supabase.auth.signUp({
              email,
              password,
              options: { data: { first_name: firstName, last_name: lastName } },
            });
            if (error) throw error;
            set({ isLoading: false });
            toast.success("Success", {
              description: "Check your email to confirm!",
            });
          } catch (error: any) {
            set({ error: error.message, isLoading: false });
            toast.error("Error", { description: error.message });
            throw error;
          }
        },

        signOut: async () => {
          await supabase.auth.signOut();
          set({ user: null, isLoading: false });
          toast.info("Logged out");
        },
      }),
      { name: "auth-storage" },
    ),
    { name: "auth-store" },
  ),
);
