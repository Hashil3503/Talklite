import { describe, expect, it, vi } from 'vitest'

// 실제 소켓 없이 onConnect 호출 시점과 subscribe 호출만 확인하는 가짜 STOMP 클라이언트
vi.mock('@stomp/stompjs', () => {
  class FakeClient {
    connected = false
    active = false
    onConnect: () => void = () => {}
    onStompError: (frame: unknown) => void = () => {}
    subscribe = vi.fn(() => ({ unsubscribe: vi.fn() }))
    activate = vi.fn(() => {
      this.active = true
    })
    deactivate = vi.fn(async () => {
      this.active = false
    })
  }
  return { Client: FakeClient }
})

import { getStompClient, subscribeTopic } from './stomp'

describe('T-H5 STOMP 재연결 뒤 구독 복구', () => {
  it('다시 연결되면 등록된 구독을 다시 맺고, 해제한 구독은 맺지 않는다', () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))))
    const client = getStompClient() as unknown as {
      connected: boolean
      onConnect: () => void
      subscribe: ReturnType<typeof vi.fn>
    }
    const subscribedTopics = () => client.subscribe.mock.calls.map((call) => (call as unknown[])[0])

    subscribeTopic('/topic/room/r1', () => {})
    const lobby = subscribeTopic('/topic/lobby', () => {})
    expect(client.subscribe).not.toHaveBeenCalled()

    client.connected = true
    client.onConnect()
    expect(subscribedTopics()).toEqual(['/topic/room/r1', '/topic/lobby'])

    // 연결이 끊겼다가 다시 연결되기 전에 로비 구독을 해제
    client.connected = false
    lobby.unsubscribe()
    client.subscribe.mockClear()

    client.connected = true
    client.onConnect()
    expect(subscribedTopics()).toEqual(['/topic/room/r1'])

    vi.unstubAllGlobals()
  })
})
