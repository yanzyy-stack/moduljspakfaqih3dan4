function showMessage(){
    const message=document.getElementById('message').value.trim();
    if(message===''){
        alert('Silakan isi pesan terlebih dahulu.');
        return;
    }
    alert(message);
}
