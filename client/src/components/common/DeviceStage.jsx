import { cn } from '../../utils/cn.js'
import Image from './Image.jsx'
import ProjectVisual from './ProjectVisual.jsx'

// A handset: metal edge, thin black bezel, camera cut-out and home bar. Measured in `cqi`, so it keeps its shape at any size.
function Phone({ src, priority }) {
  return (
    <div aria-hidden="true" className="stage-back @container absolute bottom-[5%] right-[3.5%] w-[20%]">
      <div className="relative rounded-[17cqi] bg-[linear-gradient(145deg,#8b93a3,#2a2f3a_22%,#1a1d24_75%,#6d7482)] p-[1.3cqi] shadow-lift">
        <div className="rounded-[15.8cqi] bg-black p-[3cqi]">
          <div className="relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[13cqi] bg-white">
            <div className="relative h-[11cqi] shrink-0 bg-white">
              <span className="absolute left-1/2 top-[2.5cqi] h-[7.5cqi] w-[28cqi] -translate-x-1/2 rounded-full bg-black" />
            </div>
            <Image src={src} alt="" sizes="(min-width: 1024px) 240px, 20vw" priority={priority} loading="eager" width={750} height={1620} className="min-h-0 w-full flex-1 object-cover object-top" />
            <span className="absolute bottom-[2cqi] left-1/2 h-[1.4cqi] w-[34cqi] -translate-x-1/2 rounded-full bg-black/55" />
          </div>
        </div>
      </div>
    </div>
  )
}

// The project on its own colour: the site in a browser window, with the phone view in front of it.
export default function DeviceStage({ project, priority, sizes, className }) {
  const phone = project.image && project.mobileImage
  return (
    <div data-tint={project.visual} className={cn('stage relative aspect-[16/10] overflow-hidden', className)}>
      <div className={cn('stage-front absolute top-[8%] overflow-hidden rounded-lg bg-white shadow-lift ring-1 ring-black/10 sm:rounded-xl', phone ? 'left-[4%] w-[74%]' : 'left-[8%] w-[84%]')}>
        <div aria-hidden="true" className="flex h-4 items-center gap-1 bg-[#f1f3f7] px-2 sm:h-6 sm:gap-1.5 sm:px-3">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-[#c3cad7] sm:size-2" />)}</div>
        <ProjectVisual project={project} priority={priority} sizes={sizes} eager />
      </div>
      {phone && <Phone src={project.mobileImage} priority={priority} />}
    </div>
  )
}
