
export const profile = {
  name: 'Michaella Niyonkuru',
  title: 'Software Engineer',
  tagline: 'Java · Spring Boot · Angular · Full-Stack · Financial Technology',
  location: 'Montréal, QC',
  email: 'angemichaella@yahoo.fr', 
  openTo: 'Always open to new opportunities and good conversations.',
  photo: 'photo.jpg',
  resume: 'resume.pdf',
  links: [
    { label: 'GitHub', url: 'https://github.com/angemichaella' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/angemichaella/' },
  ],

  projects: [
    {
      name: 'AI Support Agent',
      kind: 'Applied AI · Exploratory',
      description:
        'Prototype combining application context, user inputs and diagnostic data through MCP-based tools and REST services to speed up issue triage.',
      tags: ['MCP', 'Amazon Bedrock', 'Tool calling', 'REST'],
      url: '',
    },
    {
      name: 'Scenario Grid Kit',
      kind: 'Angular · Open source',
      description:
        'A reusable Angular + AG Grid toolkit for data-heavy screens: bulk editing, inline validation and Excel-style copy/paste.',
      tags: ['Angular', 'AG Grid', 'RxJS', 'TypeScript'],
      url: 'https://github.com/angemichaella/scenario-grid-kit',
    },
    {
      name: 'Spring Validation Engine',
      kind: 'Java · Open source',
      description:
        'A rule-based validation framework for Spring Boot that keeps data consistent across connected workflows before it reaches downstream systems.',
      tags: ['Java', 'Spring Boot', 'GraphQL', 'Testing'],
      url: 'https://github.com/angemichaella/spring-validation-engine', 
    },
  ],

  topics: [
    {
      title: 'Model Context Protocol in the enterprise',
      summary: 'How MCP standardises the way LLMs reach tools and data, and what it means for internal support tooling.',
      url: 'https://modelcontextprotocol.io/introduction',
    },
    {
      title: 'Testing modern Angular apps',
      summary: 'Why moving from Karma to Vitest and Playwright made our releases faster and more trustworthy.',
      url: 'https://playwright.dev/docs/intro',
    },
    {
      title: 'Stress testing in market risk',
      summary: 'A plain-language look at scenario design and why regulators ask banks to model the worst case.',
      url: 'https://www.bis.org/bcbs/publ/d450.htm',
    },
  ],

  education: {
    degree: 'B.Sc. Computer Science, Data Science Option',
    school: 'University of Ottawa',
    year: '2021',
  },
  languages: 'English & French — professional fluency',
};
