<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-header">
        <h1 class="logo">追剧助手</h1>
        <h2 class="title">用户注册</h2>
      </div>
      
      <form class="register-form" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="phone">手机号</label>
          <input 
            type="tel" 
            id="phone" 
            v-model="form.phone" 
            placeholder="请输入手机号" 
            maxlength="11"
            @input="validatePhone"
          >
          <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
        </div>
        
        <div class="form-group">
          <label for="code">验证码</label>
          <div class="code-input-group">
            <input 
              type="text" 
              id="code" 
              v-model="form.code" 
              placeholder="请输入验证码"
              @input="validateCode"
            >
            <button 
              type="button" 
              class="send-code-btn" 
              :disabled="countdown > 0 || !form.phone || errors.phone"
              @click="handleSendCode"
            >
              {{ countdown > 0 ? `${countdown}s后重发` : '发送验证码' }}
            </button>
          </div>
          <div v-if="errors.code" class="error-message">{{ errors.code }}</div>
        </div>
        
        <div class="form-group">
          <label for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="form.password" 
            placeholder="请输入密码（6-20位）"
            @input="validatePassword"
          >
          <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
        </div>
        
        <div class="form-group">
          <label for="confirmPassword">确认密码</label>
          <input 
            type="password" 
            id="confirmPassword" 
            v-model="form.confirmPassword" 
            placeholder="请再次输入密码"
            @input="validateConfirmPassword"
          >
          <div v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</div>
        </div>
        
        <button type="submit" class="register-btn" :disabled="isSubmitting">
          {{ isSubmitting ? '注册中...' : '注册' }}
        </button>
        
        <div class="form-footer">
          <p>已有账号？ <router-link to="/login">立即登录</router-link></p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store'

// Router
const router = useRouter()

// Store
const userStore = useUserStore()

// 响应式状态
const form = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: ''
})

const isSubmitting = ref(false)
const countdown = ref(0)

// 方法
const validatePhone = () => {
  if (!form.phone) {
    errors.phone = '请输入手机号'
  } else if (!userStore.validatePhone(form.phone)) {
    errors.phone = '请输入正确的手机号'
  } else {
    errors.phone = ''
  }
}

const validateCode = () => {
  if (!form.code) {
    errors.code = '请输入验证码'
  } else if (form.code.length !== 6) {
    errors.code = '验证码为6位数字'
  } else {
    errors.code = ''
  }
}

const validatePassword = () => {
  if (!form.password) {
    errors.password = '请输入密码'
  } else if (!userStore.validatePassword(form.password)) {
    errors.password = '密码长度必须在6-20位之间'
  } else {
    errors.password = ''
  }
}

const validateConfirmPassword = () => {
  if (!form.confirmPassword) {
    errors.confirmPassword = '请确认密码'
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = '两次密码输入不一致'
  } else {
    errors.confirmPassword = ''
  }
}

const handleSendCode = () => {
  validatePhone()
  
  if (errors.phone) {
    return
  }
  
  // 模拟发送验证码
  countdown.value = 60
  const timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
  
  alert('验证码已发送到你的手机: 123456')
}

const handleSubmit = async () => {
  // 验证表单
  validatePhone()
  validateCode()
  validatePassword()
  validateConfirmPassword()
  
  if (errors.phone || errors.code || errors.password || errors.confirmPassword) {
    return
  }
  
  isSubmitting.value = true
  
  try {
    const result = userStore.register({
      phone: form.phone,
      password: form.password
    })
    
    if (result.success) {
      alert('注册成功')
      router.push({ name: 'Home' })
    } else {
      alert(result.message)
    }
  } catch (error) {
    alert('注册失败，请稍后重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.register-container {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.register-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  font-size: 32px;
  font-weight: 700;
  color: #667eea;
  margin: 0 0 10px 0;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.form-group input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.code-input-group {
  display: flex;
  gap: 10px;
}

.code-input-group input {
  flex: 1;
}

.send-code-btn {
  background: #f0f0f0;
  border: 1px solid #ddd;
  color: #333;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.send-code-btn:hover:not(:disabled) {
  background: #e0e0e0;
}

.send-code-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  font-size: 12px;
  color: #ff6b6b;
  min-height: 16px;
}

.register-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
}

.register-btn:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-2px);
}

.register-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-footer {
  text-align: center;
  margin-top: 10px;
}

.form-footer p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.form-footer a {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.form-footer a:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .register-container {
    padding: 30px 20px;
  }
  
  .logo {
    font-size: 28px;
  }
  
  .title {
    font-size: 20px;
  }
  
  .code-input-group {
    flex-direction: column;
  }
  
  .send-code-btn {
    width: 100%;
  }
}
</style>