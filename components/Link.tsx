'use client';

import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { useHref } from '@/lib/i18n/client';

/** next/link that keeps the visitor in the language of the page: on /fr, internal links point to /fr. */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const localize = useHref();
  return <NextLink href={typeof href === 'string' ? localize(href) : href} {...rest} />;
}
