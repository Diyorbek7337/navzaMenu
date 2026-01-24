import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchMenu, 
  selectFilteredMenu 
} from '../../feature/menuSlice';
import Search from '../Search/Search';

function SearchMenuList() {
    const dispatch = useDispatch();
    const allItems = useSelector((state) => state.menu.items);
    const filteredItems = useSelector(selectFilteredMenu);
    const status = useSelector((state) => state.menu.status);
    const searchQuery = useSelector((state) => state.menu.searchQuery);

    // ✅ Console da ko'rish uchun
    console.log("1. Barcha mahsulotlar:", allItems);
    console.log("2. Filtrlangan mahsulotlar:", filteredItems);
    console.log("3. Izlash so'zi:", searchQuery);
    console.log("4. Status:", status);

    useEffect(() => {
        dispatch(fetchMenu());
    }, [dispatch]);

    // Qolgan kod...
    
    return (
        <div>
            <Search />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
                {filteredItems.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SearchMenuList;