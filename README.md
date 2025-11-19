## 人事宝科技 - 前端后台模板

### 组件说明

#### BmForm


### 目录说明

api 接口
  save 保存 menuListApi
  list 列表 menuListApi
  delete 删除 menuDeleteApi
  info 信息 menuInfoApi

regex 正则

router 路由
  store/permission 动态生成路由
  guard 拦截

styles 样式
  var.css 变量文件
  element-ui.css element-ui 全局修改
  index.css 全局

types 类型
  *.d.ts 全局类型

utils 方法
  auth 认证
  format 数据格式化

views 页面
  portal  员工端页面
  dashboard.vue 页面 短横线
  user.vue
  components
    DoshboardNotice.vue 组件 大驼峰 跟随页面命名
    UserSave.vue

layouts 布局
  default.vue 默认布局
  portal.vue 员工布局

components 组件
  BmForm
    Form.vue
  BmTable
    Table.vue

## Git 贡献提交规范

- 参考 [vue](https://github.com/vuejs/vue/blob/dev/.github/COMMIT_CONVENTION.md) 规范 ([Angular](https://github.com/conventional-changelog/conventional-changelog/tree/master/packages/conventional-changelog-angular))

  - `feat` 增加新功能
  - `fix` 修复问题/BUG
  - `style` 代码风格相关无影响运行结果的
  - `perf` 优化/性能提升
  - `refactor` 重构
  - `revert` 撤销修改
  - `test` 测试相关
  - `docs` 文档/注释
  - `chore` 依赖更新/脚手架配置修改等
  - `workflow` 工作流改进
  - `ci` 持续集成
  - `types` 类型定义文件更改
  - `wip` 开发中
