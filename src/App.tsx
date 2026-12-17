import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <div className="page home">
      <div className="hero">
        <h1>ATERRE</h1>
        <p className="tagline">Agence Tout Risque</p>
        <p className="motto">Aucun contrat n'est impossible. Aucun plan n'est raisonnable.</p>
      </div>
      <div className="quick-links">
        <NavLink to="/ships">Prix des vaisseaux</NavLink>
        <NavLink to="/loot">Loot</NavLink>
        <NavLink to="/miner">Miner</NavLink>
        <NavLink to="/trade">Trade Routes</NavLink>
        <NavLink to="/hangar">Hangar exécutif</NavLink>
        <NavLink to="/maps">Cartes</NavLink>
        <NavLink to="/timers">Timers</NavLink>
        <NavLink to="/craft">Craft</NavLink>
        <NavLink to="/verse-time">Verse Time</NavLink>
        <NavLink to="/wikelo">Wikelo’s Emporium</NavLink>
        <NavLink to="/loaners">Loaners</NavLink>
        <NavLink to="/agency">L’Agence</NavLink>
      </div>
    </div>
  )
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="page">
      <h1>{title}</h1>
      <p>Section en cours de développement.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="topbar">
          <NavLink to="/" className="logo">
            ATERRE <span>Compagnon</span>
          </NavLink>
          <nav>
            <NavLink to="/ships">Vaisseaux</NavLink>
            <NavLink to="/loot">Loot</NavLink>
            <NavLink to="/miner">Miner</NavLink>
            <NavLink to="/trade">Trade</NavLink>
            <NavLink to="/timers">Timers</NavLink>
            <NavLink to="/overlay">Overlay</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ships" element={<Placeholder title="Prix des vaisseaux" />} />
            <Route path="/loot" element={<Placeholder title="Loot" />} />
            <Route path="/miner" element={<Placeholder title="Miner" />} />
            <Route path="/trade" element={<Placeholder title="Trade Routes" />} />
            <Route path="/hangar" element={<Placeholder title="Hangar exécutif" />} />
            <Route path="/maps" element={<Placeholder title="Cartes" />} />
            <Route path="/timers" element={<Placeholder title="Timers" />} />
            <Route path="/craft" element={<Placeholder title="Craft" />} />
            <Route path="/verse-time" element={<Placeholder title="Verse Time" />} />
            <Route path="/wikelo" element={<Placeholder title="Wikelo’s Emporium" />} />
            <Route path="/loaners" element={<Placeholder title="Loaners" />} />
            <Route path="/agency" element={<Placeholder title="L’Agence" />} />
            <Route path="/overlay" element={<Placeholder title="HUD Overlay (F6)" />} />
          </Routes>
        </main>

        <footer>
          <span>ATERRE Compagnon — dev</span>
          <span>Local · non officiel</span>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
