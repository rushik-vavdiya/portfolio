export const processSteps = [
  { icon: 'search', title: 'Understand the problem', text: 'Who will use it, how the work happens today, and what would make this a success.', output: 'Written scope', tasks: ['Who will use it', 'How the work happens today', 'What success looks like'] },
  { icon: 'pen', title: 'Design the foundation', text: 'The data model, the main screens and the riskiest part are worked out before the rest depends on them.', output: 'Plan and estimate', tasks: ['Data model', 'Main screens', 'Riskiest part first'] },
  { icon: 'code', title: 'Build in slices', text: 'Each slice works from screen to database, so there is always something real to try.', output: 'Working previews', tasks: ['Screen', 'Server', 'Database'] },
  { icon: 'shield', title: 'Try to break it', text: 'Failed payments, double clicks, wrong roles, small screens and slow connections.', output: 'Checked release', tasks: ['Failed payments and double clicks', 'Wrong roles', 'Small screens, slow connections'] },
  { icon: 'rocket', title: 'Launch', text: 'Domain, hosting, settings and a way back if something goes wrong.', output: 'Live product', tasks: ['Domain and hosting', 'Settings', 'A way back'] },
  { icon: 'support', title: 'Look after it', text: 'Fixes, updates and improvements, guided by how people really use it.', output: 'Ongoing care', tasks: ['Fixes', 'Updates', 'Improvements from real use'] },
]
