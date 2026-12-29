const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact({ name, email, subject, message }, text) {
  const errors = {}
  if (name.trim().length < 2) errors.name = text.errorName
  if (!EMAIL.test(email.trim())) errors.email = text.errorEmail
  if (subject.trim().length < 3) errors.subject = text.errorSubject
  if (message.trim().length < 20) errors.message = text.errorMessage
  return errors
}
