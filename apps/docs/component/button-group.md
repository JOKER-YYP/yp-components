<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vitepress'

const router = useRouter()
onMounted(() => {
  router.go('/component/button.html#按钮组')
})
</script>

按钮组文档已合并至 [Button 按钮](/component/button#按钮组)。
