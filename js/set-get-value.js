function hitungLuas(){
    const p=Number(document.getElementById('panjang').value);
    const l=Number(document.getElementById('lebar').value);
    if(document.getElementById('panjang').value===''||document.getElementById('lebar').value===''||p<=0||l<=0){
        alert('Masukkan panjang dan lebar lebih dari 0.');
        return;
    }
    const hasil=p*l;
    document.getElementById('hasil').value=hasil;
    document.getElementById('keterangan').textContent=`Luas = ${p} × ${l} = ${hasil}`;
}
