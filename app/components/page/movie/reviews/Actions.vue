<script setup lang="ts">
import { useToggle } from '@vueuse/core'

const emit = defineEmits(['open-comments'])

const [isCommentsOpened, toggleOpenComments] = useToggle()
const [isLiked, toggleLike] = useToggle()
const [isDisliked, toggleDislike] = useToggle()

const likesCount = ref(20)
const dislikesCount = ref(5)

const emitOpenComments = () => {
  toggleOpenComments()
  emit('open-comments')
}

const like = () => {
  if (isLiked.value) {
    likesCount.value--
  } else {
    likesCount.value++
  }
  toggleLike()
}

const dislike = () => {
  if (isDisliked.value) {
    dislikesCount.value--
  } else {
    dislikesCount.value++
  }
  toggleDislike()
}
</script>

<template>
  <div class="flex w-fit gap-5">
    <UButton
      label="1"
      variant="link"
      :color="isCommentsOpened ? 'white' : 'white-50'"
      icon="i-lucide-message-circle"
      data-testid="comments-btn"
      @click="emitOpenComments"
    />

    <UButton
      :label="likesCount.toString()"
      variant="link"
      :color="isLiked ? 'white' : 'white-50'"
      icon="i-lucide-thumbs-up"
      data-testid="likes-btn"
      @click="like()"
    />

    <UButton
      :label="dislikesCount.toString()"
      variant="link"
      :color="isDisliked ? 'white' : 'white-50'"
      icon="i-lucide-thumbs-down"
      data-testid="dislikes-btn"
      @click="dislike()"
    />
  </div>
</template>
