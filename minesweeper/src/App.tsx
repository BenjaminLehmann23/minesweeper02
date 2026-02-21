import {useState} from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Minesweeper</h1>
      <div className='card'>
        <button onClick={() => setCount(count => count + 1)}>
          Button with counter: {count}
        </button>
      </div>
      <p>Regular body text</p>
      <p className='read-the-docs'>
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
