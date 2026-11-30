import { useGetCategoriesQuery } from "../redux/api/gqlApi";

const CategoriesList = ({ selected = null, onSelect = () => {} }) => {
  const { data: categories = [], isLoading, isError } = useGetCategoriesQuery();

  const buttonClass = (active) =>
    `p-3 rounded-2xl ${active ? "bg-plum text-white" : "bg-navbar"}`;

  return (
    <div className="flex flex-row gap-2 flex-wrap">
      <button
        className={buttonClass(selected === null)}
        key="All"
        aria-pressed={selected === null}
        onClick={() => onSelect(null)}>
        All
      </button>
      {categories.map((category) => (
        <button
          className={buttonClass(selected === category)}
          key={category}
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}>
          {category}
        </button>
      ))}
      {isLoading && <span className="p-3">Loading categories...</span>}
      {isError && (
        <span className="p-3 text-red-500">Could not load categories.</span>
      )}
    </div>
  );
};

export default CategoriesList;
