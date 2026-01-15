import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import api from "./api/axiosConfig";

import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Salaries from "./pages/Salaries";
import Reports from "./pages/Reports";

import Navbar from "./components/Navbar";

function App() {
  const [auth, setAuth] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/whoami");
        if (res.data?.authenticated) setAuth(true);
      } catch {}
    })();
  }, []);

  return (
    <BrowserRouter>
      <AuthNavbar auth={auth} setAuth={setAuth} />

      <main className="p-6 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/login" element={auth ? <Navigate to="/employees" /> : <Login onLogin={() => setAuth(true)} />} />
          <Route path="/employees" element={auth ? <Employees /> : <Navigate to="/login" />} />
          <Route path="/departments" element={auth ? <Departments /> : <Navigate to="/login" />} />
          <Route path="/salaries" element={auth ? <Salaries /> : <Navigate to="/login" />} />
          <Route path="/reports" element={auth ? <Reports /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;

function AuthNavbar({ auth, setAuth }) {
  const location = useLocation();
  if (!auth || location.pathname === "/login") return null;
  return <Navbar setAuth={setAuth} />;
}
