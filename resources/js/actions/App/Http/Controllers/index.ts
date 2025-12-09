import NewsletterSignupController from './NewsletterSignupController'
import NewsletterUnsubscribeController from './NewsletterUnsubscribeController'
import GarageController from './GarageController'
import Settings from './Settings'

const Controllers = {
    NewsletterSignupController: Object.assign(NewsletterSignupController, NewsletterSignupController),
    NewsletterUnsubscribeController: Object.assign(NewsletterUnsubscribeController, NewsletterUnsubscribeController),
    GarageController: Object.assign(GarageController, GarageController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers