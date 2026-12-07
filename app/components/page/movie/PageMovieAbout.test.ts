// @vitest-environment nuxt
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PageMovieAbout from './PageMovieAbout.vue'

describe('PageMovieAbout', () => {
  it('Отображает заголовок "О сериале", если передан isTv: true', () => {
    const wrapper = mount(PageMovieAbout, {
      props: {
        isTv: true
      }
    })

    expect(wrapper.find('h4').text()).toBe('О сериале')
  })

  it('Отображает заголовок "О фильме", если передан isTv: false', () => {
    const wrapper = mount(PageMovieAbout, {
      props: {
        isTv: false
      }
    })

    expect(wrapper.find('h4').text()).toBe('О фильме')
  })

  it('Отображает переданное описание', () => {
    const descriptionText = 'Захватывающий научно-фантастический триллер.'
    const wrapper = mount(PageMovieAbout, {
      props: {
        isTv: false,
        description: descriptionText
      }
    })

    expect(wrapper.find('p').text()).toBe(descriptionText)
  })

  it('Отображает заглушку, если description не передан', () => {
    const wrapper = mount(PageMovieAbout, {
      props: {
        isTv: true
      }
    })

    expect(wrapper.find('p').text()).toBe('Нет описания')
  })

  it('Отображает заглушку, если в description передана пустая строка', () => {
    const wrapper = mount(PageMovieAbout, {
      props: {
        isTv: true,
        description: ''
      }
    })

    expect(wrapper.find('p').text()).toBe('Нет описания')
  })
})
