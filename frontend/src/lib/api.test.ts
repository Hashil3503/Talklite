import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getRoom } from './api'

const ROOM = { id: 'r1', game: 'lol', tags: [], capacity: 4, scope: 'PUBLIC', type: 'TEMPORARY', host: 'u1', createdAt: 0, count: 1, members: ['u1'] }

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

/** /api/session 은 sessionStatus 로, 그 밖의 요청은 roomStatuses 를 차례로 응답한다 */
function mockFetch(roomStatuses: number[], sessionStatus = 200) {
  const roomAuth: (string | undefined)[] = []
  const fetchMock = vi.fn(async (input: string, init: RequestInit = {}) => {
    if (input === '/api/session') {
      return sessionStatus === 200 ? json(200, { token: 'new-token', expiresIn: 3600, user: 'u1' }) : json(sessionStatus, {})
    }
    roomAuth.push((init.headers as Record<string, string> | undefined)?.Authorization)
    const status = roomStatuses.shift() ?? 500
    return status === 200 ? json(200, ROOM) : json(status, {})
  })
  vi.stubGlobal('fetch', fetchMock)
  return { fetchMock, roomAuth }
}

const sessionCalls = (fetchMock: ReturnType<typeof vi.fn>) =>
  fetchMock.mock.calls.filter(([url]) => url === '/api/session').length

describe('T-H5 REST 401 세션 재발급', () => {
  beforeEach(() => {
    localStorage.clear()
    localStorage.setItem('talklite_uid', 'u1')
    localStorage.setItem('talklite_token', 'old-token')
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('401이면 세션을 다시 받고 새 토큰으로 한 번 재시도한다', async () => {
    const { fetchMock, roomAuth } = mockFetch([401, 200])

    await expect(getRoom('r1')).resolves.toMatchObject({ id: 'r1' })
    expect(sessionCalls(fetchMock)).toBe(1)
    expect(roomAuth).toEqual(['Bearer old-token', 'Bearer new-token'])
    expect(localStorage.getItem('talklite_token')).toBe('new-token')
  })

  it('401이 아니면 세션을 다시 받지 않는다', async () => {
    const { fetchMock, roomAuth } = mockFetch([403])

    await expect(getRoom('r1')).rejects.toMatchObject({ status: 403 })
    expect(sessionCalls(fetchMock)).toBe(0)
    expect(roomAuth).toHaveLength(1)
  })

  it('재시도도 401이면 더 반복하지 않는다', async () => {
    const { fetchMock, roomAuth } = mockFetch([401, 401])

    await expect(getRoom('r1')).rejects.toMatchObject({ status: 401 })
    expect(sessionCalls(fetchMock)).toBe(1)
    expect(roomAuth).toHaveLength(2)
  })

  it('세션 재발급이 실패하면 재시도 없이 처음 401을 돌려준다', async () => {
    const { fetchMock, roomAuth } = mockFetch([401], 500)

    await expect(getRoom('r1')).rejects.toMatchObject({ status: 401 })
    expect(sessionCalls(fetchMock)).toBe(1)
    expect(roomAuth).toHaveLength(1)
  })
})
