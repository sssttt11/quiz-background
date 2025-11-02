<template>
  <div class="question-manage">
    <div class="search-add">
      <el-input placeholder="题目关键词" v-model="keyword" style="width: 200px; margin-right: 10px;"></el-input>
      <el-button type="primary">查询题目</el-button>
      <el-button type="success" @click="showAddDialog = true">添加题目</el-button>
    </div>
    <el-table :data="questionList" style="margin-top: 20px;">
      <el-table-column prop="serial" label="序号"></el-table-column>
      <el-table-column prop="question" label="问题"></el-table-column>
      <el-table-column prop="options" label="选项"></el-table-column>
      <el-table-column prop="answer" label="答案"></el-table-column>
      <el-table-column label="操作">
        <!-- 修正：使用 scope 传递当前行数据 -->
        <template slot-scope="scope">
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
    <el-dialog title="添加题目" :visible.sync="showAddDialog" width="50%">
      <el-form :model="form" label-width="100px">
        <el-form-item label="序号">
          <el-input v-model="form.serial"></el-input>
        </el-form-item>
        <el-form-item label="问题">
          <el-input v-model="form.question"></el-input>
        </el-form-item>
        <el-form-item label="选项">
          <el-input type="textarea" v-model="form.options" placeholder="用逗号分隔多个选项"></el-input>
        </el-form-item>
        <el-form-item label="答案">
          <el-input v-model="form.answer"></el-input>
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
  name: 'QuestionManage',
  data() {
    return {
      keyword: '',
      questionList: [
        { serial: 1, question: '法国的首都是什么？', options: '巴黎,伦敦,柏林,罗马', answer: '巴黎' },
        { serial: 2, question: '2+3等于多少？', options: '3,4,5,6', answer: '5' },
        { serial: 3, question: '地球的卫星是？', options: '金星,月球,火星,木星', answer: '月球' }
      ],
      currentPage: 1,
      showAddDialog: false,
      form: {
        serial: '',
        question: '',
        options: '',
        answer: ''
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
      console.log('编辑题目:', row);
      // 后续可添加编辑逻辑（如填充表单）
    },
    // 新增：删除操作（使用当前行数据）
    handleDelete(row) {
      console.log('删除题目:', row);
      // 后续可添加删除逻辑
    }
  }
}
</script>

<style scoped>
.search-add {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}
.el-button:hover {
  opacity: 0.8;
  transition: opacity 0.3s; /* 优化hover动画 */
}
</style>