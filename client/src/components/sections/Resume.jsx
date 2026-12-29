import { Download, Eye, FileText } from 'lucide-react'
import { usePortfolio } from '../../hooks/usePortfolio.js'
import { formatDate } from '../../utils/format.js'
import Button from '../common/Button.jsx'
import Deep from '../common/Deep.jsx'
import Reveal from '../common/Reveal.jsx'
import Section from '../common/Section.jsx'
import Subheading from '../common/Subheading.jsx'

export default function Resume() {
  const { config, content } = usePortfolio()
  const { url, fileName, lastUpdated } = config.resume
  const { labels } = content.copy

  return (
    <Section id="resume">
      <Reveal>
        <Deep className="card-pad flex flex-col gap-6 rounded-2xl md:flex-row md:items-center">
        <span aria-hidden="true" className="icon-tile size-14"><FileText className="size-6" strokeWidth={1.6} /></span>
        <div className="min-w-0 flex-1">
          <Subheading className="heading text-h3">{config.personalInformation.name}, {labels.resumeSuffix}</Subheading>
          <p className="mt-1">{labels.lastUpdated} <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time></p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="accent" href={url} download={fileName} icon={Download}>{labels.downloadPdf}</Button>
          <Button href={url} target="_blank" rel="noreferrer" variant="secondary" icon={Eye}>{labels.viewResume}</Button>
        </div>
      </Deep>
      </Reveal>
    </Section>
  )
}
