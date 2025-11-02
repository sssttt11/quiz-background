import Vue from 'vue'
import Router from 'vue-router'
import HelloWorld from '@/components/HelloWorld'
import UserManage from '@/components/UserManage'
import QuestionManage from '@/components/QuestionManage'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'HelloWorld',
      component: HelloWorld,
      redirect: '/user',
      children: [
        { path: '/user', name: 'UserManage', component: UserManage },
        { path: '/question', name: 'QuestionManage', component: QuestionManage }
      ]
    }
  ]
})