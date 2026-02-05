var makanan1 = 'Nasi Goreng';
var makanan2 = 'Mie Ayam';
var makanan3 = 'Bakso';

var minuman1 = 'Es teh';
var minuman2 = 'Es jeruk';
var minuman3 = 'Kopi'

var hargaNasgor = 20000;
var hargaMieayam = 15000;
var hargaBakso = 18000;



var pilihMenu = prompt('Selamat Datang! Pilih Kategori: \n1.Makanan \n2.Minuman');

if( pilihMenu == '1') {
    var pilihMakanan = prompt('Pilih makanan: \n1.Nasi Goreng  - Rp20.000 \n2.Mie Ayam - Rp15.000 \n3.Bakso - Rp15.000');
    if(pilihMakanan == '1') {
        var totalNasgor = parseInt(prompt('Masukan jumlah pesanan untuk nasi goreng'));
        var totalHarga = totalNasgor * hargaNasgor;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + makanan1 + '<br><br>Harga Satuan: Rp20.000 <br><b>Jumlah (Kuantitas): ' + totalNasgor + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );
    }else if(pilihMakanan == '2') {
        var totalMieayam = parseInt(prompt('Masukan jumlah pesanan untuk mie ayam'));
        var totalHarga = totalMieayam * hargaMieayam;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + makanan2 + '<br><br>Harga Satuan: Rp15.000 <br><b>Jumlah (Kuantitas): ' + totalMieayam + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );
    }else if(pilihMakanan == '3') {
        var totalBakso = parseInt(prompt('Masukan jumlah pesanan untuk bakso'));
        var totalHarga = totalBakso * hargaBakso;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + makanan3 + '<br><br>Harga Satuan: Rp18.000 <br><b>Jumlah (Kuantitas): ' + totalBakso + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );


    }
} else if( pilihMenu == '2') {
    var pilihMinuman = prompt('Pilih minuman: \n1.Es teh  - Rp5.000 \n2.Es jeruk - Rp7.000 \n3.Kopi - Rp10.000');
    if(pilihMinuman == '1') {
        var totalEsteh = parseInt(prompt('Masukan jumlah pesanan untuk es teh'));
        var totalHarga = totalEsteh * 5000;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + minuman1 + '<br><br>Harga Satuan: Rp5.000 <br><b>Jumlah (Kuantitas): ' + totalEsteh + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );
    }else if(pilihMinuman == '2') {
        var totalEsjeruk = parseInt(prompt('Masukan jumlah pesanan untuk Es jeruk'));
        var totalHarga = totalEsjeruk * 7000;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + minuman2 + '<br><br>Harga Satuan: Rp7.000 <br><b>Jumlah (Kuantitas): ' + totalEsjeruk + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );
    }else if(pilihMinuman == '3') {
        var totalKopi = parseInt(prompt('Masukan jumlah pesanan untuk Kopi'));
        var totalHarga = totalKopi * 10000;
   
        document.writeln("<h1>Struk Pembayaran</h1><hr><br>Produk Yang Dipilih: " + minuman3 + '<br><br>Harga Satuan: Rp18.000 <br><b>Jumlah (Kuantitas): ' + totalKopi + '<br><br>Total Pembayaran: ' + totalHarga + '<hr><br><br>Terimakasih Sudah Berbelanja!' );

    }
}