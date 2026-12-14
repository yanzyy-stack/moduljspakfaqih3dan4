let nilaiPertama=null;
let operator=null;
let mulaiAngkaBaru=false;
function angka(n){
    const layar=document.getElementById('screen');
    if(mulaiAngkaBaru||layar.value==='0'){
        layar.value=n;
        mulaiAngkaBaru=false;
    }
    else{
        layar.value+=n;
    }
}
function operasi(op){
    const layar=document.getElementById('screen');
    if(layar.value==='')return;
    if(nilaiPertama!==null&&!mulaiAngkaBaru)hitung();
    nilaiPertama=Number(layar.value);
    operator=op;
    mulaiAngkaBaru=true;
    document.getElementById('status').textContent='Pilih angka berikutnya.';
}
function hitung(){
    const layar=document.getElementById('screen');
    const kedua=Number(layar.value);
    if(operator==='/'&&kedua===0){
        alert('Tidak dapat membagi dengan nol.');
        resetKalkulator();
        return;
    }
    let hasil;
    if(operator==='+')hasil=nilaiPertama+kedua;
    else if(operator==='-')hasil=nilaiPertama-kedua;
    else if(operator==='*')hasil=nilaiPertama*kedua;
    else if(operator==='/')hasil=nilaiPertama/kedua;
    else return;
    layar.value=String(hasil);
    nilaiPertama=hasil;
    mulaiAngkaBaru=true;
}
function hasil(){
    if(nilaiPertama===null||operator===null)return;
    hitung();
    operator=null;
    document.getElementById('status').textContent='Perhitungan selesai.';
}
function resetKalkulator(){
    nilaiPertama=null;
    operator=null;
    mulaiAngkaBaru=false;
    document.getElementById('screen').value='';
    document.getElementById('status').textContent='Kalkulator direset.';
}
