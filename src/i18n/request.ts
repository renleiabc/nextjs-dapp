import { getRequestConfig } from 'next-intl/server';

import { getLocale } from '@/i18n';

export default getRequestConfig(async () => {
  const locale = await getLocale();
  console.log('🚀 ~ getRequestConfig ~ locale:', locale);
  return {
    locale,
    messages: await import(`./lang/${locale}`)
  };
});
