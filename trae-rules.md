# Trae编译器个人规则文档

## 📋 基础配置规则

### 1. 语言与环境
- **回复语言**: 始终以简体中文形式进行回复
- **系统环境**: macOS系统专用配置
- **编码格式**: UTF-8
- **换行符**: LF (Unix格式)

### 2. 代码注释规范
- **函数级注释**: 每个函数必须包含详细中文注释
- **注释格式**: 使用JSDoc标准格式
- **必要注释**: 复杂逻辑、算法、业务规则必须注释
- **TODO标记**: 使用 `// TODO: 描述` 标记待办事项

## 🎯 代码风格规范

### 3. 命名规范
- **变量命名**: 驼峰式命名法（camelCase）
  ```javascript
  // ✅ 正确
  const userName = '张三';
  const isLoading = true;
  
  // ❌ 错误
  const user_name = '张三';
  const isloading = true;
  ```

- **组件命名**: PascalCase命名法
  ```javascript
  // ✅ 正确
  function UserProfile() {}
  class ShoppingCart {}
  
  // ❌ 错误
  function userProfile() {}
  class shoppingCart {}
  ```

- **常量命名**: 全大写+下划线（UPPER_SNAKE_CASE）
  ```javascript
  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const API_BASE_URL = 'https://api.example.com';
  ```

- **文件命名**: 
  - 组件文件: PascalCase (Button.js, UserCard.js)
  - 工具函数: camelCase (dateUtils.js, apiClient.js)
  - 配置文件: kebab-case (next.config.js, tailwind.config.js)

### 4. 代码格式规范
- **缩进**: 2个空格（禁止使用tab）
- **引号**: 单引号优先，JSX属性使用双引号
- **分号**: 必须使用分号结尾
- **逗号**: 多行对象和数组的末尾逗号（trailing comma）
- **最大行长**: 100字符

```javascript
// ✅ 正确示例
const user = {
  name: '张三',
  age: 25,
  hobbies: ['reading', 'coding', 'music'],
};

// ❌ 错误示例
const user={
  name:'张三',
  age:25,
  hobbies:['reading','coding','music']
}
```

## 🧩 组件化开发规范

### 5. 组件设计原则
- **单一职责原则**: 每个组件只负责一个功能
- **高复用性**: 组件props设计要通用化
- **低耦合**: 避免组件间直接依赖，使用props和events通信

### 6. 组件文件结构
```
ComponentName/
├── index.js          # 组件导出
├── ComponentName.js  # 主组件文件
├── ComponentName.module.css  # 样式文件（可选）
├── ComponentName.test.js     # 测试文件
└── README.md         # 组件使用说明
```

### 7. Props设计规范
- **类型定义**: 使用PropTypes或TypeScript
- **默认值**: 为非必需props提供合理的默认值
- **命名清晰**: props名称要语义化

```javascript
// ✅ 良好示例
function Button({
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  children,
}) {
  // 实现代码
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};
```

### 8. 状态管理规范
- **最小状态**: 只在必要时使用state
- **提升状态**: 多个组件共享状态提升到共同父组件
- **状态命名**: 使用语义化的状态变量名

```javascript
// ✅ 良好示例
const [isLoading, setIsLoading] = useState(false);
const [userData, setUserData] = useState(null);
const [selectedItems, setSelectedItems] = useState([]);
```

## 🎨 样式规范

### 9. CSS/Tailwind规范
- **原子化优先**: 优先使用TailwindCSS原子类
- **自定义类**: 复杂样式使用CSS Modules或styled-components
- **响应式设计**: 移动端优先（mobile-first）
- **命名规范**: BEM命名法或Tailwind约定

```javascript
// ✅ 良好示例 - Tailwind
<div className="flex items-center justify-between p-4 md:p-6 lg:p-8">

// ✅ 良好示例 - CSS Modules
<div className={styles.userCard}>
  <h3 className={styles.userCard__title}>标题</h3>
</div>
```

### 10. 颜色与主题
- **语义化颜色**: 使用有意义的变量名
- **主题切换**: 支持明暗主题切换
- **颜色常量**: 定义统一的颜色变量

```javascript
// colors.js
export const colors = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
};
```

## 🔄 数据流规范

### 11. API调用规范
- **统一封装**: 所有API调用封装到service层
- **错误处理**: 统一的错误处理机制
- **加载状态**: 提供明确的加载和错误状态

```javascript
// services/api.js
class ApiService {
  async getUser(id) {
    try {
      const response = await fetch(`/api/users/${id}`);
      if (!response.ok) throw new Error('获取用户失败');
      return await response.json();
    } catch (error) {
      console.error('API调用错误:', error);
      throw error;
    }
  }
}
```

### 12. 数据格式化
- **统一格式**: 前后端数据格式保持一致
- **类型转换**: 明确的数据类型转换
- **空值处理**: 合理的空值和默认值处理

## 🧪 测试规范

### 13. 测试策略
- **单元测试**: 每个组件和工具函数必须有测试
- **测试命名**: 描述性测试用例名称
- **覆盖率**: 核心功能测试覆盖率>80%

```javascript
// Button.test.js
describe('Button组件', () => {
  it('应该正确渲染按钮文本', () => {
    render(<Button>点击我</Button>);
    expect(screen.getByText('点击我')).toBeInTheDocument();
  });

  it('应该触发点击事件', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>点击</Button>);
    fireEvent.click(screen.getByText('点击'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 📁 文件组织规范

### 14. 目录结构
```
src/
├── components/          # 可复用组件
│   ├── common/         # 通用组件
│   ├── forms/          # 表单相关
│   └── layout/         # 布局组件
├── pages/              # 页面组件
├── hooks/              # 自定义hooks
├── utils/              # 工具函数
├── services/           # API服务
├── styles/             # 全局样式
├── constants/          # 常量定义
└── types/              # TypeScript类型定义
```

### 15. 文件命名规则
- **页面文件**: kebab-case (user-profile.js)
- **组件文件**: PascalCase (UserProfile.js)
- **工具函数**: camelCase (dateUtils.js)
- **测试文件**: 原文件名.test.js或.spec.js

## 🚀 开发流程规范

### 16. Git提交规范
- **提交格式**: type(scope): description
- **类型说明**:
  - feat: 新功能
  - fix: 修复bug
  - docs: 文档更新
  - style: 代码格式调整
  - refactor: 代码重构
  - test: 测试相关
  - chore: 构建过程或辅助工具的变动

```bash
# ✅ 良好示例
git commit -m "feat(user): 添加用户头像上传功能"
git commit -m "fix(button): 修复按钮禁用状态样式问题"
```

### 17. 代码审查要点
- [ ] 符合命名规范
- [ ] 包含必要的注释
- [ ] 组件职责单一
- [ ] 没有重复代码
- [ ] 错误处理完善
- [ ] 性能优化考虑
- [ ] 测试用例完整

## 📊 性能优化规范

### 18. 性能最佳实践
- **懒加载**: 使用React.lazy()进行组件懒加载
- **memo优化**: 适当使用React.memo和useMemo
- **图片优化**: 使用next/image进行图片优化
- **代码分割**: 路由级别的代码分割

```javascript
// ✅ 良好示例 - 懒加载
const LazyComponent = React.lazy(() => import('./HeavyComponent'));

// ✅ 良好示例 - memo优化
const ExpensiveComponent = React.memo(({ data }) => {
  const processedData = useMemo(() => 
    data.filter(item => item.isActive), [data]
  );
  return <div>{processedData.map(...)}</div>;
});
```

### 19. 监控与调试
- **console规范**: 开发环境使用console.log，生产环境移除
- **错误边界**: 重要组件使用ErrorBoundary
- **性能监控**: 使用Web Vitals监控核心指标

## 🔄 持续更新

### 20. 规则演进
- **定期回顾**: 每月回顾规则适用性
- **团队反馈**: 收集团队成员使用反馈
- **技术更新**: 跟进新技术和最佳实践
- **文档维护**: 保持文档与实际代码同步

---

**最后更新时间**: 2024年12月
**适用范围**: 所有Trae编译器生成的代码
**维护责任**: 技术团队共同维护