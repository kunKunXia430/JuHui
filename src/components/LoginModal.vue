<template>
  <div class="detail-modal" :class="{ active: visible }" @click="close">
    <div class="detail-content" style="max-width: 400px;" @click.stop>
      <button class="close-btn" @click="close">×</button>
      <div class="detail-header" style="flex-direction: column; text-align: center; background: #f8f9fa; color: #333; padding: 30px 20px;">
        <h2 class="detail-title" style="margin-bottom: 10px;">用户登录</h2>
        <p style="font-size: 14px; opacity: 0.7;">登录后查看你的收藏和追更进度</p>
      </div>
      <div class="detail-body">
        <form @submit.prevent="handleLogin">
          <div style="margin-bottom: 20px;">
            <label style="display: block; font-size: 14px; margin-bottom: 8px; color: #555;">手机号</label>
            <input type="tel" v-model="form.phone" placeholder="请输入手机号" style="width: 100%; padding: 12px; border: 1px solid #e8e8e8; border-radius: 8px; font-size: 15px; outline: none;" required>
          </div>
          <div style="margin-bottom: 20px;">
            <label style="display: block; font-size: 14px; margin-bottom: 8px; color: #555;">密码</label>
            <input type="password" v-model="form.password" placeholder="请输入密码" style="width: 100%; padding: 12px; border: 1px solid #e8e8e8; border-radius: 8px; font-size: 15px; outline: none;" required>
          </div>
          <button type="submit" style="width: 100%; padding: 12px; background: #667eea; color: white; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; transition: background 0.2s;">登录</button>
        </form>
        <div style="margin-top: 15px; text-align: center; font-size: 14px;">
          <span>还没有账号？</span>
          <a href="javascript:void(0)" @click="closeAndOpenRegister" style="color: #667eea; text-decoration: none; margin-left: 5px;">立即注册</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

// Emits
const emit = defineEmits(['close', 'login', 'openRegister'])

// 响应式状态
const form = ref({
  phone: '',
  password: ''
})

// 方法
const close = () => {
  emit('close')
}

const closeAndOpenRegister = () => {
  emit('close')
  emit('openRegister')
}

const handleLogin = () => {
  emit('login', form.value)
}
</script>