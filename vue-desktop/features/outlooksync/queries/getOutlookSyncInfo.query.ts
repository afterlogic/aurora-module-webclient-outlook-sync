import { useQuery } from '@tanstack/vue-query'

import { parseOutlookSyncInfo } from '../utils/parseOutlookSyncSettings'

export const OUTLOOK_SYNC_INFO_QUERY_KEY = ['MobileSync', 'GetInfo', {}] as const

export function useGetOutlookSyncInfoQuery(enabled = true) {
  return useQuery({
    queryKey: OUTLOOK_SYNC_INFO_QUERY_KEY,
    select: parseOutlookSyncInfo,
    enabled,
  })
}
