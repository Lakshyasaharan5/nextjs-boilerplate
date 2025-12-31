import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import authService from "@/services/authService";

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
  isLoggedIn: boolean;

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
        isLoading: false,
        error: null,
        isLoggedIn: false,

        signIn: async (email, password) => {
          set({ isLoading: true, error: null });
          try {
            // Authenticate with Supabase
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
                isLoggedIn: true,
              });
              toast.success("Welcome back!", {
                description: "Logged in successfully",
              });
            }
          } catch (error: unknown) {
            const errorMessage =
              error instanceof Error ? error.message : "Unknown error";
            set({ error: errorMessage, isLoading: false });
            toast.error("Error", { description: errorMessage });
            throw error;
          }
        },

        signUp: async (email, password, firstName, lastName) => {
          set({ isLoading: true, error: null });
          try {
            // Authenticate with Supabase
            const { data, error } = await supabase.auth.signUp({
              email,
              password,
              options: { data: { first_name: firstName, last_name: lastName } },
            });
            if (error) throw error;

            // Register user in NestJS backend (required for backend database)
            if (data.user) {
              try {
                await authService.registerUser({
                  email,
                  supabaseUserId: data.user.id,
                  firstName,
                  lastName,
                });
              } catch (backendError: unknown) {
                console.error(
                  "Failed to register user in backend:",
                  backendError,
                );
                // We don't throw here to avoid blocking the signup flow
                // The user can still use Supabase authentication
                toast.warning("Note", {
                  description:
                    "Account created but backend sync failed. Some features may be limited.",
                });
              }
            }

            set({ isLoading: false, isLoggedIn: true });
            toast.success("Success", {
              description: "Check your email to confirm!",
            });
          } catch (error: unknown) {
            const errorMessage =
              error instanceof Error ? error.message : "Unknown error";
            set({ error: errorMessage, isLoading: false });
            toast.error("Error", { description: errorMessage });
            throw error;
          }
        },

        signOut: async () => {
          await supabase.auth.signOut();
          set({ user: null, isLoading: false, isLoggedIn: false });
          toast.info("Logged out");
        },
      }),
      { name: "auth-storage" },
    ),
    { name: "auth-store" },
  ),
);
