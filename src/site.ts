// Site-wide settings. Edit these instead of hunting through templates.
export const site = {
  name: 'Matt Soucoup',
  description: 'Matt Soucoup on leading teams, developer relations, and the AI shift.',
  // Put a photo at public/images/headshot.jpg and set this to '/images/headshot.jpg'.
  // Until then the photo spots show an "MS" monogram.
  headshot: undefined as string | undefined,
  byline: 'Writes about teams, developer relations and AI',
  links: {
    linkedin: 'https://www.linkedin.com/in/msoucoup',
    github: 'https://github.com/codemillmatt',
    rss: '/index.xml',
  },
  // Shown in the "Talks & courses" band on the home and About pages.
  talks: [
    {
      kind: 'Talk',
      title: 'Microsoft Ignite',
      detail: 'Speaker profile',
      url: 'https://ignite.microsoft.com/en-US/speakers/177730559163ignite27-1787605331040001MSsQ',
    },
    {
      kind: 'Talk',
      title: '.NET Conf 2026',
      detail: 'Speaker profile',
      url: 'https://dotnet.microsoft.com/en-us/conf/2026/speakers/matt-soucoup',
    },
    {
      kind: 'Courses',
      title: 'Pluralsight',
      detail: 'Browse my courses',
      url: 'https://www.pluralsight.com/authors/matthew-soucoup',
    },
  ],
};
