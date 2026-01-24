import React from 'react'
import Header from "../Header/Header"
import Search from '../Search/Search'
import Categories from '../Categories/Categories'
import SearchMenuList from '../Search/SearchMenuList'

function Main() {
  return (
    <div className='MainBox'>
        <Header />
        {/* <SearchMenuList/> */}
        <Search />

        <Categories/>
    </div>
  )
}

export default Main