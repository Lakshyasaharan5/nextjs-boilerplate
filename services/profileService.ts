import api from "@/lib/api";

interface ProfileData {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Service for handling profile-related API calls to the NestJS backend
 */
const profileService = {
  /**
   * Get the current user's profile from the NestJS backend
   */
  getProfile: async (): Promise<ProfileData> => {
    const response = await api.get<ProfileData>("/v1/auth/me");
    return response.data;
  },

  /**
   * Update the current user's profile in the NestJS backend
   */
  updateProfile: async (data: Partial<ProfileData>): Promise<ProfileData> => {
    const response = await api.patch<ProfileData>("/v1/users/profile", data);
    return response.data;
  },
};

export default profileService;
