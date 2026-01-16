import React from "react"
import './Footer.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className='footer'>
            <div className='footer-inner'>
                <span>© {year} 브이</span>
                <span>React · Portfolio</span>
            </div>
        </footer>
    )
}