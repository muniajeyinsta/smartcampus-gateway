import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout.jsx';
import Home from '../pages/public/Home.jsx';
import About from '../pages/public/About.jsx';
import Services from '../pages/public/Services.jsx';
import Fleet from '../pages/public/Fleet.jsx';
import Industries from '../pages/public/Industries.jsx';
import Projects from '../pages/public/Projects.jsx';
import Locations from '../pages/public/Locations.jsx';
import Contact from '../pages/public/Contact.jsx';
import Quote from '../pages/public/Quote.jsx';
import NotFound from '../pages/public/NotFound.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="fleet" element={<Fleet />} />
        <Route path="industries" element={<Industries />} />
        <Route path="projects" element={<Projects />} />
        <Route path="locations" element={<Locations />} />
        <Route path="contact" element={<Contact />} />
        <Route path="quote" element={<Quote />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
