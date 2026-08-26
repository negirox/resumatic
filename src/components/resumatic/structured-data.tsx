export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Resumatic',
        url: 'https://www.resumatic.app',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (Web browser)',
        description:
          'Free online resume builder. Choose a template, fill in your details, and export a professional resume as PDF or DOCX.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: {
          '@type': 'Person',
          name: 'Mukesh Singh Negi',
          url: 'https://github.com/negirox',
        },
      },
      {
        '@type': 'Organization',
        name: 'Resumatic',
        url: 'https://www.resumatic.app',
        logo: 'https://www.resumatic.app/favicon.ico',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
