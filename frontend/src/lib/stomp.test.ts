import { describe, expect, it, vi } from 'vitest'
import { promptServerRestartRefresh, shouldPromptRefresh } from './stomp'

describe('promptServerRestartRefresh', () => {
  it('defers the confirm until the window regains focus', () => {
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
  it('does not prompt when the server instance is seen for the first time', () => {
    expect(shouldPromptRefresh(null, 'instance-a')).toBe(false)
  })

  it('does not prompt when the instance id is unchanged', () => {
    expect(shouldPromptRefresh('instance-a', 'instance-a')).toBe(false)
  })

  it('prompts when the instance id changed after a server restart', () => {
    expect(shouldPromptRefresh('instance-a', 'instance-b')).toBe(true)
  })
})
