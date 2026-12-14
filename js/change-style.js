function ubahStyle(){
    const w=Number(document.getElementById('width').value);
    const h=Number(document.getElementById('height').value);
    if(w<20||w>600||h<20||h>400){
        alert('Lebar harus 20–600 px dan tinggi 20–400 px.');
        return;
    }
    const box=document.getElementById('square');
    box.style.width=w+'px';
    box.style.height=h+'px';
    box.style.backgroundColor=document.getElementById('color').value;
}
function ubahClass(warna){
    const pesan=document.getElementById('pesan');
    pesan.className='notice';
    pesan.classList.add('alert-'+warna);
}
