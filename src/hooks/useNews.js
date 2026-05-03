import { getPosts, getPostById, getCommentsByPost } from "../api/newsApi";

// список новостей + пагинация
export const newsLoader = async ({ request }) => {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page")) || 0;

  return await getPosts(page);
};


export const newsDetailLoader = async ({ params }) => {
  const post = await getPostById(params.id);
  const comments = await getCommentsByPost(params.id);

  return { post, comments };
};