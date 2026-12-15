import { modelImages } from './modelImages'

// Ders sayfalarında kullanılan gerçek fotoğraflar.
// Kaynak: Wikimedia Commons. Dosyalar public/images/lessons/ altında yerelleştirildi.
const base = 'https://commons.wikimedia.org/wiki/File:'

export const lessonPhotos = {
  'engine-bay': {
    src: '/images/lessons/engine-bay.jpg',
    page: `${base}Volkswagen_2.0_engine.jpg`,
    alt: 'Açık kaputun altında benzinli motor bölmesi',
  },
  'engine-block': {
    src: '/images/lessons/engine-block.jpg',
    page: `${base}SUBARU_EJ20_WRC_Cylinder_block_01.jpg`,
    alt: 'Tezgah üzerinde sökülmüş silindir blokları',
  },
  'engine-cutaway': {
    src: '/images/lessons/engine-cutaway.jpg',
    page: `${base}Ottomotor_AV-1790-5_B_(Schnittmodell).JPG`,
    alt: 'Kesiti açılmış motor modeli',
  },
  'engine-diesel': {
    src: '/images/lessons/engine-diesel.jpg',
    page: `${base}Nekaf_diesel_engine_close_up_01.jpg`,
    alt: 'Dizel motor yakın çekim',
  },
  'engine-hybrid': {
    src: '/images/lessons/engine-hybrid.jpg',
    page: `${base}The_engine_room_of_Toyota_RAV4_Hybrid_(5th-gen).jpg`,
    alt: 'Hibrit aracın motor bölmesi',
  },
  'ev-charging': {
    src: '/images/lessons/ev-charging.jpg',
    page: `${base}Electric_car_charging_station,_Batman_(Turkey).jpg`,
    alt: 'Türkiye’de bir elektrikli araç şarj istasyonu',
  },
  'crash-test': {
    src: '/images/lessons/crash-test.jpg',
    page: `${base}Fiat_500_Crash_Test_(Torino_Museo_Nazionale_Automobile_).jpg`,
    alt: 'Çarpışma testi sonrası deforme olmuş otomobil',
  },
  airbag: {
    src: '/images/lessons/airbag.jpg',
    page: `${base}Car_crash_nobody_hurt_airbags_deployed.jpg`,
    alt: 'Kazada açılmış hava yastıkları',
  },
  suspension: {
    src: '/images/lessons/suspension.jpg',
    page: `${base}Volkswagen_ID.3_rear_wheels_suspension_electric_car_chassis_DSC_0058_(52147950291).jpg`,
    alt: 'Şasi üzerinde arka süspansiyon ve elektrik motoru',
  },
  'brake-disc': {
    src: '/images/lessons/brake-disc.jpg',
    page: `${base}Porsche-Scheibenbremse_rechts_vorne,_4.jpeg`,
    alt: 'Jant arkasında disk fren ve kırmızı kaliper',
  },
  'jump-start': {
    src: '/images/lessons/jump-start.jpg',
    page: `${base}NOCO_12-Volt_Car_Battery_Clips_-_Car_Jumper_Cable_(42059511091).jpg`,
    alt: 'Akü takviye kabloları ve maşaları',
  },
  workshop: {
    src: '/images/lessons/workshop.jpg',
    page: `${base}Workshop-overview.jpg`,
    alt: 'Serviste lift üzerinde bakım yapılan araçlar',
  },
  dashboard: {
    src: '/images/lessons/dashboard.jpg',
    page: `${base}Instrument_Cluster,_Porsche_Cayman_S_(US)_-_Flickr_-_skinnylawyer.jpg`,
    alt: 'Otomobil gösterge paneli ve kadranlar',
  },
  'tire-tread': {
    src: '/images/lessons/tire-tread.jpg',
    page: `${base}Close_view_of_worn_tire_showing_tread_patterns_and_dirt_in_a_garage_setting.jpg`,
    alt: 'Aşınmış lastik dişleri yakın çekim',
  },
  highway: {
    src: '/images/lessons/highway.jpg',
    page: `${base}Motorway_O-4_Ataşehir_(2).jpg`,
    alt: 'İstanbul O-4 otoyolunda yoğun trafik',
  },
  cpr: {
    src: '/images/lessons/cpr.jpg',
    page: `${base}CPR,_First_Aid_and_AED.jpg`,
    alt: 'İlk yardım eğitiminde temel yaşam desteği uygulaması',
  },
  'fiat-500': {
    src: '/images/lessons/fiat-500.jpg',
    page: `${base}2019_Fiat_500_Easy,_Front_Left,_04-18-2021.jpg`,
    alt: 'Fiat 500, A segmenti şehir otomobili',
  },
  'bmw-5': {
    src: '/images/lessons/bmw-5.jpg',
    page: `${base}BMW_5-Series_(G60)_530i_xDrive_(2024)_(53799155730).jpg`,
    alt: 'BMW 5 Serisi, E segmenti otomobil',
  },
  'mercedes-s': {
    src: '/images/lessons/mercedes-s.jpg',
    page: `${base}Mercedes-Benz_W223_S_500_4MATIC_Black_(1).jpg`,
    alt: 'Mercedes-Benz S Serisi, F segmenti lüks otomobil',
  },
}

const lessonPhotoAliases = {
  'engine-oil': 'engine-bay',
  'used-car': 'workshop',
}

export function getLessonPhoto(key) {
  if (!key) return null
  if (key.startsWith('model:')) {
    const image = modelImages[key.slice(6)]
    if (!image) return null
    return { src: image.src, page: image.page }
  }
  const resolved = lessonPhotos[key] || lessonPhotos[lessonPhotoAliases[key]]
  return resolved || null
}

// Her dersin sayfa başlığındaki kapak fotoğrafı.
export const lessonHeroes = {
  'temel-mekanik': 'engine-bay',
  'nasil-calisir': 'engine-block',
  'motor-tipleri': 'engine-hybrid',
  'kasa-tipleri': 'model:audi-a4-avant',
  segmentler: 'bmw-5',
  'gosterge-paneli': 'dashboard',
  guvenlik: 'crash-test',
  'surus-dinamigi': 'suspension',
  'lastik-bakim': 'tire-tread',
  'yolda-kalirsan': 'jump-start',
  'ikinci-el': 'workshop',
  'trafik-ilk-yardim': 'highway',
}

export const enginePhotos = {
  benzin: 'engine-bay',
  dizel: 'engine-diesel',
  elektrik: 'ev-charging',
  hibrit: 'engine-hybrid',
  lpg: 'workshop',
}

export const segmentPhotos = {
  a: 'fiat-500',
  b: 'model:renault-clio',
  c: 'model:toyota-corolla-sedan',
  d: 'model:volkswagen-passat',
  e: 'bmw-5',
  f: 'mercedes-s',
  'b-suv': 'model:dacia-duster',
  'c-suv': 'model:nissan-qashqai',
}
