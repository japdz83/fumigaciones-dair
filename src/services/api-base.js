export async function mockApiResponse(data, delay = 150) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        status: 200,
        data: structuredClone(data)
      })
    }, delay)
  })
}