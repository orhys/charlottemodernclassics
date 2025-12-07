import NewsletterSignupController from './NewsletterSignupController'
import NewsletterUnsubscribeController from './NewsletterUnsubscribeController'
import Settings from './Settings'

const Controllers = {
    NewsletterSignupController: Object.assign(NewsletterSignupController, NewsletterSignupController),
    NewsletterUnsubscribeController: Object.assign(NewsletterUnsubscribeController, NewsletterUnsubscribeController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers