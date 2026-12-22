const GEO = (function() {
const CITIES = {
"Москва": {lat:55.7558,lon:37.6173,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Санкт-Петербург": {lat:59.9343,lon:30.3351,tz:"Europe/Moscow",aliases:["Ленинград","Петроград","Питер","СПб"],country:"Россия"},
"Коломна": {lat:55.0925,lon:38.7706,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Серпухов": {lat:54.9157,lon:37.4111,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Дмитров": {lat:56.3464,lon:37.5194,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Клин": {lat:56.3306,lon:36.7286,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Егорьевск": {lat:55.3800,lon:39.0336,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Орехово-Зуево": {lat:55.8067,lon:38.9617,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Ногинск": {lat:55.8672,lon:38.4411,tz:"Europe/Moscow",aliases:["Богородск"],country:"Россия"},
"Пушкино": {lat:56.0111,lon:37.8550,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Сергиев Посад": {lat:56.3000,lon:38.1333,tz:"Europe/Moscow",aliases:["Загорск"],country:"Россия"},
"Одинцово": {lat:55.6794,lon:37.2811,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Красногорск": {lat:55.8333,lon:37.3333,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Долгопрудный": {lat:55.9333,lon:37.5167,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Реутов": {lat:55.7583,lon:37.8617,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Жуковский": {lat:55.5950,lon:38.1200,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Раменское": {lat:55.5667,lon:38.2333,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Щёлково": {lat:55.9167,lon:38.0333,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Фрязино": {lat:55.9600,lon:38.0500,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Ивантеевка": {lat:55.9700,lon:37.9200,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Зеленоград": {lat:55.9833,lon:37.1833,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Троицк": {lat:55.4833,lon:37.3000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Чехов": {lat:55.1500,lon:37.4667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Домодедово": {lat:55.4333,lon:37.7667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Видное": {lat:55.5500,lon:37.7000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Лыткарино": {lat:55.5833,lon:37.9000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Дзержинский": {lat:55.6267,lon:37.8433,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Котельники": {lat:55.6667,lon:37.8667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Лобня": {lat:56.0167,lon:37.4667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Дубна": {lat:56.7333,lon:37.1667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Кимры": {lat:56.8667,lon:37.3500,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Калязин": {lat:57.2500,lon:37.7833,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Углич": {lat:57.5272,lon:38.3175,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Переславль-Залесский": {lat:56.7333,lon:38.8500,tz:"Europe/Moscow",aliases:["Переславль"],country:"Россия"},
"Ростов": {lat:57.1833,lon:39.4167,tz:"Europe/Moscow",aliases:["Ростов Великий"],country:"Россия"},
"Суздаль": {lat:56.4272,lon:40.4522,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Муром": {lat:55.5750,lon:42.0500,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Ковров": {lat:56.3611,lon:41.3194,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Гусь-Хрустальный": {lat:55.6167,lon:40.6500,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Вязники": {lat:56.2500,lon:42.1667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Александров": {lat:56.3944,lon:38.7167,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Киржач": {lat:56.1500,lon:38.8667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Покров": {lat:55.9167,lon:39.1667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Петушки": {lat:55.9333,lon:39.4500,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Собинка": {lat:56.0000,lon:39.8000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Юрьев-Польский": {lat:56.5000,lon:39.6667,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Кольчугино": {lat:56.3333,lon:39.4000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Струнино": {lat:56.3833,lon:38.5833,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Карабаново": {lat:56.3167,lon:38.7000,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Псков": {lat:57.8136,lon:28.3496,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Новосибирск": {lat:55.0084,lon:82.9357,tz:"Asia/Novosibirsk",aliases:[],country:"Россия"},
"Екатеринбург": {lat:56.8389,lon:60.6057,tz:"Asia/Yekaterinburg",aliases:["Свердловск"],country:"Россия"},
"Казань": {lat:55.7887,lon:49.1221,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Нижний Новгород": {lat:56.2965,lon:43.9361,tz:"Europe/Moscow",aliases:["Горький"],country:"Россия"},
"Челябинск": {lat:55.1644,lon:61.4368,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Самара": {lat:53.1959,lon:50.1002,tz:"Europe/Samara",aliases:["Куйбышев"],country:"Россия"},
"Омск": {lat:54.9885,lon:73.3242,tz:"Asia/Omsk",aliases:[],country:"Россия"},
"Ростов-на-Дону": {lat:47.2357,lon:39.7015,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Уфа": {lat:54.7388,lon:55.9721,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Красноярск": {lat:56.0153,lon:92.8932,tz:"Asia/Krasnoyarsk",aliases:[],country:"Россия"},
"Воронеж": {lat:51.6720,lon:39.1843,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Пермь": {lat:58.0105,lon:56.2502,tz:"Asia/Yekaterinburg",aliases:["Молотов"],country:"Россия"},
"Волгоград": {lat:48.7080,lon:44.5133,tz:"Europe/Volgograd",aliases:["Сталинград","Царицын"],country:"Россия"},
"Краснодар": {lat:45.0355,lon:38.9753,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Саратов": {lat:51.5336,lon:46.0343,tz:"Europe/Saratov",aliases:[],country:"Россия"},
"Тюмень": {lat:57.1522,lon:65.5272,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Тольятти": {lat:53.5078,lon:49.4204,tz:"Europe/Samara",aliases:[],country:"Россия"},
"Ижевск": {lat:56.8527,lon:53.2115,tz:"Europe/Samara",aliases:["Устинов"],country:"Россия"},
"Барнаул": {lat:53.3548,lon:83.7698,tz:"Asia/Barnaul",aliases:[],country:"Россия"},
"Ульяновск": {lat:54.3282,lon:48.3866,tz:"Europe/Ulyanovsk",aliases:["Симбирск"],country:"Россия"},
"Иркутск": {lat:52.2870,lon:104.3050,tz:"Asia/Irkutsk",aliases:[],country:"Россия"},
"Хабаровск": {lat:48.4802,lon:135.0719,tz:"Asia/Vladivostok",aliases:[],country:"Россия"},
"Махачкала": {lat:42.9849,lon:47.5047,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Ярославль": {lat:57.6261,lon:39.8845,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Владивосток": {lat:43.1155,lon:131.8855,tz:"Asia/Vladivostok",aliases:[],country:"Россия"},
"Оренбург": {lat:51.7682,lon:55.0970,tz:"Asia/Yekaterinburg",aliases:["Чкалов"],country:"Россия"},
"Томск": {lat:56.4846,lon:84.9476,tz:"Asia/Tomsk",aliases:[],country:"Россия"},
"Кемерово": {lat:55.3547,lon:86.0873,tz:"Asia/Novokuznetsk",aliases:[],country:"Россия"},
"Новокузнецк": {lat:53.7557,lon:87.1099,tz:"Asia/Novokuznetsk",aliases:["Сталинск"],country:"Россия"},
"Рязань": {lat:54.6269,lon:39.6916,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Астрахань": {lat:46.3497,lon:48.0408,tz:"Europe/Astrakhan",aliases:[],country:"Россия"},
"Набережные Челны": {lat:55.7436,lon:52.3958,tz:"Europe/Moscow",aliases:["Брежнев"],country:"Россия"},
"Пенза": {lat:53.1951,lon:45.0183,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Липецк": {lat:52.6031,lon:39.5708,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Киров": {lat:58.6036,lon:49.6680,tz:"Europe/Kirov",aliases:["Вятка"],country:"Россия"},
"Чебоксары": {lat:56.1439,lon:47.2489,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Тула": {lat:54.1930,lon:37.6176,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Калининград": {lat:54.7104,lon:20.4522,tz:"Europe/Kaliningrad",aliases:["Кёнигсберг"],country:"Россия"},
"Курск": {lat:51.7304,lon:36.1926,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Улан-Удэ": {lat:51.8335,lon:107.5841,tz:"Asia/Irkutsk",aliases:[],country:"Россия"},
"Ставрополь": {lat:45.0445,lon:41.9691,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Сочи": {lat:43.5855,lon:39.7231,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Тверь": {lat:56.8587,lon:35.9176,tz:"Europe/Moscow",aliases:["Калинин"],country:"Россия"},
"Магнитогорск": {lat:53.4072,lon:59.0562,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Иваново": {lat:57.0004,lon:40.9739,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Брянск": {lat:53.2434,lon:34.3642,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Белгород": {lat:50.5954,lon:36.5873,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Сургут": {lat:61.2540,lon:73.3962,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Владимир": {lat:56.1290,lon:40.4070,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Чита": {lat:52.0339,lon:113.5010,tz:"Asia/Chita",aliases:[],country:"Россия"},
"Архангельск": {lat:64.5393,lon:40.5169,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Нижний Тагил": {lat:57.9101,lon:59.9813,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Калуга": {lat:54.5138,lon:36.2612,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Смоленск": {lat:54.7826,lon:32.0453,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Якутск": {lat:62.0355,lon:129.6755,tz:"Asia/Yakutsk",aliases:[],country:"Россия"},
"Череповец": {lat:59.1374,lon:37.9090,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Курган": {lat:55.4410,lon:65.3411,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Вологда": {lat:59.2205,lon:39.8915,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Орёл": {lat:52.9703,lon:36.0635,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Владикавказ": {lat:43.0245,lon:44.6817,tz:"Europe/Moscow",aliases:["Орджоникидзе"],country:"Россия"},
"Мурманск": {lat:68.9585,lon:33.0827,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Саранск": {lat:54.1874,lon:45.1839,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Тамбов": {lat:52.7212,lon:41.4523,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Грозный": {lat:43.3180,lon:45.6949,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Стерлитамак": {lat:53.6300,lon:55.9500,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Петрозаводск": {lat:61.7849,lon:34.3469,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Кострома": {lat:57.7677,lon:40.9269,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Нижневартовск": {lat:60.9344,lon:76.5531,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Новороссийск": {lat:44.7239,lon:37.7708,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Йошкар-Ола": {lat:56.6344,lon:47.8999,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Таганрог": {lat:47.2362,lon:38.8969,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Комсомольск-на-Амуре": {lat:50.5499,lon:137.0079,tz:"Asia/Vladivostok",aliases:[],country:"Россия"},
"Сыктывкар": {lat:61.6688,lon:50.8358,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Нальчик": {lat:43.4846,lon:43.6071,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Орск": {lat:51.2049,lon:58.5668,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Братск": {lat:56.1325,lon:101.6142,tz:"Asia/Irkutsk",aliases:[],country:"Россия"},
"Ангарск": {lat:52.5448,lon:103.8884,tz:"Asia/Irkutsk",aliases:[],country:"Россия"},
"Благовещенск": {lat:50.2796,lon:127.5405,tz:"Asia/Yakutsk",aliases:[],country:"Россия"},
"Старый Оскол": {lat:51.2967,lon:37.8417,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Великий Новгород": {lat:58.5256,lon:31.2742,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Южно-Сахалинск": {lat:46.9591,lon:142.7380,tz:"Asia/Sakhalin",aliases:[],country:"Россия"},
"Петропавловск-Камчатский": {lat:53.0370,lon:158.6559,tz:"Asia/Kamchatka",aliases:[],country:"Россия"},
"Магадан": {lat:59.5682,lon:150.8085,tz:"Asia/Magadan",aliases:[],country:"Россия"},
"Норильск": {lat:69.3558,lon:88.1893,tz:"Asia/Krasnoyarsk",aliases:[],country:"Россия"},
"Симферополь": {lat:44.9521,lon:34.1024,tz:"Europe/Simferopol",aliases:[],country:"Россия"},
"Севастополь": {lat:44.6167,lon:33.5254,tz:"Europe/Simferopol",aliases:[],country:"Россия"},
"Абакан": {lat:53.7156,lon:91.4292,tz:"Asia/Krasnoyarsk",aliases:[],country:"Россия"},
"Кызыл": {lat:51.7191,lon:94.4378,tz:"Asia/Krasnoyarsk",aliases:[],country:"Россия"},
"Горно-Алтайск": {lat:51.9581,lon:85.9603,tz:"Asia/Barnaul",aliases:[],country:"Россия"},
"Бийск": {lat:52.5393,lon:85.2142,tz:"Asia/Barnaul",aliases:[],country:"Россия"},
"Салехард": {lat:66.5299,lon:66.6019,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Ханты-Мансийск": {lat:61.0042,lon:69.0019,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Анадырь": {lat:64.7337,lon:177.5090,tz:"Asia/Anadyr",aliases:[],country:"Россия"},
"Элиста": {lat:46.3078,lon:44.2558,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Майкоп": {lat:44.6098,lon:40.1006,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Черкесск": {lat:44.2269,lon:42.0587,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Рыбинск": {lat:58.0446,lon:38.8423,tz:"Europe/Moscow",aliases:["Щербаков","Андропов"],country:"Россия"},
"Обнинск": {lat:55.0968,lon:36.6101,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Королёв": {lat:55.9142,lon:37.8255,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Подольск": {lat:55.4242,lon:37.5547,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Химки": {lat:55.8970,lon:37.4297,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Мытищи": {lat:55.9105,lon:37.7363,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Балашиха": {lat:55.7963,lon:37.9382,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Люберцы": {lat:55.6772,lon:37.8982,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Нижнекамск": {lat:55.6368,lon:51.8209,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Альметьевск": {lat:54.9014,lon:52.2971,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Каменск-Уральский": {lat:56.4144,lon:61.9334,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Златоуст": {lat:55.1717,lon:59.6725,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Миасс": {lat:55.0456,lon:60.1080,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Пятигорск": {lat:44.0486,lon:43.0594,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Кисловодск": {lat:43.9050,lon:42.7211,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Новый Уренгой": {lat:66.0833,lon:76.6333,tz:"Asia/Yekaterinburg",aliases:[],country:"Россия"},
"Ухта": {lat:63.5670,lon:53.6830,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Воркута": {lat:67.4975,lon:64.0600,tz:"Europe/Moscow",aliases:[],country:"Россия"},
"Находка": {lat:42.8167,lon:132.8731,tz:"Asia/Vladivostok",aliases:[],country:"Россия"},
"Уссурийск": {lat:43.7972,lon:131.9519,tz:"Asia/Vladivostok",aliases:[],country:"Россия"},
"Минск": {lat:53.9006,lon:27.5590,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Гомель": {lat:52.4345,lon:30.9754,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Могилёв": {lat:53.9007,lon:30.3314,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Витебск": {lat:55.1904,lon:30.2049,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Гродно": {lat:53.6694,lon:23.8131,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Брест": {lat:52.0976,lon:23.7341,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Бобруйск": {lat:53.1384,lon:29.2214,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Барановичи": {lat:53.1327,lon:26.0139,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Борисов": {lat:54.2279,lon:28.5050,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Пинск": {lat:52.1229,lon:26.0951,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Орша": {lat:54.5081,lon:30.4172,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Мозырь": {lat:52.0495,lon:29.2456,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Солигорск": {lat:52.7870,lon:27.5410,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Новополоцк": {lat:55.5316,lon:28.6586,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Лида": {lat:53.8833,lon:25.2997,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Молодечно": {lat:54.3105,lon:26.8485,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Полоцк": {lat:55.4879,lon:28.7856,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Жлобин": {lat:52.8927,lon:30.0240,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Светлогорск": {lat:52.6272,lon:29.7381,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Речица": {lat:52.3619,lon:30.3917,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Слуцк": {lat:53.0270,lon:27.5590,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Жодино": {lat:54.0985,lon:28.3355,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Кобрин": {lat:52.2130,lon:24.3560,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Слоним": {lat:53.0870,lon:25.3200,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Волковыск": {lat:53.1560,lon:24.4510,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Калинковичи": {lat:52.1280,lon:29.3250,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Осиповичи": {lat:53.3000,lon:28.6330,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Вилейка": {lat:54.4900,lon:26.9170,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Лунинец": {lat:52.2470,lon:26.8060,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Марьина Горка": {lat:53.5167,lon:28.1500,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Столбцы": {lat:53.4333,lon:26.8000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Дзержинск": {lat:53.7333,lon:27.1333,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Узда": {lat:53.4667,lon:27.8833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Червень": {lat:53.6833,lon:28.4833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Березино": {lat:53.8333,lon:29.4667,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Крупки": {lat:54.3167,lon:29.1000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Лепель": {lat:54.8833,lon:28.7000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Чашники": {lat:54.7500,lon:29.3667,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Сенно": {lat:54.4000,lon:29.7000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Толочин": {lat:54.2833,lon:30.3000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Дубровно": {lat:54.5667,lon:30.6833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Городок": {lat:55.4500,lon:29.9833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Лиозно": {lat:54.4333,lon:31.1000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Миоры": {lat:55.6333,lon:27.7167,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Глубокое": {lat:55.1333,lon:27.5000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Поставы": {lat:55.1167,lon:26.8500,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Докшицы": {lat:55.4667,lon:27.8000,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Ушачи": {lat:55.1000,lon:28.1833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Шумилино": {lat:55.2167,lon:30.0500,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Бешенковичи": {lat:54.8333,lon:30.1833,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Россоны": {lat:55.9167,lon:28.0167,tz:"Europe/Minsk",aliases:[],country:"Беларусь"},
"Верхнедвинск": {lat:55.8667,lon:27.9333,tz:"Europe/Minsk",aliases:[],country:"Беларусь"}
};

const _fmtCache = {};
function _fmt(tz){
if(!_fmtCache[tz]){
_fmtCache[tz] = new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',
year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
}
return _fmtCache[tz];
}

function _offsetAtUtc(tz, utcMs){
const parts = {};
_fmt(tz).formatToParts(new Date(utcMs)).forEach(function(p){ parts[p.type] = p.value; });
let h = +parts.hour; if(h === 24) h = 0;
const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, h, +parts.minute, +parts.second);
return Math.round((asUtc - Math.floor(utcMs/1000)*1000) / 60000);
}

const TZ_FALLBACK = {
"Europe/Moscow":3, "Europe/Minsk":3, "Europe/Simferopol":3, "Europe/Kirov":3, "Europe/Volgograd":3,
"Europe/Kaliningrad":2, "Europe/Samara":4, "Europe/Saratov":4, "Europe/Ulyanovsk":4, "Europe/Astrakhan":4,
"Asia/Yekaterinburg":5, "Asia/Omsk":6, "Asia/Novosibirsk":7, "Asia/Barnaul":7, "Asia/Tomsk":7, "Asia/Novokuznetsk":7,
"Asia/Krasnoyarsk":7, "Asia/Irkutsk":8, "Asia/Chita":9, "Asia/Yakutsk":9, "Asia/Vladivostok":10, "Asia/Sakhalin":11,
"Asia/Magadan":11, "Asia/Kamchatka":12, "Asia/Anadyr":12
};

function getOffset(tz, year, month, day, hh, mm){
if(hh === undefined) hh = 12;
if(mm === undefined) mm = 0;
try{
const local = Date.UTC(year, month-1, day, hh, mm);
let o = _offsetAtUtc(tz, local);
let o2 = _offsetAtUtc(tz, local - o*60000);
if(o2 !== o){ o = o2; o2 = _offsetAtUtc(tz, local - o*60000); }
return o2 / 60;
}catch(e){
return (tz in TZ_FALLBACK) ? TZ_FALLBACK[tz] : 3;
}
}

function getAllCities(){
const r=[];
for(let n in CITIES){
const c=CITIES[n];
r.push({name:n, ...c, displayName:n+(c.country?' — '+c.country:'')});
if(c.aliases){
c.aliases.forEach(a=>r.push({name:a, realName:n, ...c, displayName:a+' → '+n}));
}
}
return r.sort((a,b)=>a.name.localeCompare(b.name));
}

function norm(t){ return String(t).toLowerCase().replace(/ё/g,'е').trim(); }

function searchCities(query, limit){
limit = limit || 10;
const q = norm(query);
if(!q) return [];
const all = getAllCities();
const starts = all.filter(c => norm(c.name).startsWith(q));
if(starts.length >= limit) return starts.slice(0, limit);
const contains = all.filter(c => !starts.includes(c) && norm(c.name).includes(q));
return [...starts, ...contains].slice(0, limit);
}

function find(query){
const results = searchCities(query, 1);
return results.length ? results[0] : null;
}

return {CITIES, getOffset, getAllCities, searchCities, find};
})();
