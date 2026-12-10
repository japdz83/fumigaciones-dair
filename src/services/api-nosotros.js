import nosotrosData from '@/data/nosotros.json'
import { mockApiResponse } from './api-base'

export async function getNosotrosData() {
  return mockApiResponse(nosotrosData)
}

export async function getAllClients() {
  return mockApiResponse(nosotrosData.allClients)
}