export default function Search(setUrl) {

  const Send = () => {
  const url=`https://rickandmortyapi.com/api/character/?name=${document.getElementsByName("character")[0].value}`;
  console.log(url);
  setUrl.setUrl(url);
}

  return (
    <div className="search-container">
      <input type="text"  name="character" placeholder="Buscar personaje..." />
      <button onClick={Send}>Buscar</button>
    </div>
  );
}