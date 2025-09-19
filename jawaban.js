// level 1

// 1
async function helloAsync() {
  return "Halo dari Async";
}

helloAsync().then(console.log); 

(async () => {
  const hasil = await helloAsync();
  console.log(hasil);
})();

// 2
function ambilData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data berhasil diambil");
    }, 2000);
  });
}

(async () => {
  const hasil = await ambilData();
  console.log(hasil);
})();

// 3
async function getNumber() {
    return 42;
}

(async () => {
    const angka = await getNumber();
    console.log("angka:", angka);
})();

// 4
function tambahLima(x) {
    return new Promise((resolve) => {
        resolve(x + 5);
});
}

async function main() {
    const hasil = await tambahLima(10);
    console.log("hasil akhir:", hasil);
}

main();

// 5
async function throwError() {
    throw new Error("terjadi kesalahan");
}

(async () => {
    try {
        await throwError();
    } catch (err) {
        console.error("error tertangkap:", err.message);
    }
})();

// level 2

// 6
async function fetchSurat1() {
  const res = await fetch("https://equran.id/api/v2/surat/1");
  const data = await res.json();
  console.log("Nama Surat:", data.data.namaLatin);
}

fetchSurat1();

// 7
async function fetchSurat1() {
  try {
    const res = await fetch("https://equran.id/api/v2/surat/1");
    if (!res.ok) throw new Error("Gagal mengambil data");
    const data = await res.json();
    console.log("Nama Surat:", data.data.namaLatin);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

fetchSurat1();

// 8
async function fetchSurat1() {
  try {
    const res = await fetch("https://equran.id/api/v2/surat/1");
    if (!res.ok) throw new Error("Gagal mengambil data");
    const data = await res.json();
    console.log("Nama Surat:", data.data.namaLatin);
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    console.log("Proses selesai");
  }
}

fetchSurat1();

// 9
async function fetchTafsir112() {
  try {
    const res = await fetch("https://equran.id/api/v2/tafsir/112");
    const data = await res.json();
    data.data.tafsir.forEach((ayat, i) => {
      console.log(`Ayat ${i + 1}:`, ayat);
    });
  } catch (err) {
    console.error("Error:", err.message);
  }
}

fetchTafsir112();

// 10
async function fetchError() {
  try {
    const res = await fetch("https://equran.id/api/v2/surattidakada");
    if (!res.ok) throw new Error("URL salah atau data tidak ditemukan");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error tertangkap:", err.message);
  }
}

fetchError();

// level 3

// 11
async function getSuratAll() {
    try {
        const [surat1, surat112] = await Promise.all([
            fetch("https://equran.id/api/v2/surat/1"),
            fetch("https://equran.id/api/v2/surat/112")
        ])
        if (!surat1.ok || !surat112.ok) {
            throw new Error("Gagal mengambil data dari API")
        }
        const [data1, data112] = await Promise.all([
            surat1.json(),
            surat112.json()
        ]);
        console.log("nama surat 1:", data1.data.namaLatin);
        console.log("nama surat 112:", data112.data.namaLatin);
    }catch(error) {
        console.log("error", error.message);
    }finally {
        console.log("proses selesai");
    }
}
getSuratAll();

// 12
async function racePromise() {
    try {
        const cepat = new Promise((resolve) => 
            setTimeout(() => resolve("seselai dalam 1 detik"), 1000)
        );
        const lama = new Promise((resolve) => 
            setTimeout(() => resolve("selesai dalam 3 detik"), 3000)
        );
        const hasil = await Promise.race([cepat, lama]);
        console.log("yang tercepat:", hasil);
        
    }catch(error) {
        console.log("error", error.message);
    }finally {
        console.log("proses selesai");
    }
}
racePromise();

// 13
async function allSettledDemo() {
  try {
    const promises = [
      Promise.resolve("Data 1"),
      Promise.resolve("Data 2"),
      Promise.reject("Error 3")
    ];

    const results = await Promise.allSettled(promises);

    results.forEach((result, index) => {
      console.log(`Promise ${index + 1}:`);
      console.log("  Status:", result.status);
      if (result.status === "fulfilled") {
        console.log("  Value :", result.value);
      } else {
        console.log("  Reason:", result.reason);
      }
    });
  } finally {
    console.log("Proses selesai");
  }
}

allSettledDemo();

// 14
async function fetchMultiple() {
  try {
    const urls = [
      "https://equran.id/api/v2/surat",          
      "https://equran.id/api/v2/asmaulhusna",     
      "https://equran.id/api/v2/arbain"           
    ];

    const responses = await Promise.all(urls.map(url => fetch(url)));

    responses.forEach((response, index) => {
      if (!response.ok) {
        throw new Error(`Fetch gagal untuk endpoint ke-${index + 1}`);
      }
    });

    const datas = await Promise.all(responses.map(resp => resp.json()));

    datas.forEach((j, i) => {
      const endpoint = urls[i];
      const arr = j.data;  
      if (Array.isArray(arr)) {
        console.log(`Dari ${endpoint}: jumlah data = ${arr.length}`);
      } else {
        console.log(`Dari ${endpoint}: struktur data tidak seperti array`);
      }
    });

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    console.log("Proses selesai");
  }
}

fetchMultiple();

// 15
async function fetchSurat(id) {
  try {
    if (!Number.isInteger(Number(id))) {
      throw new Error("ID surat harus angka");
    }

    const response = await fetch(`https://equran.id/api/v2/surat/${id}`);

    if (!response.ok) {
      throw new Error("Gagal mengambil data surat");
    }

    const result = await response.json();
    console.log("Nama Surat:", result.data.namaLatin);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    console.log("Proses selesai");
  }
}

fetchSurat(1);

fetchSurat("abc");