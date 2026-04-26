import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DramaDetail from '../views/DramaDetail.vue'
import Profile from '../views/Profile.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

interface RouteMeta {
  title?: string
  requiresAuth?: boolean
}

interface Route {
  path: string
  name: string
  component: any
  props?: boolean
  meta?: RouteMeta
}

const routes: Route[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '追剧助手 - 首页'
    }
  },
  {
    path: '/drama/:id',
    name: 'DramaDetail',
    component: DramaDetail,
    props: true,
    meta: {
      title: '剧集详情'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: '个人中心',
      requiresAuth: true
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      title: '用户登录'
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: {
      title: '用户注册'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '追剧助手'

  if (to.meta.requiresAuth) {
    const isLoggedIn = localStorage.getItem('dramaCurrentUser')
    if (!isLoggedIn) {
      next({ name: 'Login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
