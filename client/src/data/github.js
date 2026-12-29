// Your public repositories. Later: fetch from the GitHub API and keep this shape.
const repo = (name, description) => ({ name, description, language: 'JavaScript', url: `https://github.com/rushik-vavdiya/${name}` })

export const github = {
  username: 'rushik-vavdiya',
  repositories: [
    repo('GoCruze', 'Car rental and travel booking platform.'),
    repo('HisabFlow', 'Bookkeeping for homes and small businesses.'),
    repo('ORLA', 'Multi-vendor fashion marketplace.'),
    repo('Embrodary-ERP', 'ERP for an embroidery business.'),
    repo('Portfolio---Rushik.Vavdiya', 'Earlier portfolio website.'),
  ],
  languages: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Liquid'],
}
