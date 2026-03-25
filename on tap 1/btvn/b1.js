let danhSach = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

function render(ds = danhSach) {
    let list = document.getElementById("list");
    list.innerHTML = ""; 

    for (let i = 0; i < ds.length; i++) {
        list.innerHTML += `
        <tr>
            <td>${ds[i].id}</td>
            <td>${ds[i].ten}</td>
            <td>${ds[i].casi}</td>
            <td>
                <button onclick="sua(${ds[i].id})">Sửa</button>
                <button onclick="xoa(${ds[i].id})">Xóa</button>
            </td>
        </tr>
        `;
    }
}

function themBaiHat() {
    let ten = document.getElementById("ten").value;
    let casi = document.getElementById("casi").value;

    if (ten == "" || casi == "") {
        alert("Không được để trống!");
        return;
    }

    if (editId != null) {
        for (let i = 0; i < danhSach.length; i++) {
            if (danhSach[i].id == editId) {
                danhSach[i].ten = ten;
                danhSach[i].casi = casi;
            }
        }
        editId = null;
        document.getElementById("btn").innerText = "Thêm";
        document.getElementById("title").innerText = "Thêm bài hát";
    } else {
        let id = 1;
        if (danhSach.length > 0) {
            id = danhSach[danhSach.length - 1].id + 1;
        }

        let baiHat = {
            id: id,
            ten: ten,
            casi: casi
        };

        danhSach.push(baiHat);
    }

    localStorage.setItem("songs", JSON.stringify(danhSach));

    document.getElementById("ten").value = "";
    document.getElementById("casi").value = "";

    render();
}

function sua(id) {
    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].id == id) {
            document.getElementById("ten").value = danhSach[i].ten;
            document.getElementById("casi").value = danhSach[i].casi;
            editId = id;
        }
    }

    document.getElementById("btn").innerText = "Cập nhật";
    document.getElementById("title").innerText = "Sửa bài hát";
}

function xoa(id) {
    let check = confirm("Bạn có chắc muốn xóa không?");
    if (!check) return;

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].id == id) {
            danhSach.splice(i, 1);
            break;
        }
    }

    localStorage.setItem("songs", JSON.stringify(danhSach));
    render();
}

function timKiem() {
    let key = document.getElementById("search").value.toLowerCase();
    let ketQua = [];

    for (let i = 0; i < danhSach.length; i++) {
        if (danhSach[i].ten.toLowerCase().includes(key)) {
            ketQua.push(danhSach[i]);
        }
    }

    render(ketQua);
}

render();