import Game from './components/game';
import styles from './app.module.css';

function App() {
  return (
    <>
      <h1>Minesweeper</h1>
      <Game />
      <p className={styles.instructions}>Instructions lorum ipsum</p>
    </>
  );
}

export default App;
