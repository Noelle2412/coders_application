import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { signup, signin, signout } from "../redux/store/slices/authSlice";
import { toggleTheme } from "../redux/store/slices/themeSlice";
import { gqlApi } from "../redux/api/gqlApi";

/** Custom hook to access authentication state and actions.
 * Usage:
 *   const { user, isAuthenticated, signup, signin, signout } = useAuth(); */
export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, token } = useSelector((state) => state.auth);

  return {
    user,
    isAuthenticated,
    token,
    // Cached GraphQL results are user specific (e.g. challenge status), so the cache
    // is cleared whenever the logged in user changes.
    signup: (data) => {
      dispatch(signup(data));
      dispatch(gqlApi.util.resetApiState());
    },
    signin: (data) => {
      dispatch(signin(data));
      dispatch(gqlApi.util.resetApiState());
    },
    signout: () => {
      dispatch(signout());
      dispatch(gqlApi.util.resetApiState());
    },
  };
};

export const useTheme = () => {
  const dispatch = useDispatch();
  const { isDark } = useSelector((state) => state.theme);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return {
    isDark,
    toggleTheme: () => dispatch(toggleTheme()),
  };
};
