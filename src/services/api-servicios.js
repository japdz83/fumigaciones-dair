import residencialesData from '@/data/servicios-residenciales.json'
import comercialIndustrialData from '@/data/comercial-industrial.json'
import tratamientoCovidData from '@/data/tratamiento-covid.json'
import sistemaInspeccionesData from '@/data/sistema-de-inspecciones.json'
import { mockApiResponse } from './api-base'

export async function getResidentialServicesData() {
  return mockApiResponse(residencialesData)
}

export async function getCommercialIndustrialServicesData() {
  return mockApiResponse(comercialIndustrialData)
}

export async function getCovidTreatmentData() {
  return mockApiResponse(tratamientoCovidData)
}

export async function getInspectionSystemData() {
  return mockApiResponse(sistemaInspeccionesData)
}