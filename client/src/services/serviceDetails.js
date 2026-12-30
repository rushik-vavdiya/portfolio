// Joins the long text of the service pages to the short list. Imported by the service page, the admin and
// the server, so visitors of other pages don't download it.
import { serviceContent } from '../data/serviceContent.js'
import { services } from '../data/services.js'
import { addServiceDetails } from './portfolioService.js'

addServiceDetails(services.map((service) => ({ ...service, ...serviceContent[service.slug] })))
