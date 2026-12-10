import siteData from '@/data/site.json'
import { mockApiResponse } from './api-base'

export async function getSiteConfig() {
  return mockApiResponse(siteData)
}