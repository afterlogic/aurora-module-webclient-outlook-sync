import { computed } from 'vue'

import { getMobileCredentialsHintText, isDemoUser } from '@/commons/utils/mobileCredentials'

import { useSettingsTabLifecycle } from '@/features/settings/composables/useSettingsTabLifecycle'

import { useGetOutlookSyncInfoQuery } from '../queries/getOutlookSyncInfo.query'
import { parseOutlookSyncSettingsFromBootstrap } from '../utils/parseOutlookSyncSettings'

const OUTLOOK_SYNC_TAB_NAME = 'outlooksync'

export function useOutlookSyncSettingsPane() {
  const moduleSettings = parseOutlookSyncSettingsFromBootstrap()
  const infoQuery = useGetOutlookSyncInfoQuery()

  const davServer = computed(() => infoQuery.data.value?.davServer ?? '')
  const credentialsHintText = getMobileCredentialsHintText()
  const isDemo = isDemoUser()

  function onShow(): void {
    void infoQuery.refetch()
  }

  useSettingsTabLifecycle(OUTLOOK_SYNC_TAB_NAME, {
    onShow,
  })

  return {
    davServer,
    pluginDownloadLink: moduleSettings.pluginDownloadLink,
    pluginReadMoreLink: moduleSettings.pluginReadMoreLink,
    credentialsHintText,
    isDemo,
  }
}
