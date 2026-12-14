import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'AssetsMark | Training & Consultancy across MENA',
      },
      {
        name: 'description',
        content: 'AssetsMark provides international training and business consultancy across the Middle East and North Africa, led by Dr Shaher Shohdy since 2011. Contact admin@assetsmark.com.',
      },
      {
        name: 'theme-color',
        content: '#20201f',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
