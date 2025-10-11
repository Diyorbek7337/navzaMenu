import React, { useState } from 'react';
import { IoSearch } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../../feature/menuSlice'; // menuSlice.js ning yo'lini to'g'rilang
import "./search.css";

function Search() {
    // Redux dan dispatch funksiyasini olamiz (action yuborish uchun)
    const dispatch = useDispatch();
    
    // Redux store dan searchQuery ni olamiz
    const searchQuery = useSelector((state) => state.menu.searchQuery);
    
    // Local state (ixtiyoriy, lekin yaxshiroq user experience uchun)
    const [localQuery, setLocalQuery] = useState(searchQuery);

    // Input o'zgarganida ishlaydigan funksiya
    const handleInputChange = (e) => {
        const value = e.target.value;
        setLocalQuery(value); // Local state yangilanadi
        dispatch(setSearchQuery(value)); // Redux store ham yangilanadi
    };

    // Qidiruv tugmasi bosilganda (ixtiyoriy)
    const handleSearch = () => {
        dispatch(setSearchQuery(localQuery));
    };

    // Enter tugmasi bosilganda qidirish
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // Tozalash funksiyasi
    const handleClear = () => {
        setLocalQuery('');
        dispatch(setSearchQuery(''));
    };

    return (
        <div className='searchBox m-auto container topBottom'>
            <div className="flex items-center rounded-full border border-gray-300 overflow-hidden shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-green-300">
                <input
                    type="text"
                    value={localQuery}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    placeholder="Qidirish"
                    className="flex-1 px-4 py-2 text-gray-700 outline-none"
                />
                
                {/* Agar nimadir yozilgan bo'lsa, X tugmasi ko'rsatiladi */}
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