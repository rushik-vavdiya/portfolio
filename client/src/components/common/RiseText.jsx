import { Fragment } from 'react'

// Large headings rise into place one word at a time. The text stays plain words for screen readers.
export default function RiseText({ text = '', from = 0 }) {
  return text.trim().split(/\s+/).map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="rise"><span style={{ '--n': from + i }}>{word}</span></span>
    </Fragment>
  ))
}
