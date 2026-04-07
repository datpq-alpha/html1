// 1. Hàm thay đổi màu nền ngẫu nhiên
function doiMauNen() {
    // Tạo một mã màu hex ngẫu nhiên
    const hex = "0123456789ABCDEF";
    let mauMoi = "#";
    for (let i = 0; i < 6; i++) {
        mauMoi += hex[Math.floor(Math.random() * 16)];
    }
    
    // Áp dụng màu vừa tạo vào body
    document.body.style.backgroundColor = mauMoi;
}

// 2. Hàm thay đổi Logo theo ý muốn
function doiLogo() {
    // Hiện thông báo yêu cầu nhập link ảnh
    const linkAnh = prompt("Dán link ảnh logo bạn muốn đổi (Ví dụ: link ảnh mèo, ảnh trường học...):");
    
    // Nếu người dùng có nhập link (không bấm Cancel)
    if (linkAnh !== null && linkAnh !== "") {
        const logo = document.getElementById("logo-website");
        logo.src = linkAnh;
    }
}
