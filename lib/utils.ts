import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function getContinent(country: string): string {
  const continents: Record<string, string> = {
    'Mexico': 'North America',
    'Italy': 'Europe',
    'Japan': 'Asia',
    'Norway': 'Europe',
  }
  return continents[country] || 'Unknown'
}

export function sortStops(stops: any[], sortBy: string) {
  switch (sortBy) {
    case 'name-asc':
      return [...stops].sort((a, b) => a.name.localeCompare(b.name))
    case 'name-desc':
      return [...stops].sort((a, b) => b.name.localeCompare(a.name))
    case 'country-asc':
      return [...stops].sort((a, b) => a.country.localeCompare(b.country))
    case 'country-desc':
      return [...stops].sort((a, b) => b.country.localeCompare(a.country))
    default:
      return stops
  }
}

export function filterStops(stops: any[], filters: {
  search?: string
  continent?: string
}) {
  return stops.filter(stop => {
    const matchesSearch = !filters.search ||
      stop.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      stop.country.toLowerCase().includes(filters.search.toLowerCase())

    const matchesContinent = !filters.continent ||
      getContinent(stop.country) === filters.continent

    return matchesSearch && matchesContinent
  })
}