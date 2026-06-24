let dashboard = document.getElementById("dashboard");
let incomes  = document.getElementById("incomes");
let spendings = document.getElementById("spendings");
let settings = document.getElementById("settings");


dashboard.addEventListener('click', function (){
         dashboard.style.background='white';
         dashboard.style.color='#865cff';
         incomes.style.background='#865cff';
         incomes.style.color='white';
         spendings.style.background='#865cff';
         spendings.style.color='white';
         settings.style.background='#865cff';
         settings.style.color='white';
     })
 incomes.addEventListener('click',function(){
        dashboard.style.background='#865cff';
        dashboard.style.color='white';
        incomes.style.background='white';
        incomes.style.color='#865cff';
        spendings.style.background='#865cff';
        spendings.style.color='white';
        settings.style.background='#865cff';
        settings.style.color='white';
        
     })
spendings.addEventListener('click',function(){
        dashboard.style.background='#865cff';
        dashboard.style.color='white';
        incomes.style.background='#865cff';
        incomes.style.color='white';
        spendings.style.background='white';
        spendings.style.color='#865cff';
        settings.style.background='#865cff';
        settings.style.color='white';
    })
settings.addEventListener('click',function(){
         dashboard.style.background='#865cff';
         dashboard.style.color='white';
         incomes.style.background='#865cff';
         incomes.style.color='white';
         spendings.style.background='#865cff';
         spendings.style.color='white';
         settings.style.background='white';
         settings.style.color='#865cff';

    })


let transaksi= [];

const ctx = document.getElementById("grafik");
const chart = new Chart(ctx,{
type:'bar',

data:{
labels:['Pemasukan','Pengeluaran'],
datasets:[{
label:'Cashflow',
data:[0,0]
}]


},

options:{
responsive:true
}

});


function formatRupiah(angka){
return "Rp"+angka.toLocaleString('id-ID');
}

function updateData(){

    let pemasukan = 0;
    let pengeluaran = 0;

    transaksi.forEach(item=>{

        if(item.jenis=="Pemasukan"){
            pemasukan += item.jumlah;
        }else{
            pengeluaran += item.jumlah;
        }

    });

    document.getElementById("income").innerHTML = formatRupiah(pemasukan);
    document.getElementById("expense").innerHTML = formatRupiah(pengeluaran);
    document.getElementById("balance").innerHTML = formatRupiah(pemasukan-pengeluaran);
    chart.data.datasets[0].data = [pemasukan,pengeluaran];
    chart.update();

}

function tambahTransaksi(){

    let nama = document.getElementById("nama").value;
    let jumlah = parseInt(document.getElementById("jumlah").value);
    let jenis = document.getElementById("jenis").value;

    if(nama=="" || isNaN(jumlah) || jumlah<=0){

        alert("Lengkapi data terlebih dahulu");
        return;

    }

    transaksi.push({
        nama:nama,
        jumlah:jumlah,
        jenis:jenis
    });

    let status = "Berhasil";

    document.getElementById("listData").innerHTML += `
        <tr>
            <td>${nama}</td>
            <td>${jenis}</td>
            <td>${formatRupiah(jumlah)}</td>
            <td class="success">${status}</td>
        </tr>
    `;

    updateData();

    document.getElementById("nama").value="";
    document.getElementById("jumlah").value="";
}




 let status="Berhasil";
 
 if(jenis=="Pemasukan"){
 pemasukan+=jumlah;
}else{
 if((pemasukan-pengeluaran)>=jumlah){
 pengeluaran+=jumlah;
 }else{
  status="Gagal";
 }
}


let warna=status=="Berhasil"?"success":"failed";
document.getElementById("listData").innerHTML+=`

<tr>

<td>${nama}</td>

<td>${jenis}</td>

<td>${formatRupiah(jumlah)}</td>

<td class="${warna}">${status}</td>

</tr>

`;

updateData();

document.getElementById("nama").value="";
document.getElementById("jumlah").value="";



updateData();
const mysql=require(mysq12);
const db = mysql.createConnectioon(
    {
        "host" : "localhost",
        "user" : "root",
        "password" : "",
        "database": "cashflow",
    }
);
db.connect(
    (err)=>{
        if(err){
            console.log("koneksi database gagal")
            
        }
        else{
            console.log("koneksi database berhasil")
        }
    }
);
Module.export = db;