import preview from '~~/.storybook/preview'
import { mockReviews } from '~/stories/mocks/reviews'
import Reviews from './Reviews.vue'

const meta = preview.meta({
  title: 'Page/Movie/Reviews',
  component: Reviews,

  tags: ['autodocs']
})

export const Default = meta.story({
  args: {
    reviews: mockReviews
  }
})

export const FewReviews = meta.story({
  args: {
    reviews: mockReviews.slice(0, 2)
  }
})

export const Empty = meta.story({
  args: {
    reviews: []
  }
})
