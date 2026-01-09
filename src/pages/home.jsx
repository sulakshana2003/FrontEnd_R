import { Route, Routes } from "react-router-dom";
import HomePage from "./client/homePage";
import LoginPage from "./login.jsx";
import RegisterPage from "./register.jsx";

export default function Home() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}
