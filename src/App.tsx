import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Meetings from "./pages/Meetings";
import Streaming from "./pages/Streaming";
import Webinars from "./pages/Webinars";
import Podcasts from "./pages/Podcasts";
import Analytics from "./pages/Analytics";
import SignIn from "./pages/SignIn";
import GetStarted from "./pages/GetStarted";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/streaming" element={<Streaming />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/podcasts" element={<Podcasts />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/getstarted" element={<GetStarted />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
