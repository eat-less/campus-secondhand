# 校园二手交易平台

一个基于 Django + Vue 3 开发的校园二手物品交易系统，支持商品发布、浏览、搜索、交易、私信互动、评论管理、后台运营等完整功能。

## 项目简介

本项目采用前后端分离架构，后端基于 Django + Django REST Framework 提供 RESTful API，前端使用 Vue 3 + Vue Router + Axios 构建交互界面，数据库采用 MySQL，身份认证使用 JWT（HS256），构建工具为 Vite。

## 技术栈

### 后端

| 技术 | 版本/说明 |
|------|----------|
| Python | 3.x |
| Django | 5.2.x |
| Django REST Framework | RESTful API 开发 |
| djangorestframework-simplejwt | JWT 身份认证 |
| django-cors-headers | 跨域处理 |
| django-filter | 搜索过滤 |
| MySQL | 数据库 (使用 mysqlclient 或 PyMySQL 驱动) |
| PBKDF2-SHA256 | 密码哈希 |
| HS256 (HMAC-SHA256) | JWT 签名算法 |
| SMTP + TLS | 邮件发送（验证码） |

### 前端

| 技术 | 版本/说明 |
|------|----------|
| Vue | 3.5.24 |
| Vue Router | 4.6.4 |
| Axios | 1.13.2 |
| ECharts | 6.0.0 |
| Vite | 7.2.4 |

## 功能模块

### 用户端功能

| 功能模块 | 功能说明 |
|---------|----------|
| 用户注册登录 | 学号+邮箱+密码注册，邮箱验证码验证，JWT 令牌登录 |
| 密码重置 | 通过邮箱验证码重置密码 |
| 个人中心 | 编辑昵称、头像、简介、地址，查看信誉分 |
| 商品浏览 | 按分类、价格、浏览量、点赞数排序浏览商品 |
| 商品搜索 | 关键词搜索 + 价格区间筛选 |
| 商品发布 | 上传图片、填写标题描述价格，提交后待审核 |
| 商品详情 | 查看图片、描述、卖家信息、评论 |
| 点赞收藏 | 对商品点赞/收藏，可在个人中心查看 |
| 订单交易 | 选择自提/配送，创建订单 |
| 确认收货 | 买家确认收货，增加卖家信誉分 |
| 申请退货 | 支持申请退货流程 |
| 私信功能 | 用户间一对一私信沟通 |
| 评论评价 | 商品评论、回复、评分、评价图片 |
| 关注功能 | 关注其他卖家 |
| 公告查看 | 查看管理员发布的公告 |

### 管理员端功能

| 功能模块 | 功能说明 |
|---------|----------|
| 商品审核 | 审核用户发布的商品，通过/拒绝/下架 |
| 用户管理 | 查看用户列表，删除违规用户，设置管理员 |
| 订单管理 | 查看所有订单，按状态筛选 |
| 评论管理 | 查看/删除违规评论 |
| 公告管理 | 发布、编辑、删除系统公告 |
| 数据统计 | ECharts 图表展示交易数据统计 |

## 项目结构

```
biyesheji/                          # 项目根目录
├── README.md                       # 项目说明文档
├── .gitignore                      # Git 忽略文件
└── ershou/                         # Django 项目主目录
    ├── manage.py                   # Django 管理脚本
    ├── db.sqlite3                  # 数据库文件（可选）
    ├── ershou/                     # Django 配置目录
    │   ├── __init__.py
    │   ├── settings.py             # 项目配置（数据库、JWT、邮件等）
    │   ├── urls.py                 # 根路由配置
    │   ├── asgi.py
    │   └── wsgi.py
    ├── accounts/                   # 用户认证模块
    │   ├── models.py               # 用户扩展模型 (UserProfile)
    │   ├── views.py                # 注册/登录/登出/资料/验证码
    │   ├── serializers.py          # 用户数据序列化器
    │   ├── urls.py                 # 认证相关路由
    │   ├── validators.py           # 密码强度验证器
    │   ├── admin.py
    │   └── migrations/             # 数据库迁移文件
    ├── app/                        # 业务核心模块
    │   ├── models.py               # 商品/订单/评论/消息等模型
    │   ├── views.py                # 业务逻辑视图（核心）
    │   ├── serializers.py          # 业务数据序列化器
    │   ├── urls.py                 # 业务路由
    │   ├── admin.py
    │   └── migrations/             # 数据库迁移文件
    ├── media/                      # 用户上传文件目录
    │   ├── avatars/                # 用户头像
    │   ├── products/               # 商品图片
    │   └── comments/               # 评论图片
    └── Vue/                        # 前端项目目录
        ├── index.html
        ├── package.json            # 前端依赖配置
        ├── vite.config.js          # Vite 构建配置
        └── src/
            ├── main.js             # 入口文件
            ├── App.vue             # 根组件
            ├── axios.js            # Axios 封装（请求拦截器）
            ├── router/
            │   └── index.js        # 前端路由配置
            ├── views/              # 页面组件
            │   ├── Home.vue        # 首页/商品列表
            │   ├── Login.vue       # 登录页
            │   ├── Register.vue    # 注册页
            │   ├── PasswordReset.vue  # 密码重置
            │   ├── Profile.vue     # 个人中心
            │   ├── Publish.vue     # 发布商品
            │   ├── ProductDetail.vue  # 商品详情
            │   ├── Messages.vue    # 消息列表
            │   ├── MessageDetail.vue  # 消息详情
            │   ├── Transactions.vue   # 交易记录
            │   ├── Announcements.vue  # 公告列表
            │   ├── AdminDashboard.vue # 管理员后台
            │   ├── admin/              # 管理员子页面
            │   │   ├── ProductManagement.vue
            │   │   ├── UserManagement.vue
            │   │   ├── OrderManagement.vue
            │   │   ├── CommentManagement.vue
            │   │   ├── AnnouncementManagement.vue
            │   │   └── StatisticsManagement.vue
            │   └── NotFound.vue        # 404 页面
            └── styles/
                ├── global.css
                └── style.css
```

## 数据库表结构

### 核心数据表

| 表名（模型） | 说明 | 关键字段 |
|-------------|------|---------|
| auth_user | Django 内置用户表 | id, username, password, email, is_superuser |
| accounts_userprofile | 用户扩展信息 | user(FK), student_id, nickname, avatar, reputation, address |
| app_product | 商品表 | seller(FK), category, title, description, price, status, views, likes_count |
| app_productimage | 商品图片表 | product(FK), image |
| app_category | 商品分类表 | name, description |
| app_comment | 评论表 | user(FK), product(FK), content, rating, image, reply_to |
| app_order | 订单表 | buyer(FK), seller(FK), total_amount, status, payment_method, delivery_method |
| app_orderitem | 订单项表 | order(FK), product(FK), quantity, unit_price |
| app_message | 私信表 | sender(FK), receiver(FK), content, is_read |
| app_follow | 关注表 | follower(FK), followed(FK) |
| app_like | 点赞表 | user(FK), product(FK) |
| app_favorite | 收藏表 | user(FK), product(FK) |
| app_announcement | 公告表 | title, content, is_active |
| app_statistics | 统计表 | date, total_orders, total_sales |

## 安全机制

| 机制 | 说明 |
|------|------|
| JWT 认证 | HS256 签名，access_token 有效期1天，refresh_token 有效期7天 |
| 密码哈希 | PBKDF2-SHA256，600,000 次迭代，独立随机 salt |
| 密码强度 | 至少8位，包含字母和数字 |
| 邮箱验证 | 注册和密码重置需验证邮箱验证码，有效期10分钟 |
| 权限控制 | 普通用户 / 管理员 权限分离，接口级权限校验 |
| CORS | django-cors-headers 配置跨域，允许凭证传输 |

## 安装与运行

### 环境要求

- Python >= 3.8
- Node.js >= 14.x
- MySQL >= 5.7 或使用 SQLite（默认）

### 步骤一：克隆项目

```bash
git clone <your-repo-url>
cd biyesheji
```

### 步骤二：后端配置

#### 1. 创建虚拟环境并激活

```bash
cd ershou
python -m venv .venv
# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# Windows (CMD)
.venv\Scripts\activate.bat
# Linux / macOS
source .venv/bin/activate
```

#### 2. 安装依赖

```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers django-filter pymysql pillow
```

#### 3. 数据库配置

打开 `ershou/ershou/settings.py`，根据实际情况修改数据库配置：

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'ershou',
        'USER': 'root',
        'PASSWORD': 'your_password',
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}
```

> 如需使用 SQLite（无需安装 MySQL），可改为：
> ```python
> DATABASES = {
>     'default': {
>         'ENGINE': 'django.db.backends.sqlite3',
>         'NAME': BASE_DIR / 'db.sqlite3',
>     }
> }
> ```

#### 4. 执行数据库迁移

```bash
python manage.py makemigrations accounts app
python manage.py migrate
```

#### 5. 创建管理员账号

```bash
python manage.py createsuperuser
# 按提示输入用户名、邮箱、密码
```

#### 6. 修改敏感信息

打开 `ershou/ershou/settings.py`，修改以下字段为你自己的配置：

```python
SECRET_KEY = 'your-secret-key-here'     # 生产环境请替换为复杂随机字符串
EMAIL_HOST_USER = 'your-email@qq.com'   # 发件邮箱
EMAIL_HOST_PASSWORD = 'your-auth-code'  # QQ 邮箱授权码
DEFAULT_FROM_EMAIL = 'your-email@qq.com'
```

#### 7. 启动后端服务

```bash
python manage.py runserver
# 后端运行地址: http://127.0.0.1:8000
```

### 步骤三：前端配置

#### 1. 安装依赖

```bash
cd ershou/Vue
npm install
```

#### 2. 配置 API 地址（可选）

打开 `ershou/Vue/src/axios.js`，如后端地址不同可修改：

```javascript
baseURL: 'http://127.0.0.1:8000/api'
```

#### 3. 启动前端开发服务器

```bash
npm run dev
# 前端运行地址: http://localhost:5173
```

### 步骤四：访问系统

- **用户端**：浏览器打开 http://localhost:5173
- **Django 管理后台**：浏览器打开 http://127.0.0.1:8000/admin
- **管理员账号**：使用 `createsuperuser` 创建的账号登录前端，进入管理后台

## 主要 API 接口

### 认证模块 `/api/accounts/`

| 接口 | 方法 | 说明 |
|------|------|------|
| register/ | POST | 用户注册 |
| login/ | POST | 用户登录，返回 JWT |
| logout/ | POST | 用户登出 |
| profile/ | GET / PUT | 获取/更新个人资料 |
| send-verification-code/ | POST | 发送邮箱验证码 |
| password-reset/ | POST | 密码重置 |
| refresh-token/ | POST | 刷新 access_token |

### 业务模块 `/api/`

| 接口 | 方法 | 说明 |
|------|------|------|
| products/ | GET | 商品列表（支持搜索、筛选、排序） |
| products/ | POST | 发布商品（需登录） |
| products/{id}/ | GET | 商品详情 |
| products/{id}/toggle-like/ | POST | 点赞/取消点赞 |
| products/{id}/toggle-favorite/ | POST | 收藏/取消收藏 |
| products/{id}/comments/ | GET / POST | 商品评论列表/发布评论 |
| orders/create/ | POST | 创建订单 |
| messages/ | GET / POST | 私信列表/发送私信 |
| messages/{user_id}/ | GET | 与指定用户的对话 |
| transactions/ | GET | 交易记录 |
| user/likes/ | GET | 我的点赞 |
| user/favorites/ | GET | 我的收藏 |
| user/announcements/ | GET | 系统公告 |
| admin/products/ | GET | 商品审核管理（管理员） |
| admin/users/ | GET | 用户管理（管理员） |
| admin/orders/ | GET | 订单管理（管理员） |
| admin/statistics/ | GET | 数据统计（管理员） |
| admin/announcements/ | GET / POST | 公告管理（管理员） |

> 需登录接口请求头需携带：`Authorization: Bearer <access_token>`

## 前端路由

| 路径 | 页面 | 权限 |
|------|------|------|
| / | 首页商品列表 | 需登录 |
| /login | 登录页 | 公开 |
| /register | 注册页 | 公开 |
| /password-reset | 密码重置 | 公开 |
| /profile | 个人中心 | 需登录 |
| /profile/:id | 用户主页 | 需登录 |
| /publish | 发布商品 | 需登录 |
| /product/:id | 商品详情 | 公开 |
| /messages | 消息列表 | 需登录 |
| /messages/:userId | 消息详情 | 需登录 |
| /transactions | 交易记录 | 需登录 |
| /announcements | 公告列表 | 需登录 |
| /admin | 管理后台 | 管理员 |

## 常见问题

### Q1: 启动后端报错 `No module named 'MySQLdb'`

使用 PyMySQL 兼容库，在 `ershou/ershou/__init__.py` 中添加：

```python
import pymysql
pymysql.install_as_MySQLdb()
```

或改用 SQLite：将 settings.py 中的 DATABASES 改为 SQLite 配置。

### Q2: 前端请求后端接口报跨域错误

确认 `ershou/ershou/settings.py` 中已配置：

```python
INSTALLED_APPS = [..., 'corsheaders']
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', ...]
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True
```

### Q3: 邮箱验证码发送失败

确认 QQ 邮箱已开启 SMTP 服务，并使用"授权码"而非登录密码作为 `EMAIL_HOST_PASSWORD`。

### Q4: 数据库迁移失败

先清理旧的迁移记录：

```bash
python manage.py migrate --fake accounts zero
python manage.py migrate --fake app zero
python manage.py makemigrations accounts app
python manage.py migrate
```

### Q5: 管理员登录后无法进入管理后台

确认用户的 `is_superuser` 字段为 `True`。在 Django shell 中设置：

```bash
python manage.py shell
>>> from django.contrib.auth.models import User
>>> u = User.objects.get(username='your-username')
>>> u.is_superuser = True
>>> u.is_staff = True
>>> u.save()
```

## 目录注意事项

- `media/` 目录：用户上传的图片文件，生产环境需配置独立静态文件服务
- `db.sqlite3`：数据库文件，如使用 MySQL 可忽略
- `.venv/`：Python 虚拟环境，已在 `.gitignore` 中排除
- `Vue/dist/`：前端构建产物，已在 `.gitignore` 中排除
- `Vue/node_modules/`：前端依赖包，已在 `.gitignore` 中排除
- `__pycache__/`：Python 缓存文件，已在 `.gitignore` 中排除
- `.idea/`：IDE 配置文件，已在 `.gitignore` 中排除

## 生产部署建议

1. 将 `DEBUG` 设为 `False`，配置 `ALLOWED_HOSTS`
2. 将 `SECRET_KEY` 替换为随机复杂字符串
3. 数据库密码、邮箱密码等敏感信息从环境变量读取
4. 使用 Nginx 作为静态文件服务和反向代理
5. 使用 Gunicorn 或 uWSGI 启动 Django 服务
6. 前端使用 `npm run build` 构建后部署静态文件

## 项目亮点

1. **前后端分离**：Django REST API + Vue 3 单页应用
2. **安全认证**：JWT + PBKDF2-SHA256 双层安全机制
3. **完整交易**：商品发布、订单创建、确认收货、退货全流程
4. **社交互动**：点赞、收藏、评论、私信、关注功能齐全
5. **管理后台**：商品审核、用户管理、数据统计一站式运营
6. **可视化**：ECharts 数据统计图表

## License

仅供学习交流使用。
