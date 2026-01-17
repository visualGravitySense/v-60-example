import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import logo from '../v60-logo.svg'
import { 
  HiHome, 
  HiOutlineChevronDown,
  HiOutlineDocumentText,
  HiOutlineInformationCircle,
  HiOutlineCog,
  HiOutlineClipboardDocumentList,
  HiOutlineUserGroup,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineReceiptPercent,
  HiOutlineCreditCard
} from 'react-icons/hi2'
import { FaCar } from 'react-icons/fa'
import { MdReceipt } from 'react-icons/md'

const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const dropdownRefs = useRef({})

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
  }, [location])

  useEffect(() => {
    const handleClickOutside = (event) => {
      Object.values(dropdownRefs.current).forEach((ref) => {
        if (ref && !ref.contains(event.target)) {
          setOpenDropdown(null)
        }
      })
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName)
  }

  const navItems = [
    { path: '/', label: 'Avaleht', type: 'link', icon: HiHome },
    {
      label: 'Teenused',
      type: 'dropdown',
      icon: HiOutlineCog,
      items: [
        { path: '/naidud', label: 'Veenäitude teatamine', icon: HiOutlineClipboardDocumentList },
        { path: '/autod', label: 'Parkimine', icon: FaCar },
        { path: '/arve', label: 'Arve e-postile', icon: MdReceipt },
        { path: '/makse', label: 'Makse', icon: HiOutlineCreditCard },
      ]
    },
    {
      label: 'Info',
      type: 'dropdown',
      icon: HiOutlineInformationCircle,
      items: [
        { path: '/kontaktandmed', label: 'Kontaktandmed', icon: HiOutlinePhone },
        { path: '/juhatus', label: 'Juhatus', icon: HiOutlineUserGroup },
      ]
    },
    {
      label: 'Dokumendid',
      type: 'dropdown',
      icon: HiOutlineDocumentText,
      items: [
        { path: '/aruanded', label: 'Aruanded', icon: HiOutlineDocumentText },
        { path: '/protokollid', label: 'Protokollid', icon: HiOutlineClipboardDocumentList },
        { path: '/dokumendid', label: 'Dokumendid', icon: HiOutlineDocumentText },
      ]
    },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname === path
  }

  const isDropdownActive = (items) => {
    return items.some(item => isActive(item.path))
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container">
          <div className="nav-wrapper">
            <Link to="/" className="logo">
              <img src={logo} alt="V60 Logo" className="logo-image" />
              <div className="logo-text">
                <h1>E. Vilde tee 60</h1>
                <span className="logo-subtitle">korteriühistu</span>
              </div>
            </Link>
            <button 
              className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
              id="mobileMenuToggle" 
              aria-label="Toggle menu"
              onClick={toggleMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
              {navItems.map((item, index) => {
                const IconComponent = item.icon
                if (item.type === 'link') {
                  return (
                    <li key={item.path}>
                      <Link 
                        to={item.path} 
                        className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <IconComponent className="nav-icon" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  )
                } else {
                  const dropdownId = `dropdown-${index}`
                  const isOpen = openDropdown === dropdownId
                  const hasActiveChild = isDropdownActive(item.items)
                  
                  return (
                    <li 
                      key={dropdownId}
                      className={`nav-item-dropdown ${isOpen ? 'open' : ''}`}
                      ref={el => dropdownRefs.current[dropdownId] = el}
                    >
                      <button
                        className={`nav-link dropdown-toggle ${hasActiveChild ? 'active' : ''}`}
                        onClick={() => toggleDropdown(dropdownId)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                      >
                        <IconComponent className="nav-icon" />
                        <span>{item.label}</span>
                        <HiOutlineChevronDown className="dropdown-arrow" />
                      </button>
                      <ul className={`dropdown-menu ${isOpen ? 'show' : ''}`}>
                        {item.items.map((subItem) => {
                          const SubIconComponent = subItem.icon
                          return (
                            <li key={subItem.path}>
                              <Link 
                                to={subItem.path} 
                                className={`dropdown-link ${isActive(subItem.path) ? 'active' : ''}`}
                                onClick={() => {
                                  setMobileMenuOpen(false)
                                  setOpenDropdown(null)
                                }}
                              >
                                <SubIconComponent className="dropdown-icon" />
                                <span>{subItem.label}</span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    </li>
                  )
                }
              })}
            </ul>
          </div>
        </div>
      </nav>
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default Layout
