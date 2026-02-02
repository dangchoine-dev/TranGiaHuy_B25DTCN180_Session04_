let tk = "admin"
let mk = "12345"
let sai = 0
let ok = false

while (sai < 3) {
    let nhapTk = prompt("Nhap tai khoan")
    let nhapMk = prompt("Nhap mat khau")

    if (nhapTk != tk) {
        alert("Sai tai khoan")
        sai = sai + 1
    } else if (nhapMk != mk) {
        alert("Sai mat khau")
        sai = sai + 1
    } else {
        ok = true
        break
    }
}

if (ok == false) {
    alert("Tai khoan da bi khoa")
} else {

    let chon = 0

    while (chon != 5) {
        chon = Number(prompt(
            "1. Phan loai ma sach\n" +
            "2. So do kho sach\n" +
            "3. Phi bao tri\n" +
            "4. Ma sach may man\n" +
            "5. Thoat"
        ))

        if (chon == 1) {
            let tong = 0
            let chan = 0
            let le = 0
            let n = 1

            while (n != 0) {
                n = Number(prompt("Nhap ma sach (0 de dung)"))
                if (n != 0) {
                    tong = tong + 1
                    if (n % 2 == 0) chan = chan + 1
                    else le = le + 1
                }
            }

            alert("Tong: " + tong + "\nChan: " + chan + "\nLe: " + le)
        }

        else if (chon == 2) {
            let hang = Number(prompt("Nhap hang"))
            let cot = Number(prompt("Nhap cot"))
            let kq = ""

            for (let i = 1; i <= hang; i = i + 1) {
                for (let j = 1; j <= cot; j = j + 1) {
                    if (i == j) kq = kq + "[" + i + "-" + j + "] uu tien "
                    else kq = kq + "[" + i + "-" + j + "] "
                }
                kq = kq + "\n"
            }

            alert(kq)
        }

        else if (chon == 3) {
            let soSach = Number(prompt("Nhap so sach"))
            let phi = Number(prompt("Nhap phi 1 sach"))
            let nam = Number(prompt("Nhap so nam"))
            let kq = ""

            for (let i = 1; i <= nam; i = i + 1) {
                kq = kq + "Nam " + i + ": " + (soSach * phi) + " dong\n"
                phi = phi + phi * 0.1
            }

            alert(kq)
        }

        else if (chon == 4) {
            let N = Number(prompt("Nhap N"))
            let ds = ""
            let dem = 0

            for (let i = 1; i <= N; i = i + 1) {
                if (i % 3 == 0 && i % 5 != 0) {
                    ds = ds + i + " "
                    dem = dem + 1
                }
            }

            alert(ds + "\nTong: " + dem)
        }

        else if (chon == 5) {
            alert("He thong dang dang xuat")
        }

        else {
            alert("Nhap sai")
        }
    }
}
