// app/api/photos/[id]/route.js
export async function GET(req, { params }) {
  const { id } = params;

  const res = await fetch(`https://api.pexels.com/v1/photos/${id}`, {
    headers: {
      Authorization: process.env.PEXELS_API_KEY,
    },
  });

  if (!res.ok) {
    return new Response(JSON.stringify({ error: "No encontrado" }), {
      status: 404,
    });
  }

  const data = await res.json();
  return Response.json(data);
}
