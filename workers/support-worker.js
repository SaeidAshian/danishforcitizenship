export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type' } })
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const key = `support:${ip}`
    const now = Date.now()
    if (!env.RATE_LIMIT && env.SUPPORT_WEBHOOK_URL) return new Response('Rate limiting unavailable', { status: 503 })
    const bucket = env.RATE_LIMIT ? (await env.RATE_LIMIT.get(key)) || '' : ''
    const [count, start] = bucket.split(':').map(Number)
    if (count >= 5 && now - start < 3600000) return new Response('Rate limit exceeded', { status: 429 })
    if (env.RATE_LIMIT) await env.RATE_LIMIT.put(key, `${count && now-start<3600000?count+1:1}:${count&&now-start<3600000?start:now}`, { expirationTtl: 3600 })
    let body
    try { body = await request.json() } catch { return new Response('Invalid JSON', { status: 400 }) }
    const name = typeof body.name==='string'?body.name.trim(): ''
    const email = typeof body.email==='string'?body.email.trim(): ''
    const message = typeof body.message==='string'?body.message.trim(): ''
    if (!name || name.length>80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length<10 || message.length>3000) return new Response('Invalid input', { status: 400 })
    if (/https?:\/\/|buy now|casino/i.test(message)) return new Response('Rejected', { status: 400 })
    if (body.website) return new Response('Rejected', { status: 400 })
    if (!env.SUPPORT_WEBHOOK_URL) return new Response(JSON.stringify({ mode:'development', accepted:true, destination:'support@dansk4pas.dk' }), { status: 202, headers:{'content-type':'application/json'} })
    const response = await fetch(env.SUPPORT_WEBHOOK_URL, { method:'POST', headers:{'content-type':'application/json','authorization':`Bearer ${env.SUPPORT_WEBHOOK_TOKEN}`}, body:JSON.stringify({ name,email,message,destination:'support@dansk4pas.dk' }) })
    return response.ok ? new Response(JSON.stringify({ accepted:true }), { status: 202, headers:{'content-type':'application/json'} }) : new Response('Delivery unavailable', { status: 502 })
  }
}
