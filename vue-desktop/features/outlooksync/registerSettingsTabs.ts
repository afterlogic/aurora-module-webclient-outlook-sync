import { markRaw } from 'vue'

import { isClientModuleAvailable } from '@/commons/utils/settings'

import { registerSettingsTab } from '@/features/settings/utils/settingsTabsRegistry'

import OutlookSyncSettingsPane from './components/OutlookSyncSettingsPane.vue'

export function registerOutlookSyncSettingsTabs(): void {
  if (!isClientModuleAvailable('OutlookSyncWebclient')) {
    return
  }

  registerSettingsTab({
    name: 'outlooksync',
    titleKey: 'OUTLOOKSYNCWEBCLIENT/LABEL_SETTINGS_TAB',
    component: markRaw(OutlookSyncSettingsPane),
  })
}
