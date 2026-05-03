
export const getProductById = async (id) => {
    const response = await fetch(`https://dummyjson.com/products/${id}`);

    if (!response.ok) {
        throw new Error("Ошибка загрузки товара");
    }

    return await response.json();
}

