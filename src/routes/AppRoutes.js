import { Routes, Route } from "react-router-dom";
import Login from "../packages/Authentication/Pages/LoginPage";
import Home from "../packages/Home";
import { ROUTES } from "./routeConfig";
import NotFound from "../packages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path={"*"} element={<NotFound />} />
      <Route path={"/"} element={<Login />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.HOME} element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
