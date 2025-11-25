import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { menuData } from '../../data/menu';
import logoImage from '../../images/Logo.png';
import './Navbar.css';

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseEnter = (index) => {
    if (!isMobile && menuData.menu[index].submenu) {
      setActiveDropdown(index);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setActiveDropdown(null);
    }
  };

  const handleClick = (e, index) => {
    if (menuData.menu[index].submenu) {
      e.preventDefault();
      if (isMobile) {
        setActiveDropdown(activeDropdown === index ? null : index);
      } else {
        setActiveDropdown(activeDropdown === index ? null : index);
      }
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) {
      setActiveDropdown(null);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <img src={logoImage} alt="TRUSTWell Logo" className="logo-image" />
        </Link>
        
        {/* Hamburger Menu Button */}
        <button 
          className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {menuData.menu.map((item, index) => (
            <div
              key={index}
              className={`nav-item ${activeDropdown === index ? 'active' : ''}`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(e, index)}
            >
              {item.link ? (
                <Link to={item.link} onClick={closeMobileMenu}>{item.title}</Link>
              ) : (
                <span className="nav-link">
                  {item.title} 
                  {item.submenu && <span className="dropdown-arrow">▼</span>}
                </span>
              )}
              {item.submenu && (
                <div className={`dropdown ${activeDropdown === index ? 'active' : ''}`}>
                  {item.submenu.map((subItem, subIndex) => (
                    <Link 
                      key={subIndex} 
                      to={subItem.link} 
                      className="dropdown-item"
                      onClick={closeMobileMenu}
                    >
                      {subItem.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        
        <div className={`header-buttons ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <button className="btn-quote" onClick={closeMobileMenu}>Get A Quote</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;

