export const site = {
  name: 'Ashish Anand',
  nickname: 'AJ',
  role: 'Aspiring AI Engineer & Developer',
  email: 'ashishanand1388@gmail.com',
  description:
    'Meet Ashish Anand, also known as AJ — an AI & Machine Learning undergraduate at Parul University. Explore his skills, interactive projects, and journey in code.',
  summary:
    'B.Tech CSE (AI & ML) undergraduate at Parul University, building practical projects and strong software fundamentals.',
}

export function pageMeta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
    ],
  }
}
