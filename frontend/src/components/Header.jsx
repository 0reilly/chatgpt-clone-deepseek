import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="logo">🤖</span>
          ChatGPT Clone
        </h1>
        <p className="header-subtitle">Powered by DeepSeek AI</p>
      </div>
    </header>
  )
}

export default Header