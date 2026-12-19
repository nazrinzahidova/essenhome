// Category fields share the existing Product.specs and Product.brand storage.
const APPLIANCE_SPEC_SCHEMAS = [
{
  "category": "İran sobaları",
  "rows": 3,
  "keys": [
    "Brend",
    "Məhsulun növü",
    "Yanacaq",
    "Korpusun materialı",
    "Rəng"
  ],
  "title": "İran sobaları — xüsusiyyətlər",
  "groups": [
    {
      "title": "Əsas xüsusiyyətlər",
      "fields": [
        {
          "key": "Məhsulun növü",
          "placeholder": "məs: Kamin"
        },
        {
          "key": "Yanacaq",
          "placeholder": "məs: Qaz"
        },
        {
          "key": "Korpusun materialı",
          "placeholder": "məs: Metal"
        },
        {
          "key": "Rəng",
          "placeholder": "məs: Qara"
        }
      ]
    }
  ]
},
{
  "category": "Elektrik sobalar",
  "aliases": [
    "Mini sobalar"
  ],
  "rows": 9,
  "keys": [
    "Brend",
    "İstehsalçı ölkə",
    "İç daxili örtük",
    "Taymer",
    "Rəng",
    "Qapıdakı şüşələrin sayı",
    "Tava",
    "Həcm",
    "Güc",
    "Rejim sayı",
    "Maksimal dərəcə",
    "İdarəetmə növü",
    "Ölçülər (H × E × D)",
    "Xüsusiyyətlər",
    "Displey",
    "Zəmanət",
    "Funksiyalar"
  ],
  "title": "Elektrik sobalar — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        {
          "key": "İstehsalçı ölkə",
          "placeholder": "məs: Çin"
        },
        {
          "key": "İç daxili örtük",
          "placeholder": "məs: Paslanmayan polad"
        },
        {
          "key": "Taymer",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Rəng",
          "placeholder": "məs: Qara"
        },
        {
          "key": "Qapıdakı şüşələrin sayı",
          "placeholder": "məs: 1"
        },
        {
          "key": "Tava",
          "placeholder": "məs: 2 əd"
        },
        {
          "key": "Həcm",
          "placeholder": "məs: 48 lt"
        },
        {
          "key": "Güc",
          "placeholder": "məs: 1600 Vt"
        },
        {
          "key": "Rejim sayı",
          "placeholder": "məs: 6"
        },
        {
          "key": "Maksimal dərəcə",
          "placeholder": "məs: 250 °C"
        },
        {
          "key": "İdarəetmə növü",
          "placeholder": "məs: Mexaniki"
        },
        {
          "key": "Ölçülər (H × E × D)",
          "placeholder": "məs: 33 × 59 × 46.46 sm"
        },
        {
          "key": "Xüsusiyyətlər",
          "placeholder": "məs: Avtomatik sönmə"
        },
        {
          "key": "Displey",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Zəmanət",
          "placeholder": "məs: 24 ay"
        },
        {
          "key": "Funksiyalar",
          "placeholder": "məs: Konveksiya"
        }
      ]
    }
  ]
},
{
  "category": "Buxarlı ütülər",
  "rows": 10,
  "keys": [
    "Brend",
    "İstehsalçı ölkə",
    "Güc",
    "Həcm",
    "Buxarın ötürülmə sürəti",
    "İsinmə vaxtı",
    "Naqilin uzunluğu",
    "Şaquli buxarlanma",
    "Avtomatik sönmə",
    "Damlama əleyhinə sistem",
    "OptimalTemp",
    "Çəki",
    "Özünü təmizləmə sistemi",
    "Altlığın materialı",
    "Korpusun materialı",
    "Növ",
    "Rəng",
    "Buxarın püsgürmə sürəti",
    "Zəmanət"
  ],
  "title": "Buxarlı ütülər — xüsusiyyətlər",
  "groups": [
    {
      "title": "Əsas xüsusiyyətlər",
      "fields": [
        {
          "key": "İstehsalçı ölkə",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Güc",
          "placeholder": "məs: 1640 Vt"
        },
        {
          "key": "Həcm",
          "placeholder": "məs: 0.38 lt"
        },
        {
          "key": "Buxarın ötürülmə sürəti",
          "placeholder": "məs: 30 q/dəq"
        },
        {
          "key": "İsinmə vaxtı",
          "placeholder": "məs: 38 san"
        },
        {
          "key": "Naqilin uzunluğu",
          "placeholder": "məs: 1.6 m"
        },
        {
          "key": "Şaquli buxarlanma",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Avtomatik sönmə",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Damlama əleyhinə sistem",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "OptimalTemp",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Çəki",
          "placeholder": "məs: 1.1 kq"
        },
        {
          "key": "Özünü təmizləmə sistemi",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Altlığın materialı",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Korpusun materialı",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Növ",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Rəng",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Buxarın püsgürmə sürəti",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Zəmanət",
          "placeholder": "məs: 12 ay"
        }
      ]
    }
  ]
},
{
  "category": "Bişirmə panelləri",
  "rows": 12,
  "keys": [
    "Brend",
    "Növ",
    "Ocaq sayı",
    "Ölçülər (H × E × D)",
    "Quraşdırılma ölçüləri (E × D)",
    "WOK ocaq gözü",
    "Rəng",
    "Elektroalışma",
    "Taymer",
    "Arxa sol ocağın gücü",
    "Arxa sağ ocağın gücü",
    "Ön sağ ocağın gücü",
    "Ön sol ocağın gücü",
    "Qazın maksimal gücü",
    "Maksimal elektrik gücü",
    "İdarəetmə panelinin yerləşməsi",
    "Mərkəzi ocağın gücü",
    "İdarəetmə növü",
    "Barmaqlıqların materialı",
    "Bişirmə səthinin materialı",
    "Ocağın qaz nəzarəti",
    "Zəmanət",
    "İstehsalçı ölkə"
  ],
  "title": "Bişirmə panelləri — xüsusiyyətlər",
  "groups": [
    {
      "title": "Əsas xüsusiyyətlər",
      "fields": [
        {
          "key": "Növ",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Ocaq sayı",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Ölçülər (H × E × D)",
          "placeholder": "məs: 60 × 52 sm"
        },
        {
          "key": "Quraşdırılma ölçüləri (E × D)",
          "placeholder": "məs: 60 × 52 sm"
        },
        {
          "key": "WOK ocaq gözü",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Rəng",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Elektroalışma",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Taymer",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Arxa sol ocağın gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "Arxa sağ ocağın gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "Ön sağ ocağın gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "Ön sol ocağın gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "Qazın maksimal gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "Maksimal elektrik gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "İdarəetmə panelinin yerləşməsi",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Mərkəzi ocağın gücü",
          "placeholder": "məs: 3 kVt"
        },
        {
          "key": "İdarəetmə növü",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Barmaqlıqların materialı",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Bişirmə səthinin materialı",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Ocağın qaz nəzarəti",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "Zəmanət",
          "placeholder": "Dəyəri daxil edin"
        },
        {
          "key": "İstehsalçı ölkə",
          "placeholder": "Dəyəri daxil edin"
        }
      ]
    }
  ]
},
  {
    "category": "Qabyuyan maşınlar",
    "rows": 18,
    "keys": [
      "Brend",
      "Eni",
      "Qənaətcil proqram (Eko)",
      "Proqram sayı",
      "Uşaq kilidi",
      "Xüsusiyyətlər",
      "Döşəmə şüası",
      "Avtomatik qapı açılması",
      "Displey",
      "Sızmadan müdafiə",
      "Qurutma növü",
      "Duz mövcudluğunun göstəricisi",
      "Zəmanət",
      "Ölçülər (H × E × D)",
      "Çəki",
      "Növ",
      "Səs səviyyəsi",
      "Hündürlük",
      "Dərinlik",
      "İndikatorlar",
      "Temperatur rejimlərinin sayı",
      "Daxili örtük",
      "İntensiv yaxalama",
      "Yuma effektivlik sinfi",
      "Qurutma sinfi",
      "Enerji sinfi",
      "Mühərrik növü",
      "Buxar təmizlənməsi",
      "İstehsalçı ölkə",
      "Öncədən islatma",
      "Dəstlərin tutumu (ədəd)",
      "İdarəetmə növü",
      "Çəngəl-bıçaq üçün 3-cü rəf",
      "Su sərfiyyatı",
      "Rəng"
    ],
    "title": "Qabyuyan maşınlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Eni",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qənaətcil proqram (Eko)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Proqram sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Uşaq kilidi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Döşəmə şüası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik qapı açılması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sızmadan müdafiə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qurutma növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Duz mövcudluğunun göstəricisi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.3 kq"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Səs səviyyəsi",
            "placeholder": "məs: 55 dB"
          },
          {
            "key": "Hündürlük",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Dərinlik",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İndikatorlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Temperatur rejimlərinin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Daxili örtük",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İntensiv yaxalama",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Yuma effektivlik sinfi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qurutma sinfi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji sinfi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Mühərrik növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buxar təmizlənməsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Öncədən islatma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Dəstlərin tutumu (ədəd)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəngəl-bıçaq üçün 3-cü rəf",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Su sərfiyyatı",
            "placeholder": "məs: 11 lt"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Dispenserlər",
    "rows": 9,
    "keys": [
      "İsitmə gücü",
      "Soyutma gücü",
      "İsitmə indikatoru",
      "Soyutma indikatoru",
      "Əlavə xüsusiyyətlər",
      "Naqilin uzunluğu",
      "Rəng",
      "Zəmanət",
      "Brend",
      "Növ",
      "Quraşdırılma növü",
      "Bidonun yerləşdirilməsi",
      "Funksiyalar",
      "Soyutma növü",
      "Kran sistemi",
      "Uşaq kilidi",
      "Ölçülər (H × E × D)",
      "Çəki"
    ],
    "title": "Dispenserlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İsitmə gücü",
            "placeholder": "məs: 500 Vt"
          },
          {
            "key": "Soyutma gücü",
            "placeholder": "məs: 100 Vt"
          },
          {
            "key": "İsitmə indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Soyutma indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Əlavə xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "məs: 2 m"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Quraşdırılma növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Bidonun yerləşdirilməsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Funksiyalar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Soyutma növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kran sistemi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Uşaq kilidi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.3 kq"
          }
        ]
      }
    ]
  },
  {
    "category": "Ətçəkən maşınlar",
    "rows": 8,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Maksimal güc",
      "Məhsuldarlıq",
      "Revers",
      "Başlıqların sayı",
      "Başlıqlar",
      "Sürət sayı",
      "Korpusun materialı",
      "Rəng",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Ölçülər (H × E × D)",
      "Komplektasiya",
      "Zəmanət",
      "Mühərrikin artıq yüklənmədən müdafiəsi"
    ],
    "title": "Ətçəkən maşınlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal güc",
            "placeholder": "məs: 2000 Vt"
          },
          {
            "key": "Məhsuldarlıq",
            "placeholder": "məs: 3.5 kq/dəq"
          },
          {
            "key": "Revers",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Komplektasiya",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          },
          {
            "key": "Mühərrikin artıq yüklənmədən müdafiəsi",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Mikserlər",
    "rows": 8,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Güc",
      "Sürət sayı",
      "Başlıqların sayı",
      "Başlıqlar",
      "Kasanın materialı",
      "Kasanın həcmi",
      "Turbo rejim",
      "İmpuls rejimi",
      "Korpusun materialı",
      "Rəng",
      "Naqilin uzunluğu",
      "Növ",
      "Ölçülər (H × E × D)"
    ],
    "title": "Mikserlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 1000 Vt"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın həcmi",
            "placeholder": "məs: 6 lt"
          },
          {
            "key": "Turbo rejim",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İmpuls rejimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "məs: 2 m"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Tosterlər",
    "rows": 7,
    "keys": [
      "Brend",
      "Güc",
      "Material",
      "Qırıntılar üçün çıxarılabilən altlıq",
      "İdarəetmə növü",
      "İsitmək üçün barmaqlıq",
      "Avtomatik sönmə",
      "Bölmələrin sayı",
      "Taymer",
      "Qızartma səviyyəsi",
      "Funksiyalar",
      "Rəng",
      "Zəmanət"
    ],
    "title": "Tosterlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Güc",
            "placeholder": "məs: 1000 Vt"
          },
          {
            "key": "Material",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qırıntılar üçün çıxarılabilən altlıq",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsitmək üçün barmaqlıq",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Bölmələrin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Taymer",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qızartma səviyyəsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Funksiyalar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          }
        ]
      }
    ]
  },
  {
    "category": "Fritoz",
    "rows": 8,
    "keys": [
      "Brend",
      "Korpusun materialı",
      "Taymer",
      "Zəmanət",
      "Çəki",
      "Temperaturun saxlanması",
      "Rəng",
      "Kasanın materialı",
      "İstehsalçı ölkə",
      "Güc",
      "İdarəetmə növü",
      "Proqram sayı",
      "Kasanın həcmi",
      "Ölçülər (H × E × D)",
      "Çıxarıla bilən səbət",
      "Xüsusiyyətlər"
    ],
    "title": "Fritoz — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Taymer",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.3 kq"
          },
          {
            "key": "Temperaturun saxlanması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 1000 Vt"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Proqram sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın həcmi",
            "placeholder": "məs: 6 lt"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çıxarıla bilən səbət",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Ütülər",
    "rows": 11,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Şaquli buxarlanma",
      "Avtomatik sönmə",
      "Damcılama əleyhinə sistem",
      "Naqilin uzunluğu",
      "Çəki",
      "İşə başlama indikatoru",
      "Buxarın ötürülmə tənzimlənməsi",
      "Ölçülər (H × E × U)",
      "Güc",
      "Su qabının həcmi",
      "Buxarın ötürülmə sürəti",
      "Buxarın püsgürmə sürəti",
      "Altlığın materialı",
      "Özünü təmizləmə sistemi",
      "Rəng",
      "Naqilin avtomatik yığılması",
      "Xüsusiyyətlər",
      "Komplektasiya",
      "Zəmanət"
    ],
    "title": "Ütülər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Şaquli buxarlanma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Damcılama əleyhinə sistem",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "məs: 2 m"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.3 kq"
          },
          {
            "key": "İşə başlama indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buxarın ötürülmə tənzimlənməsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × U)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 1000 Vt"
          },
          {
            "key": "Su qabının həcmi",
            "placeholder": "məs: 300 ml"
          },
          {
            "key": "Buxarın ötürülmə sürəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buxarın püsgürmə sürəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Altlığın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Özünü təmizləmə sistemi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin avtomatik yığılması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Komplektasiya",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          }
        ]
      }
    ]
  },
  {
    "category": "Sendviç və vafli hazırlayan",
    "rows": 7,
    "keys": [
      "Brend",
      "Növ",
      "Qızdırıcı səthin növü",
      "Qızdırıcı səthin sayı",
      "Güc",
      "Qızdırıcı səthin materialı",
      "Displey",
      "Həddindən artıq qızmaya qarşı qorunma",
      "İdarəetmə növü",
      "Korpusun materialı",
      "Ölçülər (H × E × D)",
      "Rəng",
      "Xüsusiyyətlər",
      "Zəmanət"
    ],
    "title": "Sendviç və vafli hazırlayan — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qızdırıcı səthin növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qızdırıcı səthin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 700 Vt"
          },
          {
            "key": "Qızdırıcı səthin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          }
        ]
      }
    ]
  },
  {
    "category": "Tikiş maşınları",
    "rows": 8,
    "keys": [
      "Brend",
      "İdarəetmə növü",
      "Güc",
      "Tikişin maksimal eni",
      "Tikişin maksimal uzunluğu",
      "Tikiş növləri",
      "Revers",
      "Tikiş funksiyasının növü",
      "Tikiş sürəti",
      "Tikiş əməliyyatların sayı",
      "Displey",
      "Rəng",
      "Zəmanət",
      "Quraşdırılmış iplik taxma",
      "Quraşdırılmış ip kəsici"
    ],
    "title": "Tikiş maşınları — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 700 Vt"
          },
          {
            "key": "Tikişin maksimal eni",
            "placeholder": "məs: 5 mm"
          },
          {
            "key": "Tikişin maksimal uzunluğu",
            "placeholder": "məs: 4 mm"
          },
          {
            "key": "Tikiş növləri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Revers",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Tikiş funksiyasının növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Tikiş sürəti",
            "placeholder": "məs: 750 tikiş/dəq"
          },
          {
            "key": "Tikiş əməliyyatların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          },
          {
            "key": "Quraşdırılmış iplik taxma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Quraşdırılmış ip kəsici",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Buxarlı generatorlar",
    "rows": 11,
    "keys": [
      "Brend",
      "Şaquli buxarlanma",
      "Avtomatik sönmə",
      "Damcılama əleyhinə sistem",
      "Naqilin uzunluğu",
      "Davamlı buxar",
      "Çəki",
      "İşə başlama indikatoru",
      "Buxarın ötürülmə tənzimlənməsi",
      "Ölçülər (H × E × U)",
      "Güc",
      "Su qabının həcmi",
      "Buxarın ötürülmə sürəti",
      "Buxarın püsgürmə sürəti",
      "Xüsusiyyətlər",
      "Altlığın materialı",
      "Özünü təmizləmə sistemi",
      "Rəng",
      "Naqilin avtomatik yığılması",
      "Komplektasiya",
      "Maksimal təzyiq",
      "Zəmanət"
    ],
    "title": "Buxarlı generatorlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Şaquli buxarlanma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Damcılama əleyhinə sistem",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "məs: 1.8 m"
          },
          {
            "key": "Davamlı buxar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.2 kq"
          },
          {
            "key": "İşə başlama indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buxarın ötürülmə tənzimlənməsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × U)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 700 Vt"
          },
          {
            "key": "Su qabının həcmi",
            "placeholder": "məs: 1200 ml"
          },
          {
            "key": "Buxarın ötürülmə sürəti",
            "placeholder": "məs: 110 q/dəq"
          },
          {
            "key": "Buxarın püsgürmə sürəti",
            "placeholder": "məs: 200 q/dəq"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Altlığın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Özünü təmizləmə sistemi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin avtomatik yığılması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Komplektasiya",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal təzyiq",
            "placeholder": "məs: 5.5 bar"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          }
        ]
      }
    ]
  },
  {
    "category": "Yuyucu tozsoranlar",
    "rows": 9,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Güc",
      "Çəki",
      "Təmizləmə növü",
      "Toz qabının növü",
      "Toz qabının həcmi",
      "Güc tənzimləyicisi",
      "Başlıqlar",
      "Çıxış filtri",
      "Yuyucu vasitələr üçün qabın həcmi",
      "Naqilin uzunluğu",
      "Ölçülər (H × E × D)",
      "Səs səviyyəsi",
      "Rəng",
      "Xüsusiyyətlər",
      "Təmizləmə sahəsi",
      "Zəmanət"
    ],
    "title": "Yuyucu tozsoranlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "məs: 700 Vt"
          },
          {
            "key": "Çəki",
            "placeholder": "məs: 4.2 kq"
          },
          {
            "key": "Təmizləmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Toz qabının növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Toz qabının həcmi",
            "placeholder": "məs: 0.5 lt"
          },
          {
            "key": "Güc tənzimləyicisi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çıxış filtri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Yuyucu vasitələr üçün qabın həcmi",
            "placeholder": "məs: 0.78 lt"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "məs: 1.8 m"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Səs səviyyəsi",
            "placeholder": "məs: 80 dB"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Təmizləmə sahəsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "məs: 24 ay"
          }
        ]
      }
    ]
  },
  {
    "category": "Mikrodalğalı sobalar",
    "rows": 9,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Növ",
      "Mikrodalğaların maksimal gücü",
      "Daxili örtük",
      "İdarəetmə növü",
      "Güc səviyyələrinin sayı",
      "Qapının açılması",
      "Displey",
      "İnverter",
      "Funksiyalar",
      "Rəng",
      "Həcm",
      "Ölçülər (H × E × D)",
      "Qril",
      "Quraşdırma növü",
      "Zəmanət"
    ],
    "title": "Mikrodalğalı sobalar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Mikrodalğaların maksimal gücü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Daxili örtük",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc səviyyələrinin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qapının açılması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İnverter",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Funksiyalar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həcm",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qril",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Quraşdırma növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Stasionar blenderlər",
    "rows": 12,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Növ",
      "Güc",
      "Ölçü qabının tutumu",
      "Korpusun materialı",
      "Doğrayıcı bıçağın materialı",
      "Ölçü qabının materialı",
      "Turbo rejimi",
      "İmpuls rejimi",
      "Sürət sayı",
      "Xırdalayıcı",
      "Buz doğrama imkanı",
      "Sürətin əl ilə idarə olunması",
      "Ölçü qabı",
      "Naqilin uzunluğu",
      "Rəng",
      "Komplektasiya",
      "İdarəetmə növü",
      "Doğrayıcının tutumu",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Displey",
      "Ölçülər (H × E × D)",
      "Zəmanət"
    ],
    "title": "Stasionar blenderlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçü qabının tutumu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Doğrayıcı bıçağın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçü qabının materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Turbo rejimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İmpuls rejimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xırdalayıcı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buz doğrama imkanı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürətin əl ilə idarə olunması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçü qabı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Komplektasiya",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Doğrayıcının tutumu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Doğrayıcı",
    "rows": 7,
    "keys": [
      "Brend",
      "Güc",
      "Kasanın həcmi",
      "Çəki",
      "Sürətlərin sayı",
      "Kasanın materialı",
      "İdarəetmə növü",
      "Korpusun materialı",
      "Universal bıçaq",
      "Ölçülər (H × E × D)",
      "Rəng",
      "Komplektasiya",
      "Zəmanət"
    ],
    "title": "Doğrayıcı — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın həcmi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürətlərin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Universal bıçaq",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Komplektasiya",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Şirəçəkənlər",
    "rows": 10,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Növ",
      "Güc",
      "Sürət sayı",
      "Bütöv almanı atma imkanı",
      "İdarəetmə növü",
      "Torun materialı",
      "Rejimlər",
      "Şirə üçün rezervuarın həcmi",
      "Meyvə ləti üçün rezervuarın həcmi",
      "Köpük ayırıcısı",
      "Damcılama əleyhinə sistem",
      "Korpusun materialı",
      "Başlıqlar",
      "Naqilin uzunluğu",
      "Rəng",
      "Ölçülər (H × E × D)",
      "Zəmanət"
    ],
    "title": "Şirəçəkənlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Bütöv almanı atma imkanı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Torun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejimlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Şirə üçün rezervuarın həcmi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Meyvə ləti üçün rezervuarın həcmi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Köpük ayırıcısı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Damcılama əleyhinə sistem",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Termopotlar",
    "rows": 10,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Taymer",
      "Korpusun materialı",
      "Su səviyyəsinin göstəricisi",
      "Naqilin uzunluğu",
      "Rəng",
      "İsinmə elementinin növü",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Su olmadıqda bloklanma",
      "İstiliyin qorunması",
      "Ölçülər (H × E × D)",
      "Həcm",
      "Güc",
      "Qapağın bloklanması",
      "Displey",
      "İsinmə temperaturunun təyini",
      "Ərp əleyhinə filtr",
      "Zəmanət"
    ],
    "title": "Termopotlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Taymer",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Su səviyyəsinin göstəricisi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə elementinin növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Su olmadıqda bloklanma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İstiliyin qorunması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həcm",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qapağın bloklanması",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə temperaturunun təyini",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ərp əleyhinə filtr",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Mətbəx kombaynları",
    "rows": 7,
    "keys": [
      "Brend",
      "Növ",
      "Güc",
      "Kasanın tutumu",
      "Kasanın materialı",
      "Korpusun materialı",
      "Sürət sayı",
      "Blender",
      "Fırlanma sürəti",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Ölçülər (H × E × D)",
      "Xüsusiyyətlər",
      "Zəmanət"
    ],
    "title": "Mətbəx kombaynları — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın tutumu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Kasanın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Blender",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Fırlanma sürəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (H × E × D)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Meyvə və tərəvəz qurudan",
    "rows": 6,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Tutumların sayı",
      "İdarəetmə növü",
      "Tutumların materialı",
      "Taymer",
      "Çəki",
      "Qurutma dərəcəsi",
      "Güc",
      "Bölmələrin sayı",
      "Rəng",
      "Zəmanət"
    ],
    "title": "Meyvə və tərəvəz qurudan — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Tutumların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Tutumların materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Taymer",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qurutma dərəcəsi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Bölmələrin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Hava fenləri",
    "rows": 8,
    "keys": [
      "Brend",
      "Növ",
      "Güc",
      "Başlıqlar",
      "Rejim sayı",
      "Başlıqların sayı",
      "Sürət sayı",
      "Soyuq hava",
      "Turbo rejim",
      "Naqilin uzunluğu",
      "Rəng",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Korpusun materialı",
      "Mühərrik növü",
      "İonlaşma funksiyası",
      "Zəmanət"
    ],
    "title": "Hava fenləri — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejim sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürət sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Soyuq hava",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Turbo rejim",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Mühərrik növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İonlaşma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Fen daraqlar",
    "rows": 11,
    "keys": [
      "Brend",
      "Növ",
      "Güc",
      "İdarəetmə növü",
      "Saç düzümünün növü",
      "İsinmə indikatoru",
      "İsinmə temperaturunun seçimi",
      "Rejimlərin sayı",
      "Sürətlərin sayı",
      "İsinmə elementinin materialı",
      "Darağın materialı",
      "Korpusun materialı",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Fırçanın diametri",
      "Başlıqlar",
      "Başlıq sayı",
      "İonlaşma funksiyası",
      "Soyuq hava",
      "Fırlanabilən başlıq",
      "Naqilin uzunluğu",
      "Rəng",
      "Zəmanət"
    ],
    "title": "Fen daraqlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Saç düzümünün növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə temperaturunun seçimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejimlərin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürətlərin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə elementinin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Darağın materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Fırçanın diametri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıq sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İonlaşma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Soyuq hava",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Fırlanabilən başlıq",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Fen maşalar",
    "rows": 11,
    "keys": [
      "Brend",
      "Növ",
      "Maksimal dərəcə",
      "İsinmə elementinin materialı",
      "İsinmə vaxtı",
      "Həddindən artıq qızmaya qarşı qorunma",
      "İsinmə indikatoru",
      "İsinmə temperaturunun seçimi",
      "İdarəetmə növü",
      "İonlaşma funksiyası",
      "Avtomatik sönmə müddəti",
      "Maşanın diametri",
      "Korpusun materialı",
      "Saç düzümünün növü",
      "Avtomatik sönmə",
      "Displey",
      "Rejim sayı",
      "Naqilin uzunluğu",
      "Rəng",
      "Ölçülər (U × E × Q)",
      "Zəmanət"
    ],
    "title": "Fen maşalar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal dərəcə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə elementinin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə vaxtı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə temperaturunun seçimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İonlaşma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maşanın diametri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Saç düzümünün növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejim sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ölçülər (U × E × Q)",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Fen ütülər",
    "rows": 11,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Növ",
      "İdarəetmə növü",
      "İsinmə temperaturunun seçimi",
      "İsinmə indikatoru",
      "Lövhənin eni",
      "Maksimal dərəcə",
      "İsinmə vaxtı",
      "İsinmə elementinin materialı",
      "Avtomatik sönmə",
      "İonlaşma funksiyası",
      "Displey",
      "Rejimlərin sayı",
      "Korpusun materialı",
      "Saç düzümünün növü",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Buxarlı nəmləndirmə",
      "Naqilin uzunluğu",
      "Rəng",
      "Zəmanət"
    ],
    "title": "Fen ütülər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Növ",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə temperaturunun seçimi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Lövhənin eni",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal dərəcə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə vaxtı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə elementinin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İonlaşma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejimlərin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Saç düzümünün növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Buxarlı nəmləndirmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Multistaylerlər",
    "rows": 11,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "İdarəetmə növü",
      "Maksimal dərəcə",
      "Güc",
      "İsinmə elementinin materialı",
      "Saç düzümünün növü",
      "Avtomatik sönmə",
      "Maşanın diametri",
      "Lövhənin eni",
      "İsinmə vaxtı",
      "İsinmə indikatoru",
      "Çəki",
      "Başlıqlar",
      "Rejimlərin sayı",
      "İonlaşma funksiyası",
      "Korpusun materialı",
      "Həddindən artıq qızmaya qarşı qorunma",
      "Naqilin uzunluğu",
      "Rəng",
      "Fırçanın diametri",
      "Zəmanət"
    ],
    "title": "Multistaylerlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İdarəetmə növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal dərəcə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Güc",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə elementinin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Saç düzümünün növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik sönmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maşanın diametri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Lövhənin eni",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə vaxtı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İsinmə indikatoru",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rejimlərin sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "İonlaşma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Korpusun materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Həddindən artıq qızmaya qarşı qorunma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Fırçanın diametri",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Üz qırxanlar",
    "rows": 9,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Nəm təmizləmə",
      "Xüsusiyyətlər",
      "Avtonom işləmə müddəti",
      "Displey",
      "Rəng",
      "Enerji yığma müddəti",
      "Saç qırxmaq üçün başlıqlar",
      "Ülgüclərin materialı",
      "Qırxma sistemi",
      "Təraş növü",
      "Enerji mənbəyi",
      "Ülgüc başlıqlarının sayı",
      "Avtomatik özünü təmizləmə",
      "Trimmer",
      "Zəmanət"
    ],
    "title": "Üz qırxanlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Nəm təmizləmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Xüsusiyyətlər",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtonom işləmə müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji yığma müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Saç qırxmaq üçün başlıqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ülgüclərin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Qırxma sistemi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Təraş növü",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji mənbəyi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ülgüc başlıqlarının sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtomatik özünü təmizləmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Trimmer",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Saç qırxanlar",
    "rows": 10,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Avtonom işləmə müddəti",
      "Özüitilənən bıçaqlar",
      "Minimal saç uzunluğu",
      "Maksimal saç uzunluğu",
      "Nəm qırxma",
      "Nəm təmizləmə",
      "Başlıqların sayı",
      "Sürətli enerji yığma",
      "Enerji yığma müddəti",
      "Ülgüclərin materialı",
      "Təyinat",
      "Üz qırxma funksiyası",
      "Displey",
      "Suyadavamlı korpus",
      "Naqilin uzunluğu",
      "Enerji mənbəyi",
      "Rəng",
      "Zəmanət"
    ],
    "title": "Saç qırxanlar — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtonom işləmə müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Özüitilənən bıçaqlar",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Minimal saç uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal saç uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Nəm qırxma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Nəm təmizləmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürətli enerji yığma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji yığma müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ülgüclərin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Təyinat",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Üz qırxma funksiyası",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Suyadavamlı korpus",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Naqilin uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji mənbəyi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
  {
    "category": "Trimmerlər",
    "rows": 8,
    "keys": [
      "Brend",
      "İstehsalçı ölkə",
      "Başlıqların sayı",
      "Avtonom işləmə müddəti",
      "Enerji yığma müddəti",
      "Maksimal saç uzunluğu",
      "Nəm təmizləmə",
      "Təyinat",
      "Ülgüclərin materialı",
      "Sürətli enerji yığma",
      "Rəng",
      "Displey",
      "Enerji mənbəyi",
      "Çəki",
      "Zəmanət"
    ],
    "title": "Trimmerlər — xüsusiyyətlər",
    "groups": [
      {
        "title": "Əsas xüsusiyyətlər",
        "fields": [
          {
            "key": "İstehsalçı ölkə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Başlıqların sayı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Avtonom işləmə müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji yığma müddəti",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Maksimal saç uzunluğu",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Nəm təmizləmə",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Təyinat",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Ülgüclərin materialı",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Sürətli enerji yığma",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Rəng",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Displey",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Enerji mənbəyi",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Çəki",
            "placeholder": "Dəyəri daxil edin"
          },
          {
            "key": "Zəmanət",
            "placeholder": "Dəyəri daxil edin"
          }
        ]
      }
    ]
  },
{
  "category": "Quraşdırılan sobalar",
  "rows": 10,
  "keys": [
    "Brend",
    "Növ",
    "Güc",
    "İdarəetmə növü",
    "Sobanın həcmi",
    "Qril",
    "Konveksiya",
    "Proqramların sayı",
    "Mikrodalğa funksiyası",
    "Qapıda şüşə sayı",
    "İsitmə rejimi",
    "Enerji istifadə sinfi",
    "Taymer",
    "Displey",
    "Rəng",
    "Ölçülər (H × E × D)",
    "Quraşdırma ölçüləri (H × E × D)",
    "İstehsalçı ölkə",
    "Təmizləmə üsulu",
    "Zəmanət"
  ],
  "title": "Quraşdırılan soba xüsusiyyətləri",
  "groups": [
    {
      "title": "Əsas xüsusiyyətlər",
      "fields": [
        {
          "key": "Növ",
          "placeholder": "məs: Elektrik"
        },
        {
          "key": "Güc",
          "placeholder": "məs: 2800 Vt"
        },
        {
          "key": "İdarəetmə növü",
          "placeholder": "məs: Elektromexaniki"
        },
        {
          "key": "Sobanın həcmi",
          "placeholder": "məs: 66 lt"
        },
        {
          "key": "Qril",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Konveksiya",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Proqramların sayı",
          "placeholder": "məs: 7"
        },
        {
          "key": "Mikrodalğa funksiyası",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Qapıda şüşə sayı",
          "placeholder": "məs: 2"
        },
        {
          "key": "İsitmə rejimi",
          "placeholder": "məs: Üst + alt isitmə; Alt isitmə; Qril + konveksiya"
        },
        {
          "key": "Enerji istifadə sinfi",
          "placeholder": "məs: A"
        },
        {
          "key": "Taymer",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Displey",
          "placeholder": "məs: Var / Yox"
        },
        {
          "key": "Rəng",
          "placeholder": "məs: Qara"
        },
        {
          "key": "Ölçülər (H × E × D)",
          "placeholder": "məs: 59.5 × 59.4 × 54.8 sm"
        },
        {
          "key": "Quraşdırma ölçüləri (H × E × D)",
          "placeholder": "məs: 59.7 × 56.8 × 55 sm"
        },
        {
          "key": "İstehsalçı ölkə",
          "placeholder": "məs: Türkiyə"
        },
        {
          "key": "Təmizləmə üsulu",
          "placeholder": "məs: Hidroliz (buxarla)"
        },
        {
          "key": "Zəmanət",
          "placeholder": "məs: 36 ay"
        }
      ]
    }
  ]
},
{
  "category": "Printerlər və çfq",
  "aliases": ["Printerlər və cfq"],
  "rows": 9,
  "keys": [
    "Brend",
    "Display",
    "Çapın maksimal keyfiyyəti",
    "Skanın maksimal keyfiyyəti",
    "Rəng sayı",
    "Dəstəklənən vərəq formatı",
    "Skanın maksimal ölçüsü",
    "Sürətçıxarmanın maksimal keyfiyyəti",
    "Kağız qabının tutumu",
    "Dəstəklənən əməliyyat sistemləri",
    "Ölçülər (H × E × D)",
    "Çap texnologiyası",
    "Çapın növü",
    "Funksiyalar",
    "Avtomatik ikitərəfli çap",
    "Simsiz interfeyslər",
    "Dəstəklənən kartriclər"
  ],
  "title": "Printerlər və çfq — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Display", "placeholder": "məs: Monoxrom" },
        { "key": "Çapın maksimal keyfiyyəti", "placeholder": "məs: 1200 × 1200 dpi" },
        { "key": "Skanın maksimal keyfiyyəti", "placeholder": "məs: 1200 × 1200 dpi" },
        { "key": "Rəng sayı", "placeholder": "məs: 1" },
        { "key": "Dəstəklənən vərəq formatı", "placeholder": "məs: A4" },
        { "key": "Skanın maksimal ölçüsü", "placeholder": "məs: 216 × 356 mm" },
        { "key": "Sürətçıxarmanın maksimal keyfiyyəti", "placeholder": "məs: 600 × 600 dpi" },
        { "key": "Kağız qabının tutumu", "placeholder": "məs: 150 vərəq" },
        { "key": "Dəstəklənən əməliyyat sistemləri", "placeholder": "məs: Windows, macOS" },
        { "key": "Ölçülər (H × E × D)", "placeholder": "məs: 30.9 × 40.6 × 36 sm" },
        { "key": "Çap texnologiyası", "placeholder": "məs: Lazer" },
        { "key": "Çapın növü", "placeholder": "məs: Monoxrom" },
        { "key": "Funksiyalar", "placeholder": "məs: Çap, skan, sürətçıxartma və faks" },
        { "key": "Avtomatik ikitərəfli çap", "type": "boolean" },
        { "key": "Simsiz interfeyslər", "placeholder": "məs: Wi‑Fi, Bluetooth" },
        { "key": "Dəstəklənən kartriclər", "placeholder": "məs: HP Laser/37fnw" }
      ]
    }
  ]
},
{
  "category": "Buxarlı təmizləyicilər",
  "rows": 9,
  "keys": [
    "Brend",
    "Növ",
    "Güc",
    "Maksimum buxar təzyiqi",
    "Suyun isinmə vaxtı",
    "Su çəninin həcmi",
    "Su olmadıqda bloklanma",
    "Buxar borusunun uzunluğu",
    "Səthin növü",
    "Təmizləmə sahəsi",
    "Uşaq kilidi",
    "Komplektasiya",
    "Əlavə xüsusiyyətlər",
    "Naqilin uzunluğu",
    "Ölçülər (H × E × D)",
    "Zəmanət"
  ],
  "title": "Buxarlı təmizləyici — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Növ", "placeholder": "məs: Yerüstü, əl ilə" },
        { "key": "Güc", "placeholder": "məs: 1500 Vt" },
        { "key": "Maksimum buxar təzyiqi", "placeholder": "məs: 3.2 bar" },
        { "key": "Suyun isinmə vaxtı", "placeholder": "məs: 6.5 dəq" },
        { "key": "Su çəninin həcmi", "placeholder": "məs: 1 lt" },
        { "key": "Su olmadıqda bloklanma", "type": "boolean" },
        { "key": "Buxar borusunun uzunluğu", "placeholder": "məs: 2 m" },
        { "key": "Səthin növü", "placeholder": "məs: Döşəmə, kafel, parket, yumşaq mebel" },
        { "key": "Təmizləmə sahəsi", "placeholder": "məs: 75 m²" },
        { "key": "Uşaq kilidi", "type": "boolean" },
        { "key": "Komplektasiya", "placeholder": "məs: Döşəmə ucluğu, ləkə başlığı, mikrofiber örtük" },
        { "key": "Əlavə xüsusiyyətlər", "placeholder": "məs: Kimyəvi vasitəsiz təmizləmə" },
        { "key": "Naqilin uzunluğu", "placeholder": "məs: 4 m" },
        { "key": "Ölçülər (H × E × D)", "placeholder": "məs: 26 × 25.4 × 38 sm" },
        { "key": "Zəmanət", "placeholder": "məs: 24 ay" }
      ]
    }
  ]
},
{
  "category": "Qazan dəsti",
  "aliases": ["Qazan dəstləri"],
  "rows": 7,
  "keys": [
    "Brend",
    "Diametr",
    "Daxili örtük",
    "Növ",
    "Qapaq",
    "Tutacaqların materialı",
    "Qapağın materialı",
    "Rəng",
    "Dəstdə əşya sayı",
    "Çıxarıla bilən tutacaqlar",
    "Xarici örtük",
    "Xüsusiyyətlər",
    "Həcm",
    "Uyğun bişirmə səthi"
  ],
  "title": "Qazan dəsti — xüsusiyyətlər",
  "automaticType": "Qazan dəsti",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Diametr", "placeholder": "məs: 18, 20, 24, 28 sm" },
        { "key": "Daxili örtük", "placeholder": "məs: Qranit" },
        { "key": "Qapaq", "type": "boolean" },
        { "key": "Tutacaqların materialı", "placeholder": "məs: Metal" },
        { "key": "Qapağın materialı", "placeholder": "məs: Şüşə" },
        { "key": "Rəng", "placeholder": "məs: Krem" },
        { "key": "Dəstdə əşya sayı", "placeholder": "məs: 10" },
        { "key": "Çıxarıla bilən tutacaqlar", "type": "boolean" },
        { "key": "Xarici örtük", "placeholder": "məs: Qranit" },
        { "key": "Xüsusiyyətlər", "placeholder": "məs: Qabyuyan maşında yuyula bilər" },
        { "key": "Həcm", "placeholder": "məs: 0.65 lt; 0.9 lt; 1.25 lt" },
        { "key": "Uyğun bişirmə səthi", "placeholder": "məs: Qaz" }
      ]
    }
  ]
},
{
  "category": "Robot tozsoranlar",
  "rows": 11,
  "keys": [
    "Brend",
    "İstehsalçı ölkə",
    "Növ",
    "Sovurma gücü",
    "Enerji yığma müddəti",
    "Təmizləmə sahəsi",
    "Təmizləmə növü",
    "Toz qabının həcmi",
    "Su qabının həcmi",
    "Maksimal işləmə müddəti",
    "Smartfon ilə idarəolunma",
    "Döşəmə növü",
    "Kənarın hündürlüyü",
    "Çıxış filtri",
    "Sensorlar",
    "Yan fırçaların sayı",
    "Səs səviyyəsi",
    "Rəng",
    "Komplektasiya",
    "Ölçülər (H × E × D)",
    "Xüsusiyyətlər",
    "Zəmanət"
  ],
  "title": "Robot tozsoran — xüsusiyyətlər",
  "automaticType": "Robot tozsoran",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "İstehsalçı ölkə", "placeholder": "məs: Çin" },
        { "key": "Sovurma gücü", "placeholder": "məs: 22000 Pa" },
        { "key": "Enerji yığma müddəti", "placeholder": "məs: 2.5 saat" },
        { "key": "Təmizləmə sahəsi", "placeholder": "məs: 130 m²" },
        { "key": "Təmizləmə növü", "placeholder": "məs: Quru və nəm" },
        { "key": "Toz qabının həcmi", "placeholder": "məs: 0.27; 2.7 lt" },
        { "key": "Su qabının həcmi", "placeholder": "məs: 0.69; 4 lt" },
        { "key": "Maksimal işləmə müddəti", "placeholder": "məs: 4 saatadək" },
        { "key": "Smartfon ilə idarəolunma", "type": "boolean" },
        { "key": "Döşəmə növü", "placeholder": "məs: Xalça, parket, laminat, plitə" },
        { "key": "Kənarın hündürlüyü", "placeholder": "məs: 20 mm" },
        { "key": "Çıxış filtri", "placeholder": "məs: HEPA" },
        { "key": "Sensorlar", "placeholder": "məs: Maneə tanıma sistemi" },
        { "key": "Yan fırçaların sayı", "placeholder": "məs: 1" },
        { "key": "Səs səviyyəsi", "placeholder": "məs: 61 dB" },
        { "key": "Rəng", "placeholder": "məs: Qara" },
        { "key": "Komplektasiya", "placeholder": "məs: Toz qabı, filtr, salfet, əsas fırça, dok stansiyası, adapter" },
        { "key": "Ölçülər (H × E × D)", "placeholder": "məs: 79.8 × 353 × 350 mm" },
        { "key": "Xüsusiyyətlər", "placeholder": "məs: Səs ilə idarəolunma" },
        { "key": "Zəmanət", "placeholder": "məs: 12 ay" }
      ]
    }
  ]
},
{
  "category": "Ani çap fotoaparatları",
  "rows": 9,
  "keys": [
    "Brend",
    "Bluetooth",
    "Çap etmə sürəti",
    "Ölçüləri",
    "Maksimal icazə",
    "Maksimal işləmə müddəti",
    "İnterfeys",
    "Avtomatik işıqlandırma",
    "Selfi üçün güzgü",
    "Akkumulyatorun növü",
    "İstifadə olunmuş fotolent",
    "Akkumulyatorun tutumu",
    "Hi-Key funksiyası",
    "Təsvirin formatı",
    "Fokus məsafəsi",
    "Rəng",
    "Rəngli çap",
    "Zəmanət"
  ],
  "title": "Ani çap fotoaparatı — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Bluetooth", "type": "boolean" },
        { "key": "Çap etmə sürəti", "placeholder": "məs: 90 san" },
        { "key": "Ölçüləri", "placeholder": "məs: 105.5 × 124.7 × 67.6 mm" },
        { "key": "Maksimal icazə", "placeholder": "məs: Yox" },
        { "key": "Maksimal işləmə müddəti", "placeholder": "məs: 100 şəkilədək" },
        { "key": "İnterfeys", "placeholder": "məs: Yox" },
        { "key": "Avtomatik işıqlandırma", "type": "boolean" },
        { "key": "Selfi üçün güzgü", "type": "boolean" },
        { "key": "Akkumulyatorun növü", "placeholder": "məs: 2 × AA" },
        { "key": "İstifadə olunmuş fotolent", "placeholder": "məs: Fujifilm Instax mini Instant" },
        { "key": "Akkumulyatorun tutumu", "placeholder": "məs: Yox" },
        { "key": "Hi-Key funksiyası", "type": "boolean" },
        { "key": "Təsvirin formatı", "placeholder": "məs: 62 × 46 mm" },
        { "key": "Fokus məsafəsi", "placeholder": "məs: 60 mm" },
        { "key": "Rəng", "placeholder": "məs: Ağ" },
        { "key": "Rəngli çap", "type": "boolean" },
        { "key": "Zəmanət", "placeholder": "məs: 24 ay" }
      ]
    }
  ]
},
{
  "category": "Divar kağızları",
  "rows": 3,
  "keys": [
    "Brend",
    "Tərkib",
    "Ölçüləri",
    "Ölçüləri (E × U)",
    "Məhsulun növü"
  ],
  "title": "Divar kağızları — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Tərkib", "label": "Tərkib", "placeholder": "Məsələn: Kağız" },
        { "key": "Ölçüləri", "label": "Ölçüləri", "placeholder": "Məsələn: -" },
        { "key": "Ölçüləri (E × U)", "label": "Ölçüləri (E × U)", "placeholder": "Məsələn: 1.06 × 10 m" },
        { "key": "Məhsulun növü", "label": "Məhsulun növü", "placeholder": "Məsələn: Yuyulabilən" }
      ]
    }
  ]
},
{
  "category": "Saxlama qabları",
  "rows": 4,
  "keys": [
    "Brend",
    "Rəng",
    "Növ",
    "Əşya sayı",
    "Material",
    "Ölçülər",
    "Xüsusiyyətlər",
    "Həcm"
  ],
  "title": "Saxlama qabları — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Rəng", "placeholder": "məs: Sarı" },
        { "key": "Növ", "placeholder": "məs: Qida saxlama qabı" },
        { "key": "Əşya sayı", "placeholder": "məs: 8" },
        { "key": "Material", "placeholder": "məs: Plastik" },
        { "key": "Ölçülər", "placeholder": "məs: 22.5 × 22.5 × 19.5 sm" },
        { "key": "Xüsusiyyətlər", "placeholder": "məs: Qapaqlı" },
        { "key": "Həcm", "placeholder": "məs: 0.5 lt; 1.2 lt" }
      ]
    }
  ]
},
{
  "category": "Epilyatorlar",
  "aliases": ["Fotoepilyatorlar"],
  "rows": 8,
  "keys": [
    "Brend",
    "Növ",
    "Rəng",
    "Akkumulyatorun həcmi",
    "Enerjiyığma müddəti",
    "Təyinat",
    "Epilyasiya növü",
    "Başlıqların sayı",
    "Su ilə yuma",
    "Zəmanət",
    "Elektrik təchizatı sistemi",
    "Masaj",
    "Sürətlərin sayı",
    "Təsir sahəsi",
    "Resurs (flaşların sayı)",
    "Maksimal işləmə müddəti"
  ],
  "title": "Epilyator — xüsusiyyətlər",
  "groups": [
    {
      "title": "Ətraflı məlumat",
      "fields": [
        { "key": "Növ", "placeholder": "məs: Fotoepilyator" },
        { "key": "Rəng", "placeholder": "məs: Ağ" },
        { "key": "Akkumulyatorun həcmi", "placeholder": "məs: 1000 mAh" },
        { "key": "Enerjiyığma müddəti", "placeholder": "məs: 2 saat" },
        { "key": "Təyinat", "placeholder": "məs: Bədən və üz üçün" },
        { "key": "Epilyasiya növü", "placeholder": "məs: Quru" },
        { "key": "Başlıqların sayı", "placeholder": "məs: 4" },
        { "key": "Su ilə yuma", "type": "boolean" },
        { "key": "Zəmanət", "placeholder": "məs: 24 ay" },
        { "key": "Elektrik təchizatı sistemi", "placeholder": "məs: Cərəyan" },
        { "key": "Masaj", "type": "boolean" },
        { "key": "Sürətlərin sayı", "placeholder": "məs: 5" },
        { "key": "Təsir sahəsi", "placeholder": "məs: 3 sm²" },
        { "key": "Resurs (flaşların sayı)", "placeholder": "məs: 400000" },
        { "key": "Maksimal işləmə müddəti", "placeholder": "məs: 60 dəq" }
      ]
    }
  ]
}
];
function applianceSpecification(item) {
 const category=String(item.subcategory || item.category || '').trim().toLocaleLowerCase('az');
 return APPLIANCE_SPEC_SCHEMAS.find(schema=>[schema.category, ...(schema.aliases || [])].some(name=>name.toLocaleLowerCase('az')===category)) || null;
}
function applianceSpecEntries(item) {
 const schema=applianceSpecification(item); if(!schema) return [];
 const specs=item.specs && typeof item.specs==='object' && !Array.isArray(item.specs) ? item.specs : {};
 return schema.keys.map(key=>{const value=key==='Brend' ? (item.brand || specs[key]) : specs[key]; return [key,value!==null && value!==undefined && String(value).trim() ? value : '-'];});
}


