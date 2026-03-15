import "./CategoryFilter.css";

const categories = [
  "All",
  "Mobiles",
  "Laptops",
  "Electronics",
  "Men",
  "Women",
  "Kids",
  "Accessories",
  "Gadgets",
];

function CategoryFilter({ selected, setSelected }) {
  return (
    <div className="category-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={selected === cat ? "active" : ""}
          onClick={() => setSelected(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
