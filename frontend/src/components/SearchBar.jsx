const SearchBar = ({ search, setSearch }) => {
    return (
        <div className="input-group">
            <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
            </span>

            <input
                type="text"
                className="form-control shadow-none"
                placeholder="Search notes..."
                aria-label="Search notes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}

            />
        </div>
    );
};

export default SearchBar;