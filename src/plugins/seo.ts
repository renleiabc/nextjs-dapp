import { Metadata } from 'next';

// import logo from 'public/logo.png';

const WEBSITE_URL = 'https://creatorx.me';
const KEY_WORD: string[] = ['CreatorX', 'Web3-based', 'Platform'];
export type types =
  | 'website'
  | 'article'
  | 'book'
  | 'profile'
  | 'music.song'
  | 'music.album'
  | 'music.playlist'
  | 'music.radio_station'
  | 'video.movie'
  | 'video.episode'
  | 'video.tv_show'
  | 'video.other'
  | undefined;
const DESCR =
  'CreatorX is a Web3-based creator asset management platform dedicated to providing innovative financing, brand promotion, and monetization solutions for content creators worldwide through a creator token system. It enables creators to issue their own exclusive tokens based on their personal reputation and influence, transforming their brand value into tradable digital assets.';
const imagesLogo = '/images/logo.png';
export const handleMateData = ({
  title,
  description = DESCR,
  url = WEBSITE_URL,
  keywords = KEY_WORD,
  imagesUrl = imagesLogo,
  type = 'website'
}: {
  title: string;
  description?: string;
  url?: string;
  keywords?: string[];
  imagesUrl?: string;
  type?: types;
}): Metadata => {
  return {
    metadataBase: new URL(WEBSITE_URL),
    title,
    description,
    icons: [{ rel: 'icon', url: '/images/favicon.ico' }],
    keywords,
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: imagesUrl,
          width: 1200,
          height: 630,
          alt: 'CreatorX Logo'
        }
      ],
      type,
      siteName: 'CreatorX'
    }
  };
};
export const mateSeo: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: 'Web3-based creator asset management platform',
  description: DESCR,
  icons: [{ rel: 'icon', url: '/images/favicon.ico' }],
  keywords: KEY_WORD,
  openGraph: {
    title: 'CreatorX',
    description: DESCR,
    url: WEBSITE_URL,
    images: [
      {
        url: `${WEBSITE_URL}/images/creatorx.jpg`,
        width: 1200,
        height: 630,
        alt: 'CreatorX'
      }
    ],
    type: 'website',
    siteName: 'CreatorX'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CreatorX',
    description: DESCR,
    images: [`${WEBSITE_URL}/images/creatorx.jpg`],
    site: '@CreatorXinc' // 可选
  }
};
