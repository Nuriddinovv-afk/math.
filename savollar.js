// NB Test Markazi - 100% Takrorlanmaydigan testlar bazasi
const testlarBazasi = {};

const mavzularRoyxati = [
    "Sonlar va amallar", "Kasrlar", "Foiz", "Daraja va ildizlar", "Algebraik ifodalar",
    "Qisqa ko‘paytirish formulalari", "Tenglamalar", "Tengsizliklar", "Tenglamalar sistemasi",
    "Funksiyalar", "Progressiyalar (arifmetik va geometrik)", "Logarifmlar",
    "Ko‘rsatkichli tenglamalar", "Uchburchaklar", "To‘g‘ri to‘rtburchak, kvadrat kub"
];

mavzularRoyxati.forEach(mavzu => {
    testlarBazasi[mavzu] = [];
    
    for (let i = 1; i <= 50; i++) {
        let q = "", a = "", b = "", c = "";
        let k = i + 2;
        
        switch(mavzu) {
            case "Sonlar va amallar":
                if (i % 3 === 1) {
                    let son = 2020 + (i % 4);
                    q = son + "^" + (100 + i*4) + " sonining oxirgi raqamini toping.";
                    a = (i % 2 === 0) ? "6" : "1"; b = "4"; c = "9";
                } else if (i % 3 === 2) {
                    q = "Natural n sonini " + k + " ga bo'lganda qoldiq " + (k-1) + " chiqadi. Ushbu shartni qanoatlantiruvchi eng kichik uch xonali n sonini aniqlang.";
                    a = "" + (k * 10 + (k-1)); b = "" + (k * 10); c = "" + (k * 12);
                } else {
                    q = "1 dan " + (35 + i) + " gacha bo'lgan natural sonlar ko'paytmasining (faktorial) oxirida nechta nol qatnashadi?";
                    a = "" + (Math.floor((35+i)/5) + Math.floor((35+i)/25)); b = "" + Math.floor((35+i)/5); c = "12";
                }
                break;
                
            case "Kasrlar":
                if (i % 2 === 1) {
                    q = "Hisoblang: 1/(1*3) + 1/(3*5) + ... + 1/((2*" + k + "-1)*(2*" + k + "+1)) yig'indi qiymati nechaga teng?";
                    a = k + "/(2*" + k + "+1)"; b = "1/(2*" + k + "+1)"; c = (k-1) + "/" + (2*k);
                } else {
                    q = "Soddalashtiring: 0." + (i%6) + "(" + ((i+2)%6) + ") cheksiz davriy o'nli kasrni qisqarmaydigan oddiy kasr ko'rinishiga keltiring.";
                    let surat = Math.floor(((i%6)*10+((i+2)%6)) - (i%6));
                    a = surat + "/90"; b = surat + "/99"; c = "2/9";
                }
                break;

            case "Foiz":
                if (i % 2 === 1) {
                    q = (120 + i*10) + " gramm " + (10 + (i%4)) + "% li tuzli eritma ustiga " + (40 + i) + " gramm toza suv qo'shilsa, yangi eritma konsentratsiyasi necha foiz bo'ladi?";
                    let tuz = (120 + i*10) * (10 + (i%4)) / 100;
                    a = Math.round((tuz / (160 + i*11)) * 100) + "%"; b = (10 + (i%4)) + "%"; c = "8%";
                } else {
                    q = "Do'kondagi mahsulot narxi oldin " + (10 + i) + "% ga, keyin esa yangi narxi yana 15% ga arzonlashdi. Umumiy narx necha foizga kamayganini aniqlang.";
                    let qoldi = 100 - (10 + i);
                    let yakun = qoldi - (qoldi * 15 / 100);
                    a = Math.round(100 - yakun) + "%"; b = (25 + i) + "%"; c = (10 + i) + "%";
                }
                break;

            case "Daraja va ildizlar":
                q = "Soddalashtiring va ratsional ko'rinishga keltiring: Ildiz(" + (i*i + 16) + " + " + (4 * i) + " * Ildiz(4)) - 2 * Ildiz(4) ifodaning modul qiymati?";
                a = "" + i; b = i + " + Ildiz(4)"; c = "4";
                break;

            case "Algebraik ifodalar":
                q = "P(x) = x^3 - " + i + "x^2 + 5x - 4 ko'phadni chiziqli (x - 2) ko'phadga bo'lgandagi qoldiqni Bezu teoremasidan foydalanib toping.";
                a = "" + (8 - i*4 + 10 - 4); b = "0"; c = "" + i;
                break;

            case "Qisqa ko‘paytirish formulalari":
                q = "Agar a + 1/a = " + (i+3) + " bo'lsa, a^3 + 1/a^3 ifodaning aniq sonli qiymati nechaga teng bo'ladi?";
                a = "" + (Math.pow(i+3, 3) - 3 * (i+3)); b = "" + Math.pow(i+3, 3); c = "1";
                break;

            case "Tenglamalar":
                q = "Tenglamani yeching: |x^2 - " + (i*3 + 12) + "| = " + (i + 3) + ". Tenglamaning barcha musbat haqiqiy ildizlari ko'paytmasini aniqlang.";
                a = "" + Math.sqrt(i*4 + 15); b = "4"; c = "0";
                break;

            case "Tengsizliklar":
                q = "Tengsizlikni intervallar usulida yeching: ((x - " + i + ")^2 * (x + 6)) / (x - 2) <= 0. Shartni qanoatlantiruvchi butun yechimlari soni nechta?";
                a = "" + (6 + 2); b = "5"; c = "Cheksiz ko'p";
                break;

            case "Tenglamalar sistemasi":
                q = "Sistemani yeching: { x + y = " + (i+6) + ", x*y = " + (i+1) + " }. x^2 + y^2 ifodaning qiymatini toping.";
                a = "" + (Math.pow(i+6, 2) - 2*(i+1)); b = "36"; c = "" + (i*i);
                break;

            case "Funksiyalar":
                q = "y = " + (i+1) + "x^2 - 6x + 9 parabolaning eng quyi yoki eng yuqori cho'qqisi (ekstremum) abssissasini (x0) aniqlang.";
                a = "" + (6 / (2*(i+1))).toFixed(2); b = "3"; c = "0";
                break;

            case "Progressiyalar (arifmetik va geometrik)":
                let n_had = i + 3;
                q = "Arifmetik progressiyada a_1 = " + i + " va ayirma d = 2 bo'lsa, dastlabki " + n_had + " ta hadining yig'indisini hisoblang.";
                a = "" + ((n_had * (2 * i + (n_had - 1) * 2)) / 2); b = "150"; c = "0";
                break;

            case "Logarifmlar":
                q = "Hisoblang va soddalashtiring: log_3(" + (i+4) + ") + log_3(81 / (" + (i+4) + ")) ifodaning sonli qiymati nimaga teng?";
                a = "4"; b = "3"; c = "" + i;
                break;

            case "Ko‘rsatkichli tenglamalar":
                q = "Tenglamaning haqiqiy ildizlarini toping: 2^(x^2 - " + (i+5) + "x) = 1 / 2^" + (i+4) + ".";
                a = "x1 = 1, x2 = " + (i+4); b = "0"; c = "2";
                break;

            case "Uchburchaklar":
                q = "To'g'ri burchakli uchburchakning katetlari " + (i+4) + " sm va " + (i+5) + " sm bo'lsa, uning yuzini (S) kvadrat santimetrda toping.";
                a = "" + (((i+4)*(i+5))/2) + " sm²"; b = "30 sm²"; c = "15 sm²";
                break;

            case "To‘g‘ri to‘rtburchak, kvadrat kub":
                q = "Kubning qirrasi " + (i+2) + " sm. Ushbu kubning to'liq sirtining yuzasi (S) necha kvadrat santimetrga teng bo'ladi?";
                a = "" + (6 * Math.pow(i+2, 2)); b = "" + Math.pow(i+2, 3); c = "48";
                break;
        }

        testlarBazasi[mavzu].push({ q: q, a: a, b: b, c: c, r: "a" });
    }
});

// Variantlarni global ravishda chalkashtirish funksiyasi
Object.keys(testlarBazasi).forEach(mavzu => {
    testlarBazasi[mavzu].forEach(test => {
        let variantlar = [
            { matn: test.a, kalit: "a" },
            { matn: test.b, kalit: "b" },
            { matn: test.c, kalit: "c" }
        ];
        for (let j = variantlar.length - 1; j > 0; j--) {
            let m = Math.floor(Math.random() * (j + 1));
            [variantlar[j], variantlar[m]] = [variantlar[m], variantlar[j]];
        }
        test.a = variantlar[0].matn;
        test.b = variantlar[1].matn;
        test.c = variantlar[2].matn;
        if (variantlar[0].kalit === "a") test.r = "a";
        else if (variantlar[1].kalit === "a") test.r = "b";
        else test.r = "c";
    });
});