import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Live from "./pages/Live";
import Movies from "./pages/Movies";
import ComingSoon from "./pages/ComingSoon";
import NotFound from "./pages/NotFound";

// Pages not built yet. Each moves out of this list when its step is done.
const upcoming = [
  { path: "/series", title: "Series", step: 4 },
  { path: "/watch/:id", title: "Watch", step: 5 },
  { path: "/login", title: "Sign in", step: 6 },
  { path: "/signup", title: "Create account", step: 6 },
  { path: "/account", title: "Your account", step: 7 },
  { path: "/plans", title: "Plans", step: 8 },
];

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Index />} />
        <Route path="/live" element={<Live />} />
        <Route path="/movies" element={<Movies />} />
        {upcoming.map((p) => (
          <Route key={p.path} path={p.path} element={<ComingSoon title={p.title} step={p.step} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
