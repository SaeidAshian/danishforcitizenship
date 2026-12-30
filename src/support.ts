export type SupportPayload = { name: string; email: string; message: string; website?: string }

export async function postSupport(payload: SupportPayload) {
  const endpoint = import.meta.env.VITE_SUPPORT_ENDPOINT || '/api/support'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (response.ok) return await response.json() as { accepted: boolean; mode?: string }
    throw new Error(response.status === 429 ? 'Too many requests. Please try again later.' : 'Support request could not be sent.')
  } catch (error) {
    if (import.meta.env.DEV && endpoint === '/api/support') {
      return { accepted: true, mode: 'development' }
    }
    throw error
  }
}
