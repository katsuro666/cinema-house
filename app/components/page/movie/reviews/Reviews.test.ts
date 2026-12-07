// @vitest-environment nuxt
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Reviews from './Reviews.vue'

const mockReviews = [
  { id: '1', author: 'Алексей', content: 'Отличный фильм' },
  { id: '2', author: 'Мария', content: 'Очень понравилось' },
  { id: '3', author: 'Иван', content: 'Рекомендую' }
]

describe('Reviews', () => {
  const mountReviews = (props: { reviews?: typeof mockReviews } = {}) =>
    mount(Reviews, {
      props,
      global: {
        stubs: {
          PageMovieReviewsItem: {
            props: ['review'],
            template: '<div data-testid="review-item">{{ review.content }}</div>'
          }
        }
      }
    })

  it('Показывает "Нет рецензий" при пустом массиве или отсутствии пропса', () => {
    const emptyWrapper = mountReviews({ reviews: [] })
    expect(emptyWrapper.text()).toContain('Нет рецензий')
    expect(emptyWrapper.findAll('[data-testid="review-item"]')).toHaveLength(0)
    expect(emptyWrapper.find('[data-testid="show-all-btn"]').exists()).toBe(false)

    const undefinedWrapper = mountReviews()
    expect(undefinedWrapper.text()).toContain('Нет рецензий')
    expect(undefinedWrapper.findAll('[data-testid="review-item"]')).toHaveLength(0)
    expect(undefinedWrapper.find('[data-testid="show-all-btn"]').exists()).toBe(false)
  })

  it('Показывает две рецензии и кнопку "Посмотреть всё", если отзывов больше двух', () => {
    const wrapper = mountReviews({ reviews: mockReviews })

    const items = wrapper.findAll('[data-testid="review-item"]')
    expect(items).toHaveLength(2)
    expect(items[0]?.text()).toBe('Отличный фильм')
    expect(items[1]?.text()).toBe('Очень понравилось')

    const showAllBtn = wrapper.find('[data-testid="show-all-btn"]')
    expect(showAllBtn.exists()).toBe(true)
  })

  it('Не показывает кнопку "Посмотреть всё", если рецензий две или меньше', () => {
    const wrapper = mountReviews({ reviews: mockReviews.slice(0, 2) })

    expect(wrapper.findAll('[data-testid="review-item"]')).toHaveLength(2)
    expect(wrapper.find('[data-testid="show-all-btn"]').exists()).toBe(false)
  })

  it('После клика по кнопке показывает все отзывы и скрывает кнопку', async () => {
    const wrapper = mountReviews({ reviews: mockReviews })

    const showAllBtn = wrapper.find('[data-testid="show-all-btn"]')
    await showAllBtn.trigger('click')

    const items = wrapper.findAll('[data-testid="review-item"]')
    expect(items).toHaveLength(3)
    expect(items[2]?.text()).toBe('Рекомендую')

    const btnAfterClick = wrapper.find('[data-testid="show-all-btn"]')
    expect(btnAfterClick.exists()).toBe(false)
  })
})
