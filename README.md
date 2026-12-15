# QuizLive

QuizLive là nền tảng quiz realtime: Host tạo bộ câu hỏi trắc nghiệm có giới hạn thời gian, mở phòng bằng mã PIN, người chơi vào phòng (có tài khoản hoặc khách) và trả lời cùng lúc, bảng xếp hạng cập nhật ngay sau mỗi câu.

## Tính năng (Sprint 1)

- Tài khoản: đăng ký, đăng nhập, xác thực email, quên mật khẩu
- Vai trò: Admin, Host, Player, Guest (vào phòng bằng PIN)
- Quản lý quiz: tạo, sửa, xoá câu hỏi trắc nghiệm có thời gian
- Phòng chơi realtime qua WebSocket, vào bằng mã PIN
- Bảng xếp hạng và kết quả cuối

## Tech stack

| Phần | Công nghệ |
| --- | --- |
| Client | React, Vite, TypeScript, React Router, TanStack Query |
| Server | Node.js, Express, TypeScript, Socket.IO |
| Dữ liệu | PostgreSQL + Prisma, Redis |
| Hạ tầng | Docker, GitHub Actions |

## Cấu trúc thư mục

```
quizlive/
├── client/   # React + Vite + TS
├── server/   # Express + TS + Socket.IO
└── docker-compose.yml
```

(Khung thư mục được dựng trong issue T0.)

## Quy trình làm việc

- Không push thẳng lên `main`. Mỗi task một nhánh, ví dụ `chore/setup-monorepo`, `feat/auth-register`.
- Commit theo [Conventional Commits](https://www.conventionalcommits.org/): `feat: ...`, `fix: ...`, `chore: ...`, `test: ...`.
- Mở Pull Request vào `main`, ghi `Closes #<số issue>` trong mô tả. Team Lead review rồi merge.
- Task theo dõi trên GitHub Issues và bảng Trello của team.
