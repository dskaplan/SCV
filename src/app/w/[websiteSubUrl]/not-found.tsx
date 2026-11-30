import { resolveTemplate, TemplateThemeProvider } from '~/templates'
import { BluebirdNotice } from '~/templates/bluebird/components/notice'
import { BLUEBIRD_TEMPLATE_ID } from '~/templates/catalog'

// shortcut: not-found pages get no route params, so this assumes the Bluebird site (the only
// website on this deployment); look the template up from the request if that ever changes.
export default function WebsiteNotFound() {
  return (
    <TemplateThemeProvider template={resolveTemplate(BLUEBIRD_TEMPLATE_ID)}>
      <BluebirdNotice
        title='We couldn’t find that page'
        message='The link may be old or mistyped. Everything you need is on our website.'
        linkHref='/'
        linkLabel='Back to the website'
      />
    </TemplateThemeProvider>
  )
}
