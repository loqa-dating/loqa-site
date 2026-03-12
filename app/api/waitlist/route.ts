export async function POST(req: Request) {

  const data = await req.json()

  console.log("Received waitlist data:", data)

  await fetch("https://script.google.com/macros/s/AKfycbyh_z5qBIUKRIglvUFzwNRPfhOktJMz0cz0U6pZuARTkbBrgkt9bGpEBaqZP2Ea_FWu/exec", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })

  return new Response(JSON.stringify({ success: true }), {
    status: 200
  })
}