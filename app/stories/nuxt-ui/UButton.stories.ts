import UButton from '#ui/components/Button.vue'
import preview from '~~/.storybook/preview'

const meta = preview.meta({
  title: 'Nuxt UI/Button',
  component: UButton,

  tags: ['autodocs'],

  args: {
    label: 'Смотреть фильм',
    color: 'accent',
    variant: 'solid',
    size: 'lg'
  },

  argTypes: {
    color: {
      control: 'select',
      options: ['accent', 'white', 'white-50'],
      description: 'Цвет кнопки',
      table: {
        category: 'Appearance'
      }
    },

    variant: {
      control: 'select',
      options: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
      description: 'Визуальный вариант кнопки',
      table: {
        category: 'Appearance'
      }
    },

    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: 'Размер кнопки',
      table: {
        category: 'Appearance'
      }
    },

    leadingIcon: {
      control: 'text',
      description: 'Иконка слева',
      table: {
        category: 'Content'
      }
    },

    trailingIcon: {
      control: 'text',
      description: 'Иконка справа',
      table: {
        category: 'Content'
      }
    }
  }
})

export const Playground = meta.story({})

export const Showcase = meta.story({
  render: () => ({
    components: { UButton },
    template: `
      <div class="flex flex-col gap-8 p-4">
        <section class="flex flex-col gap-3">
          <h3>Цвета</h3>

          <div class="flex flex-wrap gap-4">
            <UButton color="accent" label="Accent" />
            <UButton color="white" label="White" />
            <UButton color="white-50" label="White-50" />
          </div>
        </section>

        <section class="flex flex-col gap-3">
          <h3>Варианты</h3>

          <div class="flex flex-wrap gap-4">
            <UButton color="accent" variant="solid" label="Solid" />
            <UButton color="accent" variant="outline" label="Outline" />
            <UButton color="accent" variant="soft" label="Soft" />
            <UButton color="accent" variant="subtle" label="Subtle" />
            <UButton color="accent" variant="ghost" label="Ghost" />
            <UButton color="accent" variant="link" label="Link" />
          </div>
        </section>

        <section class="flex flex-col gap-3">
          <h3>Размеры</h3>

          <div class="flex flex-wrap items-center gap-4">
            <UButton color="accent" size="xs" label="XS" />
            <UButton color="accent" size="sm" label="SM" />
            <UButton color="accent" size="md" label="MD" />
            <UButton color="accent" size="lg" label="LG" />
            <UButton color="accent" size="xl" label="XL" />
            <UButton color="accent" size="2xl" label="2XL" />
          </div>
        </section>

        <section class="flex flex-col gap-3">
          <h3>Состояния</h3>

          <div class="flex flex-wrap gap-4">
            <UButton color="accent" label="Default" />
            <UButton color="accent" disabled label="Disabled" />
            <UButton color="accent" loading label="Loading" />
          </div>
        </section>
      </div>
    `
  }),

  parameters: {
    controls: {
      disable: true
    }
  }
})

export const Disabled = meta.story({
  args: {
    disabled: true
  }
})

export const Loading = meta.story({
  args: {
    loading: true
  }
})

export const WithLeadingIcon = meta.story({
  args: {
    leadingIcon: 'i-lucide-play'
  }
})

export const WithTrailingIcon = meta.story({
  args: {
    trailingIcon: 'i-lucide-arrow-right'
  }
})

export const IconOnly = meta.story({
  args: {
    label: undefined,
    leadingIcon: 'i-lucide-search'
  }
})

export const Block = meta.story({
  args: {
    block: true
  }
})

export const Link = meta.story({
  args: {
    label: 'Все новинки',
    variant: 'link',
    color: 'white-50'
  }
})
