import { describe, expect, it, vi } from 'vitest'
import { promptServerRestartRefresh, shouldPromptRefresh } from './stomp'

describe('promptServerRestartRefresh', () => {
  it('창이 다시 포커스될 때까지 확인창을 미룬다', () => {
    const hasFocus = vi.spyOn(document, 'hasFocus').mockReturnValue(false)
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)

    promptServerRestartRefresh()
    expect(confirm).not.toHaveBeenCalled()

    hasFocus.mockReturnValue(true)
    window.dispatchEvent(new Event('focus'))
    expect(confirm).toHaveBeenCalledTimes(1)

    // 한 번 안내한 뒤에는 다시 포커스가 와도 묻지 않는다
    window.dispatchEvent(new Event('focus'))
    expect(confirm).toHaveBeenCalledTimes(1)

    hasFocus.mockRestore()
    confirm.mockRestore()
  })
})

describe('shouldPromptRefresh', () => {
  it('서버 실행 ID를 처음 보면 안내하지 않는다', () => {
    expect(shouldPromptRefresh(null, 'instance-a')).toBe(false)
  })

  it('서버 실행 ID가 같으면 안내하지 않는다', () => {
    expect(shouldPromptRefresh('instance-a', 'instance-a')).toBe(false)
  })

  it('서버 재시작으로 실행 ID가 바뀌면 안내한다', () => {
    expect(shouldPromptRefresh('instance-a', 'instance-b')).toBe(true)
  })
})
