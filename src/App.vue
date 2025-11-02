<template>
  <el-container class="app-container">
    <!-- 新增 Header 区域 -->
    <el-header class="app-header">
      <h1>Quiz后台管理</h1>
    </el-header>
    <el-container>
      <el-aside width="200px">
        <el-menu
          default-active="2-1"
          class="sidebar-menu"
        >
          <el-menu-item index="1">
            <i class="el-icon-setting"></i>
            <span slot="title">系统信息管理</span>
          </el-menu-item>
          <el-submenu index="2">
            <template slot="title">
              <i class="el-icon-user"></i>
              <span slot="title">用户管理</span>
            </template>
            <el-menu-item index="2-1" @click="currentComponent = 'UserManage'">用户管理</el-menu-item>
            <el-menu-item index="2-2" @click="currentComponent = 'QuestionManage'">题目管理</el-menu-item>
          </el-submenu>
        </el-menu>
      </el-aside>
      <el-main>
        <component :is="currentComponent"></component>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import UserManage from './components/UserManage.vue'
import QuestionManage from './components/QuestionManage.vue'

export default {
  name: 'App',
  components: {
    UserManage,
    QuestionManage
  },
  data() {
    return {
      currentComponent: 'UserManage'
    }
  }
}
</script>

<style>
.app-container {
  height: 100vh;
}
.app-header {
  background-color: #f0f2f5;
  padding: 10px 20px;
  border-bottom: 1px solid #ddd;
}
.app-header h1 {
  font-size: 20px;
  margin: 0;
  font-weight: 600;
}
.sidebar-menu {
  border-right: none;
}
.el-main {
  padding: 20px;
}
</style>