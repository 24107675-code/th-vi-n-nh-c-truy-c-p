/* Hàm cập nhật hình ảnh khi hover chuột hoặc focus bằng phím Tab */
function upDate(previewPic) {
    // Thay đổi text của thẻ div có id 'image' thành alt của ảnh
    document.getElementById('image').innerHTML = previewPic.alt;
    
    // Thay đổi background image của thẻ div có id 'image' thành nguồn src của ảnh
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Hàm khôi phục hình ảnh ban đầu khi bỏ hover chuột hoặc blur */
function unDo() {
    // Đặt lại hình nền thành trống
    document.getElementById('image').style.backgroundImage = "url('')";
    
    // Khôi phục lại dòng chữ ban đầu
    document.getElementById('image').innerHTML = "Di chuột hoặc dùng phím Tab di chuyển đến một hình ảnh để hiển thị ở đây.";
}

/* Bước 8 & 9: Hàm tự động thêm tabindex cho các ảnh */
function initializeGallery() {
    // a. Thêm thông báo console.log để đảm bảo sự kiện kích hoạt
    console.log("Sự kiện onload đã được kích hoạt. Đang thiết lập tabindex cho hình ảnh...");
    
    // Lấy tất cả các thẻ có class là 'preview'
    let images = document.querySelectorAll('.preview');
    
    // b. Viết một vòng lặp for để lặp qua từng hình ảnh
    for (let i = 0; i < images.length; i++) {
        // c. Thêm thuộc tính tabindex để người dùng có thể sử dụng phím Tab
        images[i].setAttribute('tabindex', '0');
    }
}

// Bắt sự kiện onload của cửa sổ để gọi hàm initializeGallery
window.onload = initializeGallery;