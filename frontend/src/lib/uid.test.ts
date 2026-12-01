import { describe, expect, it, beforeEach } from 'vitest'
import { getStoredUid, getStoredSecret, saveSessionCredentials } from './uid'

describe('UID 저장', () => {
  beforeEach(() => localStorage.clear())

  it('서버가 발급하기 전에는 빈 문자열을 반환한다', () => {
    expect(getStoredUid()).toBe('')
    expect(getStoredSecret()).toBe('')
  })

  it('서버가 발급한 UID와 비밀값을 저장한다', () => {
    saveSessionCredentials('u-1', 's-1')
    expect(getStoredUid()).toBe('u-1')
    expect(getStoredSecret()).toBe('s-1')
  })
})
