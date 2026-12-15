import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import CursorFollower from '../components/common/CursorFollower.jsx';
import WhatsAppButton from '../components/common/WhatsAppButton.jsx';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <WhatsAppButton />
      <CursorFollower />
    </div>
  );
}
