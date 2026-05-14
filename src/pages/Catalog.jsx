import React from 'react'
import { useQuery } from "@tanstack/react-query";
import { getCatalogProducts } from "../api/catalogApi";
import { useFilterStore } from "../hooks/useFilterStore";


function Catalog() {
    const { data, isLoading, isError, isSuccess } =
    useQuery({
        queryKey: ["catalog-products"],
        queryFn: getCatalogProducts 
    });

    const {
        search,
        category,
        price,
        setSearch,
        setCategory,
        setPrice,
        resetFilters
    } = useFilterStore();

    if (isLoading) {
        return <h1>Загрузка...</h1>
    }

    if (isError) {
        return <h1>Ошибка загрузки данных</h1>
    }

    const filteredProducts = data.filter((item) => {
        const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category ? item.category.name.toLowerCase().includes(category.toLowerCase()) : true;
        const matchPrice = price ? item.price <= Number(price) : true;

        return matchSearch && matchCategory && matchPrice;
    })

  return (
    <div style={{ padding: "20px" }}>
        <h1>Catalog</h1>
        <div style={{ display: "flex", justifyContent: 'center' ,gap: "10px", marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <input
                type="text"
                placeholder="Category..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            />
            <input
                type="number"
                placeholder="Max Price..."
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <button onClick={resetFilters}>Reset</button>
        </div>

        {isSuccess && (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: 'center', gap: "20px" }}>
                {filteredProducts.map((item) => (
                    <div key={item.id} style={{ border: "1px solid gray", padding: "15px", width: "250px" }}>
                        <img src={item.images[0]} alt={item.title} width= "200"/>
                        <h3>{item.title}</h3>
                        <p>{item.price}$</p>
                        <p>{item.category.name}</p>
                    </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default Catalog;