<template>
  <div class="user-manage">
    <div class="search-add">
      <el-input placeholder="用户名" v-model="username" style="width: 200px; margin-right: 10px;"></el-input>
      <el-button type="primary">查询用户</el-button>
      <el-button type="success" @click="showAddDialog = true">添加用户</el-button>
    </div>
    <el-table :data="userList" style="margin-top: 20px;">
      <el-table-column prop="date" label="日期"></el-table-column>
      <el-table-column prop="username" label="用户名"></el-table-column>
      <el-table-column prop="password" label="密码"></el-table-column>
      <el-table-column label="操作">
        <!-- 修正：使用 scope 传递当前行数据 -->
        <template slot-scope="scope"> <!-- eslint-disable-line vue/no-unused-vars -->
          <el-button type="primary" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="10"
      layout="total, sizes, prev, pager, next, jumper"
      :total="100"
    ></el-pagination>
    <el-dialog title="添加用户" :visible.sync="showAddDialog" width="30%">
      <el-form :model="form" label-width="80px">
        <el-form-item label="日期">
          <el-date-picker v-model="form.date" type="date" placeholder="选择日期"></el-date-picker>
        </el-form-item>
        <el-form-item label="用户名">
          <el-input v-model="form.username"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input type="password" v-model="form.password"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="showAddDialog = false">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'UserManage',
  data() {
    return {
      username: '',
      userList: [
        { date: '2016-05-02', username: '王小虎', password: '123456' },
        { date: '2016-05-04', username: '王小虎', password: '123456' },
        { date: '2016-05-01', username: '王小虎', password: '123456' },
        { date: '2016-05-03', username: '王小虎', password: '123456' }
      ],
      currentPage: 1,
      showAddDialog: false,
      form: {
        date: '',
        username: '',
        password: ''
      }
    }
  },
  methods: {
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    // 新增：编辑操作（使用当前行数据）
    handleEdit(row) {
      console.log('编辑用户:', row);
      // 后续可添加编辑逻辑（如填充表单）
    },
    // 新增：删除操作（使用当前行数据）
    handleDelete(row) {
      console.log('删除用户:', row);
      // 后续可添加删除逻辑
    }
  }
}
</script>

<style scoped>
.search-add {
  display: flex;
  align-items: center;
}
.el-button:hover {
  opacity: 0.8;
  transition: opacity 0.3s; /* 优化hover动画 */
}
</style>