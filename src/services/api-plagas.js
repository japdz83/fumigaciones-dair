import plagasData from '@/data/plagas.json'
import { mockApiResponse } from './api-base'

export async function getPlagasPageData() {
  return mockApiResponse(plagasData)
}

export async function getAllPests() {
  return mockApiResponse(plagasData.pests)
}

export async function getPestBySlug(slug) {
  const found = plagasData.pests.find((item) => item.slug === slug) || null
  return mockApiResponse(found)
}