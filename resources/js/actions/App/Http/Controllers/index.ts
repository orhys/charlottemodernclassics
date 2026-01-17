import NewsletterSignupController from './NewsletterSignupController'
import NewsletterUnsubscribeController from './NewsletterUnsubscribeController'
import GarageController from './GarageController'
import VehiclePhotoController from './VehiclePhotoController'
import PublicGarageController from './PublicGarageController'
import Settings from './Settings'

const Controllers = {
    NewsletterSignupController: Object.assign(NewsletterSignupController, NewsletterSignupController),
    NewsletterUnsubscribeController: Object.assign(NewsletterUnsubscribeController, NewsletterUnsubscribeController),
    GarageController: Object.assign(GarageController, GarageController),
    VehiclePhotoController: Object.assign(VehiclePhotoController, VehiclePhotoController),
    PublicGarageController: Object.assign(PublicGarageController, PublicGarageController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers