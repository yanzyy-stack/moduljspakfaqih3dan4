let barisDiedit=null;
function simpan(){
    const nama=document.getElementById('nama').value.trim();
    const jurusan=document.getElementById('jurusan').value;
    const alamat=document.getElementById('alamat').value.trim();
    if(!nama||!alamat){
        alert('Nama dan alamat wajib diisi.');
        return;
    }
    let row=barisDiedit;
    if(!row){
        row=document.getElementById('tabel-siswa').insertRow();
        row.insertCell();
        row.insertCell();
        row.insertCell();
        row.insertCell();
    }
    row.cells[0].textContent=nama;
    row.cells[1].textContent=jurusan;
    row.cells[2].textContent=alamat;
    row.cells[3].innerHTML='<button onclick="editBaris(this)">Edit</button> <button class="danger" onclick="hapusBaris(this)">Hapus</button>';
    batalEdit();
}
function editBaris(button){
    barisDiedit=button.closest('tr');
    document.getElementById('nama').value=barisDiedit.cells[0].textContent;
    document.getElementById('jurusan').value=barisDiedit.cells[1].textContent;
    document.getElementById('alamat').value=barisDiedit.cells[2].textContent;
    document.getElementById('saveButton').textContent='Simpan Perubahan';
    document.getElementById('nama').focus();
}
function hapusBaris(button){
    if(confirm('Yakin ingin menghapus data ini?'))button.closest('tr').remove();
    if(barisDiedit===button.closest('tr'))batalEdit();
}
function batalEdit(){
    barisDiedit=null;
    document.getElementById('nama').value='';
    document.getElementById('alamat').value='';
    document.getElementById('saveButton').textContent='Tambah Data';
}
