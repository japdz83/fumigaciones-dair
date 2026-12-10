import contactoData from '@/data/contacto.json'
import { mockApiResponse } from './api-base'

export async function getContactData() {
  return mockApiResponse(contactoData)
}

export async function sendContactMessage(payload) {
  return mockApiResponse({
    received: true,
    submittedAt: new Date().toISOString(),
    data: payload
  })
}