import React, { useState, useEffect } from 'react';
import { IoSearch } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, clearSearch } from '../../feature/menuSlice';
import "./search.css";

function Search() {
    const dispatch = useDispatch();
    const searchQuery = useSelector((state) => state.menu.searchQuery);
    const [localQuery, setLocalQuery] = useState(searchQuery);

    // Redux dagi searchQuery o'zgarganda local state ham yangilanadi
    useEffect(() => {
        setLocalQuery(searchQuery);
    }, [searchQuery]);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setLocalQuery(value);
        // Har harf yozilganda darhol qidirish (real-time search)
        dispatch(setSearchQuery(value));
    };

    const handleSearch = () => {
        dispatch(setSearchQuery(localQuery));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const handleClear = () => {
        setLocalQuery('');
        dispatch(clearSearch());
    };

    return (
        <div className='searchBox m-auto container topBottom'>
            <div className="flex items-center rounded-full border border-gray-300 overflow-hidden shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-green-300">
                <input
                    type="text"
                    value={localQuery}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    placeholder="Ovqat, kategoriya yoki tavsifni qidiring..."
                    className="flex-1 px-4 py-2 text-gray-700 outline-none"
                />
                
                {localQuery && (
                    <button 
                        onClick={handleClear}
                        className="px-3 text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label="Tozalash"
                    >
                        ✕
                    </button>
                )}
                
                <button 
                    onClick={handleSearch}
                    className="bg-[#0B3D2E] p-3 flex items-center justify-center hover:bg-[#0a5d44] transition-colors"
                    aria-label="Qidirish"
                >
                    <IoSearch className="text-white w-5 h-5" />
                </button>
            </div>
        </div>
    );
}

export default Search;