import "./index.css"

const SearchBar = (props) => {
  const { searchText, setSearchText } = props

  return (
    <div className="search-container">
      <input
        type="search"
        placeholder="Search by name or email..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar