import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// API dan ma'lumot olish
export const fetchMenu = createAsyncThunk("menu/fetchMenu", async () => {
  const response = await fetch("https://navza-back.vercel.app/products"); 
  
  if (!response.ok) {
    throw new Error('Ma\'lumot olishda xatolik');
  }
  return await response.json();
});

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    items: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    searchQuery: "",
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearSearch: (state) => {
      state.searchQuery = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenu.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchMenu.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMenu.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setSearchQuery, clearSearch } = menuSlice.actions;
export default menuSlice.reducer;

// Filtrlangan ma'lumotlarni qaytaruvchi selector
export const selectFilteredMenu = (state) => {
  const { items, searchQuery } = state.menu;
  
  if (!searchQuery || searchQuery.trim() === "") {
    return items;
  }
  
  const query = searchQuery.toLowerCase().trim();
  
  return items.filter((item) => {
    const name = item.name?.toLowerCase() || "";
    const description = item.description?.toLowerCase() || "";
    const category = item.category?.toLowerCase() || "";
    
    return name.includes(query) || 
           description.includes(query) || 
           category.includes(query);
  });
};

// Loading va error holatlarini olish
export const selectMenuStatus = (state) => state.menu.status;
export const selectMenuError = (state) => state.menu.error;