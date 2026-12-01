// @vitest-environment nuxt
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CommentForm from './CommentForm.vue'

describe('CommentForm', () => {
  it('Отображает поле ввода и кнопку отправки', async () => {
    const wrapper = mount(CommentForm)

    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')

    expect(textarea.exists()).toBe(true)
    expect(textarea.attributes('placeholder')).toBe('Написать комментарий...')
    expect(button.exists()).toBe(true)
    expect(button.text()).toContain('Опубликовать')
  })

  it('Отправляет событие publish с текстом комментария и очищает поле после клика', async () => {
    const wrapper = mount(CommentForm)

    const textarea = wrapper.find('textarea')
    const button = wrapper.find('button')

    await textarea.setValue('Комментарий')
    await button.trigger('click')

    expect(wrapper.emitted('publish')).toBeTruthy()
    expect(wrapper.emitted('publish')?.[0]).toEqual(['Комментарий'])
    expect(textarea.element.value).toBe('')
  })
})
