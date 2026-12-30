// An address never splits mid-word. If even the smallest size is too wide, it wraps once, before the @.
export default function EmailText({ email }) {
  const at = email.indexOf('@')
  return (
    <>
      <span className="whitespace-nowrap">{email.slice(0, at)}</span>
      <wbr />
      <span className="whitespace-nowrap">{email.slice(at)}</span>
    </>
  )
}
