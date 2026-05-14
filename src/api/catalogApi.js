export const getCatalogProducts = async() => {
    const response = await fetch("https://api.escuelajs.co/api/v1/products");

    if (!response.ok) {
        throw new Error("Ошибка загрузки товара");
    }

    return await response.json();
}