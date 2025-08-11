import React, { useRef, useState } from 'react'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {
  const [menu, setMenu] = useState("home")
  const menuRef = useRef()

  const openMenu = () => {
    menuRef.current.style.right = "0"
  }
  const closeMenu = () => {
    menuRef.current.style.right = "-300px"
  }

  return (
    <div className='navbar'>
      <img className='logo' src={logo} alt="Logo" />
      <img className='menu_open nav-mob-open' onClick={openMenu} src={menu_open} alt="" />
      <ul ref={menuRef} className="nav-menu">
        <img className='menu_close nav-mob-close' onClick={closeMenu} src={menu_close} alt="" />
        <li className={menu === "home" ? "active" : ""}>
          <AnchorLink href="#home" onClick={() => setMenu("home")}>Home</AnchorLink>
        </li>
        <li className={menu === "about" ? "active" : ""}>
          <AnchorLink href="#about" offset="50" onClick={() => setMenu("about")}>About Me</AnchorLink>
        </li>
        <li className={menu === "services" ? "active" : ""}>
          <AnchorLink href="#services" offset="50" onClick={() => setMenu("services")}>Services</AnchorLink>
        </li>
        <li className={menu === "project" ? "active" : ""}>
          <AnchorLink href="#project" offset="50" onClick={() => setMenu("project")}>Portfolio</AnchorLink>
        </li>
        <li className={menu === "contact" ? "active" : ""}>
          <AnchorLink href="#contact" offset="50" onClick={() => setMenu("contact")}>Contact</AnchorLink>
        </li>
      </ul>
      <div className="nav-connect"><AnchorLink href="#contact" offset="50" onClick={() => setMenu("contact")}>Contact With Me</AnchorLink></div>
    </div>
  )
}

export default Navbar
