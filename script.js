function login(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Klinik" && password === "Mila1") {
        window.location.href = "dashboard.html";
    } else {
        alert("Username atau password salah!");
    }

}

function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function savePatient() {
    alert("Data pasien berhasil disimpan!");
    closeModal();
}