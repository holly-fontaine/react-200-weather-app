import Button from "./Button";

const SearchBar = ({ city, onCityChange, onSearch }) => {
  return (
    <div className="flex gap-2 p-6 bg-black/40 rounded-lg shadow-md mb-8 backdrop-blur">
      <input
        type="text"
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        placeholder="Enter city name..."
        className="flex-1 px-4 py-2 border border-gray-400 rounded-lg bg-white/90 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300"
        onKeyPress={(e) => e.key === "Enter" && onSearch()}
      />
      <Button onClick={onSearch} label="Search" variant="primary" />
    </div>
  );
};

export default SearchBar;
