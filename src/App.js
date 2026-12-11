import './App.css';
import Numbers from './components/events/on-click/TangSo';
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Menu from './components/menu/Menu';
import Main from './components/main/Main';

function App() {
  return (
    <div className="App">
      <Header />
      <Menu />
      <Main />
      <Numbers />
      <Footer />
    </div>
  );
}

export default App;
