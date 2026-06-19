import {
  getUserService,
  logoutService,
  isAuthenticated,
} from "@/services/authService";

export default function useAuth() {

  const user =
    getUserService();

  return {
    user,
    logout: logoutService,
    isAuthenticated:
      isAuthenticated(),
  };
}