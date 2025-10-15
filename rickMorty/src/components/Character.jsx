import React from 'react';
import './Character.css';

const Character = ({ characters, setCharacters, page, setPage, nextPage, prevPage, setUrl }) => {
    const getPageNumber = (url) => {
        if (!url) return 1;
        const params = new URL(url).searchParams;
        return parseInt(params.get('page'));
    };

    const resetCharacters = () => {
        setUrl(null);
        setPage(1);
        setCharacters(null);
    };

    const totalPages = 42;

    const handlePageClick = (num) => {
        setUrl(`https://rickandmortyapi.com/api/character?page=${num}`);
        setPage(num);
    };

    return (
        <div className="characters">
            <div className="container-characters">
                {characters.map((character, index) => (
                    <div className="character-container" key={index}>
                        <div>
                            <img src={character.image} alt={character.name} />
                        </div>
                        <div>
                            <h3>{character.name}</h3>
                            <h6>
                                <span className={character.status === 'Alive' ? 'alive' : 'dead'}>
                                    {character.status}
                                </span>
                            </h6>
                            <p><span className="text-grey">Episodios: </span>{character.episode.length}</p>
                            <p><span className="text-grey">Especie: </span>{character.species}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navegación unificada */}
            <div className="pagination-container">
                {page !== 1 && (
                    <button onClick={() => prevPage && (setUrl(prevPage), setPage(getPageNumber(prevPage)))}>⟵</button>
                )}
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        onClick={() => handlePageClick(i + 1)}
                        className={page === i + 1 ? 'active' : ''}
                    >
                        {i + 1}
                    </button>
                ))}
                {page !== totalPages && (
                    <button onClick={() => nextPage && (setUrl(nextPage), setPage(getPageNumber(nextPage)))}>⟶</button>
                )}
                <button onClick={resetCharacters} className="back-home">Inicio</button>
            </div>
        </div>
    );
};

export default Character;
