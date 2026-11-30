import logo from './logo.svg';
import './App.css';

function App() {

  const title = 'Welcome to the blog !'
  const link = "https://www.youtube.com/watch?v=-PTcxz4js5Y"

  return (
    <div className="App">
        <div className="component">
          <h1>{title}</h1>
          <p>{10405}</p>
          <p>{Math.random()*100}</p>
          <a href={link}>youtube</a>
          <p>{[4,5,67,7,6]}</p>
          <p>{"hii guys !!!!"}</p>
        </div>
    </div>
  );
}

export default App;
