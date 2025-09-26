import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Header from './Components/Header/Header'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers';
import { Suspense } from 'react';

const loadPlayers = async() => {
  const res = await fetch('../public/players.json');
  return res.json();
}

function App() {

  const playersPromise = loadPlayers();

  return (
    <>
      <Navbar></Navbar>
      <Header></Header>
      <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
        <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
      </Suspense>
    </>
  )
}

export default App
