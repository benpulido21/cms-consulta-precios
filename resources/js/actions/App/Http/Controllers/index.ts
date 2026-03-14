import CenterSnapshotController from './CenterSnapshotController'
import DashboardController from './DashboardController'
import MediaController from './MediaController'
import ActivityLogController from './ActivityLogController'
import AgreementController from './AgreementController'
import SupplierController from './SupplierController'
import ThumbnailController from './ThumbnailController'
import CampaignController from './CampaignController'
import CampaignHistoryController from './CampaignHistoryController'
import UserController from './UserController'
import CenterTokenController from './CenterTokenController'
import Settings from './Settings'
import StoreController from './StoreController'
const Controllers = {
    CenterSnapshotController: Object.assign(CenterSnapshotController, CenterSnapshotController),
DashboardController: Object.assign(DashboardController, DashboardController),
MediaController: Object.assign(MediaController, MediaController),
ActivityLogController: Object.assign(ActivityLogController, ActivityLogController),
AgreementController: Object.assign(AgreementController, AgreementController),
SupplierController: Object.assign(SupplierController, SupplierController),
ThumbnailController: Object.assign(ThumbnailController, ThumbnailController),
CampaignController: Object.assign(CampaignController, CampaignController),
CampaignHistoryController: Object.assign(CampaignHistoryController, CampaignHistoryController),
UserController: Object.assign(UserController, UserController),
CenterTokenController: Object.assign(CenterTokenController, CenterTokenController),
Settings: Object.assign(Settings, Settings),
StoreController: Object.assign(StoreController, StoreController),
}

export default Controllers