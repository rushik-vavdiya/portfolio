export const servicePath = (service) => `/services/${service.slug}`

// Services under their group headings, in the order they were saved.
export function serviceGroups(services) {
  return [...new Set(services.map((s) => s.group))].map((name) => ({ name, items: services.filter((s) => s.group === name) }))
}
