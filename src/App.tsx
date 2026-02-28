import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TextBox from "./components/textbox.tsx";
import bgImage from "./assets/bg-1.png";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div style = {{
            backgroundImage: `url(${bgImage})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            height: '40vh',
            width: '100%',
            maskImage: 'linear-gradient(to bottom, black 20%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 100%)',
            display: 'flex',
            flexDirection: 'column',
            flexWrap: 'wrap',
        }}>
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center'}}>
                <ul style={{fontFamily: "MS Gothic", display: 'flex', flexDirection: 'row', paddingLeft: '0', listStyleType: 'none', marginTop: '0', padding: 'none', gap: '20px', fontSize: "22px", backgroundColor: "white", marginLeft: "auto", marginRight: "auto" }}>
                    <li>About Me</li>
                    <li>News</li>
                    <li>Contact</li>
                    <li>About</li>
                </ul>
            </div>
            <div style = {{fontFamily: "MS Gothic", padding: '10px', alignContent: 'center',flex: 1, flexDirection: 'row'}}>
                <h1 style={{color: "darkblue"}}>Developer Portfolio</h1>
                <h2 style={{color: "darkgreen", outlineColor: "black", outlineWidth: "20px"}}> Matthew Botterill</h2>
                {/*<TextBox text={{text: ["Matthew Botterill"], cur_idx: 0}} />*/}
            </div>

        </div>
      <div style={{maxWidth: '900px', display: "flex", flexDirection: "column", marginRight: "auto", marginLeft: "auto", alignItems: "center"}}>
          <TextBox title="About me" text={{text: ["Hello, I am a recent graduate from the University of Adelaide", "I am passionate about learning new technologies"], cur_idx: 0}}/>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>

        <TextBox title="About me" text={{text: ["This is the current", "Text"], cur_idx: 0, blink: true}} />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
