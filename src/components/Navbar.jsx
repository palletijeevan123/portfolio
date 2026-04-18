import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#222', color: '#fff' }}>
      <h2>My Portfolio</h2>
      <div>
        <Link to="/" style={{ margin: '10px', color: '#fff' }}>About</Link>
        <Link to="/projects" style={{ margin: '10px', color: '#fff' }}>Projects</Link>
        <Link to="/skills" style={{ margin: '10px', color: '#fff' }}>Skills</Link>
        <Link to="/resume" style={{ margin: '10px', color: '#fff' }}>Resume</Link>
        <Link to="/contact" style={{ margin: '10px', color: '#fff' }}>Contact</Link>
      </div>
    </nav>
  )
}