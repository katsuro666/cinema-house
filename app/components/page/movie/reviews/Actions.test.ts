// @vitest-environment nuxt
import { UButton } from '#components'
import { mount, type VueWrapper } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import Actions from './Actions.vue'

describe('Actions', () => {
  let wrapper: VueWrapper

  beforeEach(() => {
    wrapper = mount(Actions)
  })

  it('Ставит лайк, и убирает его при повторном клике', async () => {
    const likesBtn = wrapper.find('[data-testid="likes-btn"]')
    const initialLikes = Number(likesBtn.text())

    await likesBtn.trigger('click')
    expect(likesBtn.text()).toBe(String(initialLikes + 1))

    await likesBtn.trigger('click')
    expect(likesBtn.text()).toBe(String(initialLikes))
  })

  it('Ставит дизлайк, и убирает его при повторном клике', async () => {
    const dislikesBtn = wrapper.find('[data-testid="dislikes-btn"]')
    const initialDislikes = Number(dislikesBtn.text())

    await dislikesBtn.trigger('click')
    expect(dislikesBtn.text()).toBe(String(initialDislikes + 1))

    await dislikesBtn.trigger('click')
    expect(dislikesBtn.text()).toBe(String(initialDislikes))
  })

  it('Переключает состояние комментариев и отправляет событие open-comments', async () => {
    const commentsBtn = wrapper.findComponent<typeof UButton>('[data-testid="comments-btn"]')

    expect(commentsBtn.props('color')).toBe('white-50')

    await commentsBtn.trigger('click')
    expect(commentsBtn.props('color')).toBe('white')
    expect(wrapper.emitted('open-comments')).toHaveLength(1)

    await commentsBtn.trigger('click')
    expect(commentsBtn.props('color')).toBe('white-50')
    expect(wrapper.emitted('open-comments')).toHaveLength(2)
  })
})
