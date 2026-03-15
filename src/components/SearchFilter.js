import "./SearchFilter.css";

function SearchFilter({ search, setSearch, maxPrice, setMaxPrice }) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="price-filter">
        <label>Max Price: ₹ {maxPrice}</label>
        <input
          type="range"
          min="500"
          max="100000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

export default SearchFilter;
