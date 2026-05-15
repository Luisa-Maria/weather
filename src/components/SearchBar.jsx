import React from 'react';

const SearchBar = ({ value, onChange, onSearch, }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto group">
      <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
        <span className="material-symbols-outlined text-primary">search</span>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-16 pl-16 pr-6 bg-surface-container-lowest border-none rounded-full neomorphic-recessed text-body-md focus:ring-2 focus:ring-primary-container transition-all duration-300 placeholder:text-on-surface-variant/50"
        placeholder="Busca tu ciudad"
      />
      <div className="absolute inset-y-2 right-2">
        <button
          type="button"
          onClick={onSearch}
          className="h-12 px-8 bg-primary-container text-on-primary-container text-label-md rounded-full hover:shadow-[0_8px_30px_rgb(134,239,172,0.4)] transition-all duration-300 active:scale-95"
        >
         Buscar
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
