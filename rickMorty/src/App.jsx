import React, { useState, useEffect } from 'react';
import './App.css';
import imageRickandMorty from './img/rick-morty.png';
import Character from './components/Character';
import Header from './components/header';
import Search from './components/Search';


const App = () => {
  const [characters, setCharacters] = useState(null);
  const [nextPage, setNextPage] = useState("");
  const [prevPage, setPrevPage] = useState("");
  const [page, setPage] = useState(1);
  const [url, setUrl] = useState("https://rickandmortyapi.com/api/character");

  useEffect(() => {
    const fetchCharacters = async () => {
      if (!url) {
        setCharacters(null);
        setNextPage("");
        setPrevPage("");
        setPage(1);
        return;
      }

      const res = await fetch(url);
      const data = await res.json();

      setCharacters(data.results);
      setNextPage(data.info.next);
      setPrevPage(data.info.prev);

      const params = new URL(url).searchParams;
      setPage(parseInt(params.get("page")) || 1);
    };

    fetchCharacters();
  }, [url]);

  return (
    <>
      <Header />
      <Search
      setUrl={setUrl}
      />

      {characters ? (
        <Character
          characters={characters}
          setCharacters={setCharacters}
          page={page}
          setPage={setPage}
          nextPage={nextPage}
          prevPage={prevPage}
          setUrl={setUrl}
        />
      ) : (
        <main className="main">
          <img src={imageRickandMorty} alt="Rick and Morty" className="img-home" />
          <button onClick={() => setUrl("https://rickandmortyapi.com/api/character")} className="btn-search">
            Buscar Personajes
          </button>
        </main>
      )}
    </>
  );
};

export default App;
