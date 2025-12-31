import api from "@/lib/api";

interface SignUpData {
  email: string;
  supabaseUserId: string;
  firstName?: string;
  lastName?: string;
}

interface SignInData {
  supabaseUserId: string;
}

interface UserResponse {
  user: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
}

/**
 * Service for handling authentication with the NestJS backend
 */
const authService = {
  /**
   * Register a new user in the NestJS backend after Supabase signup
   */
  registerUser: async (data: SignUpData): Promise<UserResponse> => {
    const response = await api.post<UserResponse>("/v1/auth/signup", data);
    return response.data;
  },

  /**
   * Get the current user profile from the NestJS backend
   */
  getCurrentUser: async (): Promise<UserResponse> => {
    const response = await api.get<UserResponse>("/v1/auth/me");
    return response.data;
  },
};

export default authService;
