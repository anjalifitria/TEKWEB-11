import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ totalCount, activeCount, completedCount }) {
  const [openMenuId, setOpenMenuId] = useState(null);

  const MENU_DATA = [
    {
      id: 'tugas',
      label: 'Daftar Tugas',
      subtitle: `${totalCount} Total • ${completedCount} Selesai`,
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80',
      subItems: [
        { label: `Semua Tugas (${totalCount})`, path: '/' },
        { label: `Tugas Aktif (${activeCount})`, path: '/aktif' },
        { label: `Tugas Selesai (${completedCount})`, path: '/selesai' },
      ],
    },
    {
      id: 'info',
      label: 'Informasi',
      subtitle: 'Praktikum 11 React',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
      subItems: [
        { label: 'Statistik & Progres', path: '/statistik' },
        { label: 'Tentang Aplikasi', path: '/tentang' },
      ],
    },
  ];

  const handleToggleMenu = (id) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const activeMenu = MENU_DATA.find((item) => item.id === openMenuId);

  return (
    <header className="site-header">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setOpenMenuId(null)}>
          <span className="logo-mark">✓</span> TaskFlow
        </Link>

        <nav className="navbar-menu">
          {MENU_DATA.map((menu) => {
            const isOpen = openMenuId === menu.id;
            return (
              <button
                key={menu.id}
                type="button"
                onClick={() => handleToggleMenu(menu.id)}
                className={`nav-trigger ${isOpen ? 'active' : ''}`}
              >
                <span>{menu.label}</span>
                <span className={`chevron ${isOpen ? 'rotate' : ''}`}>⌄</span>
              </button>
            );
          })}
        </nav>
      </div>

      {activeMenu && (
        <>
          <div className="mega-menu-panel">
            <div className="mega-menu-banner">
              <img src={activeMenu.image} alt={activeMenu.label} />
              <div className="banner-overlay">
                <div>
                  <h3>{activeMenu.label}</h3>
                  <p style={{ margin: '4px 0 0', color: '#dbeafe', fontSize: '0.85rem' }}>
                    {activeMenu.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="mega-menu-links">
              {activeMenu.subItems.map((sub, index) => (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className={`mega-link ${index === 0 ? 'highlight' : ''}`}
                  onClick={() => setOpenMenuId(null)}
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>

          <div
            className="mega-menu-backdrop"
            onClick={() => setOpenMenuId(null)}
          />
        </>
      )}
    </header>
  );
}

export default Navbar;