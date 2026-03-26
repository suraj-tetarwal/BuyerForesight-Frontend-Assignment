import "./index.css"

const SortControls = (props) => {
  const { sortConfig, setSortConfig } = props

  const handleSort = (field) => {
    let direction = "asc"

    if (
      sortConfig.field === field &&
      sortConfig.direction === "asc"
    ) {
      direction = "desc"
    }

    setSortConfig({ field, direction })
  }

  return (
    <div className="sort-container">
      <span className="sort-label">Sort By:</span>

      <button
        className="sort-button"
        onClick={() => handleSort("name")}
      >
        Name
      </button>

      <button
        className="sort-button"
        onClick={() => handleSort("company")}
      >
        Company
      </button>
    </div>
  )
}

export default SortControls