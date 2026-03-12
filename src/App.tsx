import { useState } from 'react';
import './styles/App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>MAP</h1>
        <p className="tagline">
          A modern React application built with TypeScript and Vite
        </p>
      </header>

      <main className="app-main">
        <section className="card">
          <h2>Welcome to MAP</h2>
          <p>
            Edit <code>src/App.tsx</code> and save to test hot module
            replacement
          </p>

          <div className="counter-section">
            <button onClick={() => setCount((count) => count + 1)}>
              Count is {count}
            </button>
          </div>
        </section>

        <section className="tech-stack">
          <h3>Tech Stack</h3>
          <ul>
            <li>React 18</li>
            <li>TypeScript</li>
            <li>Vite</li>
            <li>CSS3</li>
            <li>Vercel</li>
          </ul>
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ using modern web technologies</p>
      </footer>
    </div>
  );
}

export default App;
