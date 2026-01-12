import { useNavigate } from "react-router-dom";

export const useAppNavigation = () => {
  const navigate = useNavigate();

  return {
    goToUser: () => navigate("/users"),
    goToFlights: () => navigate("/flights"),
  };
};
