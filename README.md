# Demo 3: Bcrypt Hash & Verify (Node.js)

Dự án này minh họa cách lưu trữ mật khẩu an toàn sử dụng thuật toán **bcrypt**. Demo bao gồm việc tạo mã băm (hashing) với salt tự động và quy trình xác thực mật khẩu (verify).

## 🚀 Tính năng

1.  **Hash Password (Tạo mã băm):**
    *   Người dùng nhập mật khẩu dạng văn bản thuần (plain text).
    *   Hệ thống sử dụng `bcrypt` để sinh ngẫu nhiên một **Salt**.
    *   Kết hợp Salt và Password để tạo ra chuỗi Hash an toàn.
    *   Hiển thị kết quả Hash bao gồm thông tin về thuật toán, cost factor, salt và hash.

2.  **Verify Password (Xác thực):**
    *   Người dùng nhập mật khẩu và chuỗi Hash cần kiểm tra.
    *   Hệ thống sử dụng `bcrypt` để so sánh mật khẩu nhập vào với Hash đã lưu.
    *   Trả về kết quả "Success" (Khớp) hoặc "Failed" (Không khớp).

3.  **Giao diện hiện đại:**
    *   Giao diện web thân thiện, dễ sử dụng.
    *   Trực quan hóa quy trình bảo mật.

## 🛠️ Công nghệ sử dụng

*   **Backend:** Node.js, Express.js
*   **Security Library:** bcryptjs
*   **Frontend:** HTML5, CSS3 (Inter font, Responsive design)
*   **Tools:** Visual Studio Code

## 📦 Cài đặt và Chạy

Yêu cầu: Đã cài đặt [Node.js](https://nodejs.org/) trên máy.

1.  **Clone hoặc tải dự án về máy.**
2.  **Mở terminal tại thư mục dự án.**
3.  **Cài đặt các thư viện phụ thuộc:**
    ```bash
    npm install
    ```
4.  **Khởi chạy server:**
    ```bash
    npm start
    ```
    Hoặc:
    ```bash
    node server.js
    ```
5.  **Truy cập ứng dụng:**
    Mở trình duyệt và truy cập địa chỉ: [http://localhost:3000](http://localhost:3000)

## 📊 Biểu đồ luồng

![Flowchart](./out/flow/BcryptFlow.png)

---

