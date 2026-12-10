import homeData from '@/data/home.json'
import { mockApiResponse } from './api-base'

export async function getHomeData() {
  return mockApiResponse(homeData)
}

export async function getHeroSlides() {
  return mockApiResponse(homeData.heroSlides)
}

export async function getIntroServices() {
  return mockApiResponse(homeData.introServices)
}

export async function getFeaturedClients() {
  return mockApiResponse(homeData.clientsSection)
}