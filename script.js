const scriptURL = "https://script.google.com/macros/s/AKfycbxoFC7D_H898YGIuPgyWJ-6nS4igORRlSgV_vnvUArfX4UgTC5oM3b0WwkPw2vstm36/exec";

async function kirimData(tipe, nama, jumlah, keterangan, buttonId){

  const tombol = document.getElementById(buttonId);

  const data = {
    tipe: tipe,
    nama: nama,
    jumlah: jumlah,
    keterangan: keterangan
  };

  try {

    tombol.disabled = true;
    tombol.innerText = "Menyimpan...";
    tombol.style.background = "#c62828";

    await fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify(data)
    });

    alert("Data berhasil disimpan!");

    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("keterangan").value = "";

  } catch(error){

    alert("Terjadi error!");
    console.log(error);

  } finally {

    tombol.disabled = false;
    tombol.innerText = "Simpan";
    tombol.style.background = "#2f2f2f";

  }
}

function simpanInput(){

  const nama = document.getElementById("nama").value;
  const jumlah = document.getElementById("jumlah").value;
  const keterangan = document.getElementById("keterangan").value;

  kirimData(
    "Masuk",
    nama,
    jumlah,
    keterangan,
    "btnInput"
  );

}

function simpanOutput(){

  const nama = document.getElementById("nama").value;
  const jumlah = document.getElementById("jumlah").value;
  const keterangan = document.getElementById("keterangan").value;

  kirimData(
    "Keluar",
    nama,
    jumlah,
    keterangan,
    "btnOutput"
  );

}

async function loadSaldo(){

  try {

    const response = await fetch(scriptURL);

    const data = await response.json();

    if(document.getElementById("saldo")){

      document.getElementById("saldo").innerText =
        "Rp " + Number(data.saldo).toLocaleString("id-ID");

    }

  } catch(error){

    console.log("Error saldo:", error);

  }

}

loadSaldo();