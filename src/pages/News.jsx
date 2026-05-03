import { useLoaderData, useSearchParams, Link } from "react-router-dom";

function News() {
  const data = useLoaderData();
  const [params, setParams] = useSearchParams();

  const page = Number(params.get("page")) || 0;

  const nextPage = () => {
    setParams({ page: page + 1 });
  };

  const prevPage = () => {
    if (page > 0) setParams({ page: page - 1 });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Новости</h1>

      {data.posts.map((post) => (
        <Link key={post.id} to={`/news/${post.id}`}>
          <div style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px"
          }}>
            <h3>{post.title}</h3>

            {/* автор */}
            <p>Автор ID: {post.userId}</p>
          </div>
        </Link>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button style={{margin: "10px"}} onClick={prevPage}>Назад</button>
        <button style={{margin: "10px"}} onClick={nextPage}>Вперёд</button>
      </div>
    </div>
  );
}

export default News;