import { cn } from '../../utils/cn.js'
import Image from './Image.jsx'
import ProjectVisual from './ProjectVisual.jsx'

// The project on its own colour: the site in a browser window, with the phone view in front of it.
// `wide` is for stages that span the page, where the screens sit closer together.
export default function DeviceStage({ project, priority, sizes, wide = false, className }) {
  const phone = project.image && project.mobileImage
  return (
    <div data-tint={project.visual} className={cn('stage relative aspect-[16/10] overflow-hidden', wide && 'lg:aspect-[16/9]', className)}>
      <div className={cn('stage-front absolute top-[8%] overflow-hidden rounded-lg bg-white shadow-lift ring-1 ring-black/10 sm:rounded-xl', phone ? 'left-[4%] w-[74%]' : 'left-[8%] w-[84%]', wide && phone && 'lg:left-[9%] lg:w-[66%]')}>
        <div aria-hidden="true" className="flex h-4 items-center gap-1 bg-[#f1f3f7] px-2 sm:h-6 sm:gap-1.5 sm:px-3">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-[#c3cad7] sm:size-2" />)}</div>
        <ProjectVisual project={project} priority={priority} sizes={sizes} />
      </div>
      {phone && (
        <div className={cn('stage-back absolute -bottom-[3%] right-[3%] w-[17%] overflow-hidden rounded-t-xl border-[3px] border-b-0 border-[#12151c] bg-[#12151c] shadow-lift sm:rounded-t-3xl sm:border-[6px] sm:border-b-0', wide && 'lg:right-[8%] lg:w-[14%]')}>
          <Image src={project.mobileImage} alt="" sizes="(min-width: 1024px) 240px, 20vw" priority={priority} width={750} height={1620} className="w-full rounded-t-lg sm:rounded-t-2xl" />
        </div>
      )}
    </div>
  )
}
