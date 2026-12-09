import { getRawSetting } from '@/commons/utils/settings'

import type { OutlookSyncInfo, OutlookSyncModuleSettings } from '../types/outlookSyncSettings'

function readSection(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>
  }

  return {}
}

export function parseOutlookSyncSettingsFromBootstrap(): OutlookSyncModuleSettings {
  const section = readSection(getRawSetting('OutlookSyncWebclient'))

  return {
    pluginDownloadLink:
      typeof section.PluginDownloadLink === 'string' ? section.PluginDownloadLink : '',
    pluginReadMoreLink:
      typeof section.PluginReadMoreLink === 'string' ? section.PluginReadMoreLink : '',
  }
}

export function parseOutlookSyncInfo(raw: unknown): OutlookSyncInfo {
  const section = readSection(raw)
  const dav = section.Dav

  if (!dav || typeof dav !== 'object' || Array.isArray(dav)) {
    return {
      davServer: '',
    }
  }

  const server = (dav as Record<string, unknown>).Server

  return {
    davServer: typeof server === 'string' ? server : '',
  }
}
