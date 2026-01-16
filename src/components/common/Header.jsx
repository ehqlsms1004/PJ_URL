import React, { useState } from "react"
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="header">
            <div className="header-inner">
                {/* 로고 */}
                <Link to='/' className="header-logo">
                    포트폴리오
                </Link>

                {/* 대스크탑 메뉴 */}
                <div className="header-right desktop-only">
                    <nav className="header-nav">
                        <NavLink to='/' end className='header-link'>
                            Home
                        </NavLink>
                        <NavLink to='/projects' className='header-link'>
                            Projects
                        </NavLink>
                        <NavLink to='/contact' className='header-link'>
                            Contact
                        </NavLink>
                    </nav>

                    {/* GitHub */}
                    <a href="https://github.com/ehqlsms1004" target="blank" rel="noopener noreferrer" className="github-btn">
                        GitHub
                    </a>
                </div>

                {/* 모바일 버튼 */}
                <button className="hamburger mobile-only" onClick={() => setOpen(!open)} aria-label="menu">
                    ☰
                </button>
            </div>

            {/* 모바일 메뉴 */}
            {open && (
                <div className="mobile-menu">
                    <NavLink onClick={() => setOpen(false)} to='/' end>
                        Home
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/projects'>
                        Projects
                    </NavLink>
                    <NavLink onClick={() => setOpen(false)} to='/contact'>
                        Contact
                    </NavLink>

                    <a href="https://github.com/ehqlsms1004" target="_blank" rel="noopener noreferrer" className="mobile-github">
                        GitHub
                    </a>
                </div>
            )}
        </header>
    );
}