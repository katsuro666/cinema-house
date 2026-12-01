// @vitest-environment nuxt
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import PageMovieSimilar from './PageMovieSimilar.vue'
import { ROUTES } from '~/constants/routes'

const mockSimilar = [
  { id: 101, title: 'Аватар' },
  { id: 102, title: 'Начало' }
]

describe('PageMovieSimilar', () => {
  let pushSpy: MockInstance

  beforeEach(() => {
    pushSpy = vi.spyOn(useRouter(), 'push').mockImplementation(async () => {})
  })

  const mountSimilar = (props = {}) =>
    mountSuspended(PageMovieSimilar, {
      props,
      global: {
        stubs: {
          UiMoviesSlider: {
            name: 'UiMoviesSlider',
            props: ['slides'],
            emits: ['slide-click'],
            template: '<div data-testid="movies-slider" />'
          }
        }
      }
    })

  it('Отображает название фильма / сериала, если передан пропс name', async () => {
    const propsName = 'Титаник'
    const wrapper = await mountSimilar({ name: propsName })

    expect(wrapper.find('h4').text()).toBe(`Если вам понравился «${propsName}»`)
  })

  it('Отображает текст "сериал", если передан пропс isTv: true', async () => {
    const wrapper = await mountSimilar({ isTv: true })

    expect(wrapper.find('h4').text()).toBe('Если вам понравился сериал')
  })

  it('Отображает текст "фильм", если isTv не передан или false', async () => {
    const undefinedWrapper = await mountSimilar()
    expect(undefinedWrapper.find('h4').text()).toBe('Если вам понравился фильм')

    const falseWrapper = await mountSimilar({ isTv: false })
    expect(falseWrapper.find('h4').text()).toBe('Если вам понравился фильм')
  })

  it('Не отображает слайдер, если список similar пуст или не передан', async () => {
    const emptyWrapper = await mountSimilar({ similar: [] })
    expect(emptyWrapper.find('[data-testid="movies-slider"]').exists()).toBe(false)

    const undefinedWrapper = await mountSimilar()
    expect(undefinedWrapper.find('[data-testid="movies-slider"]').exists()).toBe(false)
  })

  it('Отображает слайдер и передает в него список похожих фильмов', async () => {
    const wrapper = await mountSimilar({ similar: mockSimilar })

    const slider = wrapper.findComponent({ name: 'UiMoviesSlider' })

    expect(slider.exists()).toBe(true)
    expect(slider.props('slides')).toEqual(mockSimilar)
  })

  it('Переходит на страницу фильма при клике на слайд, если isTv не передан', async () => {
    const wrapper = await mountSimilar({ similar: mockSimilar })
    const slider = wrapper.findComponent({ name: 'UiMoviesSlider' })

    expect(pushSpy).not.toHaveBeenCalled()

    await slider.vm.$emit('slide-click', '101')

    expect(pushSpy).toHaveBeenCalledTimes(1)
    expect(pushSpy).toHaveBeenCalledWith(`${ROUTES.MOVIE}/101`)
  })

  it('Переходит на страницу сериала при клике на слайд, если isTv: true', async () => {
    const wrapper = await mountSimilar({ similar: mockSimilar, isTv: true })
    const slider = wrapper.findComponent({ name: 'UiMoviesSlider' })

    expect(pushSpy).not.toHaveBeenCalled()

    await slider.vm.$emit('slide-click', '101')

    expect(pushSpy).toHaveBeenCalledTimes(1)
    expect(pushSpy).toHaveBeenCalledWith(`${ROUTES.TV}/101`)
  })
})
