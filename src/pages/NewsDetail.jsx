import { useLoaderData } from "react-router-dom";

function NewsDetail() {
  const { post, comments } = useLoaderData();

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{lineHeight: "36px"}}>{post.title}</h1>

      <p>{post.body}</p>

      <h2 style={{marginTop: "20px", marginBottom: "10px"}}>Комментарии</h2>

      {comments.comments.map((c) => (
        <div key={c.id} style={{ borderBottom: "1px solid gray", margin: "10px 0" }}>
          <p>{c.body}</p>
        </div>
      ))}
    </div>
  );
}

export default NewsDetail;