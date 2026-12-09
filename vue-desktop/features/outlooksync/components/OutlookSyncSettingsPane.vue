<script setup lang="ts">
import { t } from '@/commons/i18n/i18n'

import CreateLoginPasswordSection from '@/features/oauth-integrations/components/CreateLoginPasswordSection.vue'

import { useOutlookSyncSettingsPane } from '../composables/useOutlookSyncSettingsPane'

const {
  davServer,
  pluginDownloadLink,
  pluginReadMoreLink,
  credentialsHintText,
  isDemo,
} = useOutlookSyncSettingsPane()
</script>

<template>
  <div class="panel_top">
    <h2 class="settings_heading">
      {{ t('OUTLOOKSYNCWEBCLIENT/HEADING_SETTINGS_TAB') }}
    </h2>
  </div>

  <div class="panel_center">
    <div class="fields">
      <CreateLoginPasswordSection />

      <div class="fieldset">
        <div class="hint">{{ t('OUTLOOKSYNCWEBCLIENT/INFO_SYNC_PLUGIN') }}</div>
        <div class="row">
          <span class="label">{{ t('OUTLOOKSYNCWEBCLIENT/LABEL_DAV_SERVER') }}</span>
          <span class="value">{{ davServer }}</span>
        </div>
        <div class="hint" v-html="credentialsHintText"></div>
        <div
          v-if="isDemo"
          class="hint"
          v-html="t('COREWEBCLIENT/INFO_DEMO_MOBILE_CREDENTIALS_HTML')"
        ></div>

        <br />
        <br />

        <div v-if="pluginDownloadLink" class="hint">
          <span>{{ t('OUTLOOKSYNCWEBCLIENT/INFO_PLUGIN_SUPPORTS') }}</span>
          <br />
          <a
            class="link"
            :href="pluginDownloadLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('OUTLOOKSYNCWEBCLIENT/ACTION_DOWNLOAD_PLUGIN') }}
          </a>
        </div>
        <br />
        <div v-if="pluginReadMoreLink" class="hint">
          <span>{{ t('OUTLOOKSYNCWEBCLIENT/INFO_PLUGIN_VERSION') }}</span>
          <br />
          <a
            class="link"
            :href="pluginReadMoreLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('OUTLOOKSYNCWEBCLIENT/ACTION_READ_MORE_PLUGIN') }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
