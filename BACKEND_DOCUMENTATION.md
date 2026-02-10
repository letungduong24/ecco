# Tài liệu Chi tiết Backend (CDMS)

Tài liệu này mô tả chi tiết kiến trúc, cơ sở dữ liệu và các module chức năng của hệ thống quản lý phát triển cộng đồng (Community Development Management System - CDMS) backend.

## 1. Tổng quan Công nghệ

Dự án được xây dựng dựa trên các công nghệ hiện đại nhằm đảm bảo hiệu năng, khả năng mở rộng và dễ bảo trì:

- **Framework**: [NestJS](https://nestjs.com/) (Node.js framework)
- **Ngôn ngữ**: TypeScript
- **Cơ sở dữ liệu**: PostgreSQL
- **ORM**: [Prisma](https://www.prisma.io/) (Data modeling & migration)
- **Kiến trúc**: Modular Monolith (Mỗi module quản lý một nghiệp vụ riêng)
- **Authentication**: JWT (JSON Web Tokens) & Passport

## 2. Cấu trúc Thư mục

Cấu trúc mã nguồn trong thư mục `src`:

```
src/
├── app.module.ts          # Module gốc, kết nối tất cả các module con
├── main.ts                # Điểm khởi chạy ứng dụng (Bootstrap)
├── prisma/                # Module kết nối và xử lý database
├── auth/                  # Module xác thực (Login, JWT)
├── users/                 # Quản lý người dùng hệ thống
├── beneficiary/           # Quản lý Đơn vị hành chính & Hộ gia đình
├── project/               # Quản lý Dự án, Nhà tài trợ, Mốc thời gian
├── disbursement/          # Quản lý Yêu cầu hỗ trợ & Giải ngân
├── eco-survey/            # Quản lý Thuộc tính/Khảo sát hộ gia đình
└── attachment/            # Quản lý Tệp đính kèm
```

## 3. Thiết kế Cơ sở dữ liệu (Database Schema)

Hệ thống sử dụng PostgreSQL với các bảng chính được định nghĩa trong `prisma/schema.prisma`:

### 3.1. Quản lý Người dùng (`users`)
- **Vai trò (Role)**: `ADMIN`, `PROJECT_OFFICER` (Cán bộ dự án), `MANAGER` (Quản lý).
- **Chức năng**: Lưu trữ thông tin đăng nhập và phân quyền.
- **Quan hệ**:
  - `requestedSupports`: Các yêu cầu hỗ trợ do người dùng tạo.
  - `approvedSupports`: Các yêu cầu hỗ trợ do người dùng duyệt.

### 3.2. Đơn vị Hành chính & Hộ gia đình (`administrative_units`, `households`)
- **Unit (Đơn vị hành chính)**: Quản lý theo cấu trúc cây (Parent-Child) cho Tỉnh/Huyện/Xã.
- **Household (Hộ gia đình)**:
  - Thông tin cơ bản: Chủ hộ, Vị trí (liên kết với Unit), Tình trạng nghèo.
  - **Mô hình EAV (Entity-Attribute-Value)**: Sử dụng bảng `household_attributes` để lưu trữ các thuộc tính động của hộ gia đình theo thời gian khảo sát (`surveyDate`).

### 3.3. Dự án & Nhà tài trợ (`donors`, `projects`, `project_milestones`)
- **Donor (Nhà tài trợ)**: Thông tin tổ chức tài trợ và người liên hệ (`donor_contacts`).
- **Project (Dự án)**:
  - Ngân sách tổng, ngày bắt đầu/kết thúc.
  - Liên kết với Nhà tài trợ.
- **Milestone (Mốc dự án)**: Các cột mốc quan trọng của dự án cần hoàn thành.

### 3.4. Giải ngân & Hỗ trợ (`support_requests`)
Đây là bảng trung tâm xử lý nghiệp vụ chính:
- Liên kết **Dự án** (`projectId`) với **Hộ gia đình** (`householdId`).
- Trạng thái (`RequestStatus`): `PENDING` -> `APPROVED` -> `REJECTED` -> `DISBURSED`.
- Quy trình:
  1. `PROJECT_OFFICER` tạo yêu cầu.
  2. Hệ thống lưu người tạo (`requesterId`).
  3. `MANAGER` hoặc `ADMIN` duyệt yêu cầu (`approverId`).
- **Đính kèm (`request_attachments`)**: Lưu trữ hồ sơ, hình ảnh minh chứng cho yêu cầu.

## 4. Chi tiết Các Module

### 4.1. Auth Module (`src/auth`)
- Sử dụng `Passport` và `JwtStrategy`.
- API đăng nhập trả về `accessToken`.
- Bảo vệ các routes bằng `JwtAuthGuard`.

### 4.2. Beneficiary Module (`src/beneficiary`)
- **Service**:
  - `createAdminUnit`: Tạo đơn vị hành chính.
  - `getAdminUnits`: Lấy danh sách đơn vị (kèm cấp con).
  - `createHousehold`: Tạo mới hộ gia đình.
  - `getHouseholds`: Lấy danh sách hộ gia đình (có thể lọc theo mã vị trí).

### 4.3. Project Module (`src/project`)
- **Service**:
  - Quản lý CRUD cho `Donor`, `Project`, và `ProjectMilestone`.
  - Giúp theo dõi nguồn tiền và tiến độ dự án.

### 4.4. Disbursement Module (`src/disbursement`)
- **Service**:
  - `createRequest`: Tạo yêu cầu hỗ trợ mới.
  - `approveRequest`: Duyệt yêu cầu (cập nhật trạng thái và người duyệt).
  - `getRequests`: Lấy danh sách yêu cầu kèm đầy đủ thông tin liên quan (Project, Household, User).

### 4.5. Eco-Survey Module (`src/eco-survey`)
- Quản lý dữ liệu khảo sát kinh tế - xã hội của hộ gia đình.
- Sử dụng mô hình EAV để linh hoạt thêm các trường dữ liệu mà không cần sửa cấu trúc bảng.
- **Service**:
  - `addAttribute`: Thêm một thuộc tính khảo sát tại thời điểm cụ thể.
  - `getAttributes`: Lấy lịch sử khảo sát của hộ gia đình.

### 4.6. Attachment Module (`src/attachment`)
- Quản lý việc lưu trữ metadata của file đính kèm cho các yêu cầu hỗ trợ (Support Request).

## 5. Hướng dẫn Cài đặt & Chạy ứng dụng

### Yêu cầu
- Node.js (v18+)
- PostgreSQL
- npm hoặc yarn

### Các bước cài đặt

1. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

2. **Cấu hình môi trường**:
   - Tạo file `.env` ở thư mục gốc.
   - Cập nhật biến `DATABASE_URL` để kết nối tới PostgreSQL:
     ```env
     DATABASE_URL="postgresql://user:password@localhost:5432/ecco_db?schema=public"
     JWT_SECRET="your_secret_key"
     ```

3. **Chạy Database Migration (Prisma)**:
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Chạy ứng dụng (Development)**:
   ```bash
   npm run start:dev
   ```
   Server sẽ chạy tại `http://localhost:3000`.

5. **API Documentation**:
   *(Nếu đã cấu hình Swagger)* Truy cập `http://localhost:3000/api` để xem tài liệu API.

## 6. Quy trình Nghiệp vụ Điển hình

### Quy trình Giải ngân (Disbursement Flow)
1. **Thiết lập**: Admin tạo `AdministrativeUnit`, `Donor`, và `Project`.
2. **Khảo sát**: Cán bộ nhập liệu `Household` và các thông tin khảo sát (`EcoSurvey`).
3. **Tạo yêu cầu**: Cán bộ dự án tạo `SupportRequest` cho một hộ gia đình thuộc dự án cụ thể. Có thể đính kèm file (`request_attachments`).
4. **Phê duyệt**: Quản lý xem danh sách yêu cầu (`PENDING`) và thực hiện duyệt (`APPROVED`).
5. **Hoàn tất**: Cập nhật trạng thái thành `DISBURSED` sau khi tiền đã được chuyển.
