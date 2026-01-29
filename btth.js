let namePerson = prompt("Nhập tên người dùng: ")
console.log("Tên người dùng:", namePerson);
let role = prompt("Nhập vai trò: ")
switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        break;
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        break;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    default:
        console.log("Vai trò không hợp lệ!");
        break;
}
let money = Number(prompt("Nhập số dư tkhoan thẻ: "))
if(money > 1000){
    console.log("Bạn còn tiền tài khoản");
}else{
    console.log("Bạn hết tiền tài khoản");
}
let statusLibrary = prompt("Trạng thái thẻ thư viện: ")
let dayBook = Number(prompt("Số ngày quá hạn trả sách: "))
if(dayBook == 0){
    console.log("Cảm ơn bạn đã trả đúng hạn");
}else if(dayBook > 0 && dayBook <= 5){   
    console.log("Bạn bị phạt: ",dayBook * 5000);    
}else if(dayBook > 5 && dayBook <=10){
    console.log("Bạn bị phạt: ",dayBook * 10000);
}else{
    console.log("Phạt 200.000đ(cố định) - Tài khoản bị khóa");
}
if(namePerson != "" && (role == "admin" || role == "student") && money > 0 ){
    console.log("Được phép mượn sách");
}else{
    console.log("Yêu cầu bị từ chối");
}

