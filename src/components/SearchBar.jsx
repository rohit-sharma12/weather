import { useState } from "react";
import { getCoordinates } from "../services/geoApi";

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!city) return;

        try {
            setLoading(true);
            const location = await getCoordinates(city);
            console.log(location);
            

            if (!location) {
                alert("City not found");
                return;
            }

            onSearch({
                lat: location.latitude,
                lon: location.longitude,
                name: location.name,
            });

            setCity(""); 
        } catch {
            alert("Error fetching location");
        } finally {
            setLoading(false);
        }
    };
    

    return (
        <div className="search-bar">
            <input
                className="search-input"
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSearch();
                    }
                }}
            />

            <button className="search-btn" onClick={handleSearch}>
                {loading ? "..." : "Search"}
            </button>
        </div>
    );
};

export default SearchBar;