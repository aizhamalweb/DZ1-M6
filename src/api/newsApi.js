export const getPosts = async (page = 0) => {
  const limit = 10;
  const skip = page * limit;

  const response = await fetch(
    `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    throw new Error("Ошибка загрузки новостей");
  }

  return await response.json();
};


export const getPostById = async (id) => {
  const response = await fetch(`https://dummyjson.com/posts/${id}`);

  if (!response.ok) {
    throw new Error("Ошибка загрузки новости");
  }

  return await response.json();
};


export const getCommentsByPost = async (id) => {
  const response = await fetch(`https://dummyjson.com/posts/${id}/comments`);

  if (!response.ok) {
    throw new Error("Ошибка загрузки комментариев");
  }

  return await response.json();
};