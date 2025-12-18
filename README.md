**Cara menjalankan project:**
1. Pastikan server lokal/cloud aktif(XAMPP/Laragon/Cpanel,dll)
2. Buka terminal(Powershell/CMD)
3. Arahkan ke folder project. Misal, C:\projek\Aplikasi
4. Ketikkan: npm run dev
5. Klik enter
6. Copy link aplikasi yang diberikan. Misal, http:/localhost/3000/
7. Buka Postman
8. Lakukan fungsi CRUD yang mau dilakukan. Misal saya ambil fungsi CREATE untuk membuat kategori.
9. Klik tanda "+" atau pilih logo HTTP dibawah Create a new request
10. Ubah fungsi menjadi POST (Terletak disebelah kiri Enter URL)
11. Paste link yang sudah di copy tadi di bagian Enter URL
12. Buka menu Body
13. Ketikkan isi data kategori di bagian Body(pastikan sesuai dengan tipe datanya). Misal untuk mengisi nama dari kategori, maka ketik { "name": "Makanan" }
14. Klik Send
15. Kategori berhasil dibuat.

**Berikut Screenshot hasil uji coba memakai Postman:**
CREATE(kategori dan produk)
<img width="1919" height="1008" alt="CreateKategori" src="https://github.com/user-attachments/assets/cdf6b346-06ee-4db7-996e-719017914e5b" />
<img width="1919" height="1006" alt="CreateProduct" src="https://github.com/user-attachments/assets/abd0dbae-c754-4cff-8e18-35ddc389548b" />

READ(kategori dan produk)
<img width="1919" height="1007" alt="GetKategori" src="https://github.com/user-attachments/assets/8e7bb19e-b107-4281-b0eb-e6d1368d984f" />
<img width="1919" height="1008" alt="GetProduct" src="https://github.com/user-attachments/assets/5296b859-7f9f-43d4-94e7-adaee55ec799" />

READ BY ID(kategori dan produk)
<img width="1919" height="1007" alt="GetKategoriByID" src="https://github.com/user-attachments/assets/4e7d5873-ca2b-42e0-a63f-95fb631cada4" />
<img width="1919" height="1008" alt="GetProductByID" src="https://github.com/user-attachments/assets/fc7509de-5532-405b-9faa-779d5f00c7e5" />

UPDATE(kategori dan produk)
<img width="1919" height="1007" alt="UpdateKategori" src="https://github.com/user-attachments/assets/cf34f713-af66-40d4-a4fa-ee2ea8541b5d" />
<img width="1919" height="1008" alt="UpdateProduct" src="https://github.com/user-attachments/assets/199e1c15-0962-473b-9422-4501ef56c017" />

DELETE(kategori dan produk)
<img width="1919" height="1011" alt="DeleteKategori" src="https://github.com/user-attachments/assets/a8e7556c-ac03-4c8e-9415-da817cb8bfe9" />
<img width="1919" height="1006" alt="DeleteProduct" src="https://github.com/user-attachments/assets/e57e3b1f-36bf-4c14-9ebb-ed4955d3c962" />
