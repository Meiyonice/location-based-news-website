function Filters({ category, setCategory }) {
  const filters = ["All", "Nation", "Community", "Crime", "Education", "Sports", "Entertainment", "Business", "Lifestyle", "More"];

  return (
    <section className="filters">
      {filters.map((item) => (
        <button
          key={item}
          className={category === item ? "active-filter" : ""}
          data-category={item !== "All" ? item.toLowerCase() : "all"}
          onClick={() => setCategory(item)}
        >
          {item}
        </button>
      ))}
    </section>
  );
}

export default Filters;
