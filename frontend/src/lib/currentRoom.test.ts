import { beforeEach, describe, expect, it } from 'vitest'
import { getInitialRoomId, saveCurrentRoomId } from './currentRoom'

describe('참여 중인 방 기억', () => {
  beforeEach(() => sessionStorage.clear())

  it('주소의 ?room= 값을 먼저 쓴다', () => {
    saveCurrentRoomId('stored')
    expect(getInitialRoomId('?room=from-url')).toBe('from-url')
  })

  it('로비에서 새로고침하면 탭 저장소에 둔 방을 쓴다', () => {
    saveCurrentRoomId('room-1')
    expect(getInitialRoomId('')).toBe('room-1')
  })

  it('방을 나가면 null을 반환한다', () => {
    saveCurrentRoomId('room-1')
    saveCurrentRoomId(null)
    expect(getInitialRoomId('')).toBeNull()
  })
})
