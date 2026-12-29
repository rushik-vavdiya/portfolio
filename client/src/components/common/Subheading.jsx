import { useContext } from 'react'
import { PageContext } from '../../context/page-context.js'

// A heading inside a section. Its level follows the section's own heading, so no level is skipped.
export default function Subheading({ level = 3, ...props }) {
  const { isTitle } = useContext(PageContext)
  const Tag = `h${isTitle ? level - 1 : level}`
  return <Tag {...props} />
}
