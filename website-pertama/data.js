const nama = "FRICKO TEGUH WIGUNA";
let usia = 10;

let biodata = document.getElementById('biodata');
console.log(biodata);

function GenerateBiodata() {
    let generasi;
    if (usia >= 2 && usia <10){
        // KONDISI PERTAMA TERPENUHI
        console.log('anda anak-anak');
        generasi = "generasi anak anak";
    } 
    else if (usia >= 10 && usia <18){
        console.log('anda remaja');
        generasi = "generasi remaja";
    }
    else if (usia >= 18 && usia <30){
        console.log('anda dewasa');
        generasi = "generasi dewasa";
    }
    else if (usia >= 30){
        console.log('anda tua')
        generasi = "generasi tua";
    }
        // KONDISI PERTAMA TERPENUHI END
    else{
        // KONDISI PERTAMA TIDAK TERPENUHI
        console.log('anda bayi');
        generasi = "generasi bayi"
    }

    return biodata.innerHTML=generasi;
        // KONDISI PERTAMA TIDAK TERPENUHI END
}

console.log(nama);
console.log(usia);

GenerateBiodata();