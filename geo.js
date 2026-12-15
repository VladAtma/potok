const GEO = (function() {
  const CITIES = {
    "Москва": {lat:55.7558,lon:37.6173,tz:"Europe/Moscow",aliases:[],country:"Россия"},
    "Санкт-Петербург": {lat:59.9343,lon:30.3351,tz:"Europe/Moscow",aliases:["Ленинград","Петроград","Питер","СПб"],country:"Россия"},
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
    "Лунинец": {lat:52.2470,lon:26.8060,tz:"Europe/Minsk",aliases:[],country:"Беларусь"}
  };

  // Расширенная история часовых поясов (все переходы РФ/РБ)
  const TZ_HISTORY = {
    "Europe/Moscow":[{until:1930,offset:2},{until:1981,offset:3},{until:1991,offset:3,dst:true},{until:2011,offset:3,dst:true},{until:2014,offset:4},{until:Infinity,offset:3}],
    "Europe/Minsk":[{until:1930,offset:2},{until:1991,offset:3},{until:2011,offset:3,dst:true},{until:Infinity,offset:3}],
    "Asia/Yekaterinburg":[{until:1930,offset:4},{until:1981,offset:5},{until:1991,offset:5,dst:true},{until:2011,offset:5,dst:true},{until:2014,offset:6},{until:Infinity,offset:5}],
    "Asia/Novosibirsk":[{until:1930,offset:5},{until:1981,offset:6},{until:1991,offset:6,dst:true},{until:2011,offset:6,dst:true},{until:2014,offset:7},{until:2016,offset:6},{until:Infinity,offset:7}],
    "Asia/Omsk":[{until:1930,offset:5},{until:1981,offset:6},{until:1991,offset:6,dst:true},{until:2011,offset:6,dst:true},{until:2014,offset:7},{until:2016,offset:6},{until:Infinity,offset:6}],
    "Asia/Krasnoyarsk":[{until:1930,offset:6},{until:1981,offset:7},{until:1991,offset:7,dst:true},{until:2011,offset:7,dst:true},{until:2014,offset:8},{until:Infinity,offset:7}],
    "Asia/Irkutsk":[{until:1930,offset:7},{until:1981,offset:8},{until:1991,offset:8,dst:true},{until:2011,offset:8,dst:true},{until:2014,offset:9},{until:Infinity,offset:8}],
    "Asia/Yakutsk":[{until:1930,offset:8},{until:1981,offset:9},{until:1991,offset:9,dst:true},{until:2011,offset:9,dst:true},{until:2014,offset:10},{until:Infinity,offset:9}],
    "Asia/Vladivostok":[{until:1930,offset:9},{until:1981,offset:10},{until:1991,offset:10,dst:true},{until:2011,offset:10,dst:true},{until:2014,offset:11},{until:Infinity,offset:10}],
    "Asia/Kamchatka":[{until:1930,offset:11},{until:1981,offset:12},{until:1991,offset:12,dst:true},{until:2011,offset:12,dst:true},{until:2014,offset:12},{until:Infinity,offset:12}],
    "Europe/Samara":[{until:1930,offset:3},{until:1981,offset:4},{until:1991,offset:4,dst:true},{until:2010,offset:4,dst:true},{until:2011,offset:4},{until:2014,offset:4},{until:Infinity,offset:4}],
    "Europe/Volgograd":[{until:1930,offset:2},{until:1981,offset:3},{until:1991,offset:3,dst:true},{until:2011,offset:3,dst:true},{until:2014,offset:4},{until:2018,offset:3},{until:Infinity,offset:4}],
    "Europe/Kaliningrad":[{until:1930,offset:1},{until:1981,offset:2},{until:1991,offset:2,dst:true},{until:2011,offset:2,dst:true},{until:2014,offset:3},{until:Infinity,offset:2}],
    "Asia/Barnaul":[{until:1930,offset:5},{until:1981,offset:6},{until:1991,offset:6,dst:true},{until:2011,offset:6,dst:true},{until:2014,offset:7},{until:2016,offset:6},{until:Infinity,offset:7}],
    "Asia/Tomsk":[{until:1930,offset:5},{until:1981,offset:6},{until:1991,offset:6,dst:true},{until:2011,offset:6,dst:true},{until:2014,offset:7},{until:2016,offset:6},{until:Infinity,offset:7}],
    "Asia/Novokuznetsk":[{until:1930,offset:5},{until:1981,offset:6},{until:1991,offset:6,dst:true},{until:2011,offset:6,dst:true},{until:2014,offset:7},{until:2016,offset:6},{until:Infinity,offset:7}],
    "Europe/Saratov":[{until:1930,offset:3},{until:1981,offset:4},{until:1991,offset:4,dst:true},{until:2011,offset:4,dst:true},{until:2014,offset:4},{until:2016,offset:3},{until:Infinity,offset:4}],
    "Europe/Ulyanovsk":[{until:1930,offset:3},{until:1981,offset:4},{until:1991,offset:4,dst:true},{until:2011,offset:4,dst:true},{until:2014,offset:4},{until:2016,offset:3},{until:Infinity,offset:4}],
    "Europe/Astrakhan":[{until:1930,offset:3},{until:1981,offset:4},{until:1991,offset:4,dst:true},{until:2011,offset:4,dst:true},{until:2014,offset:4},{until:2016,offset:3},{until:Infinity,offset:4}],
    "Europe/Kirov":[{until:1930,offset:3},{until:1981,offset:4},{until:1991,offset:4,dst:true},{until:2011,offset:4,dst:true},{until:2014,offset:4},{until:2016,offset:3},{until:Infinity,offset:3}],
    "Asia/Chita":[{until:1930,offset:7},{until:1981,offset:8},{until:1991,offset:8,dst:true},{until:2011,offset:8,dst:true},{until:2014,offset:9},{until:2016,offset:8},{until:Infinity,offset:9}],
    "Asia/Sakhalin":[{until:1930,offset:9},{until:1981,offset:10},{until:1991,offset:10,dst:true},{until:2011,offset:10,dst:true},{until:2014,offset:11},{until:Infinity,offset:11}],
    "Europe/Simferopol":[{until:1930,offset:2},{until:1981,offset:3},{until:1991,offset:3,dst:true},{until:2011,offset:3,dst:true},{until:2014,offset:4},{until:Infinity,offset:3}],
    "Asia/Magadan":[{until:1930,offset:10},{until:1981,offset:11},{until:1991,offset:11,dst:true},{until:2011,offset:11,dst:true},{until:2014,offset:12},{until:2016,offset:10},{until:Infinity,offset:11}],
    "Asia/Anadyr":[{until:1930,offset:11},{until:1981,offset:12},{until:1991,offset:12,dst:true},{until:2011,offset:12,dst:true},{until:2014,offset:12},{until:Infinity,offset:12}]
  };

  function getDSTStart(y){const d=new Date(y,2,31);while(d.getDay()!==0)d.setDate(d.getDate()-1);return d;}
  function getDSTEnd(y){const d=new Date(y,9,31);while(d.getDay()!==0)d.setDate(d.getDate()-1);return d;}

  function getOffset(tz,year,month,day){
    const h=TZ_HISTORY[tz];
    if(!h) return 3;
    for(let e of h){
      if(year<e.until){
        let dst=false;
        if(e.dst){const cur=new Date(year,month-1,day);dst=cur>=getDSTStart(year)&&cur<getDSTEnd(year);}
        return e.offset+(dst?1:0);
      }
    }
    return 3;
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

  function searchCities(query, limit){
    limit = limit || 10;
    const q = query.toLowerCase().replace('ё','е').trim();
    if(!q) return [];
    const all = getAllCities();
    const starts = all.filter(c => {
      const nameNorm = c.name.toLowerCase().replace('ё','е');
      const aliasNorm = (c.aliases||[]).map(a=>a.toLowerCase().replace('ё','е'));
      return nameNorm.startsWith(q) || aliasNorm.some(a=>a.startsWith(q));
    });
    if(starts.length >= limit) return starts.slice(0, limit);
    const contains = all.filter(c => {
      const nameNorm = c.name.toLowerCase().replace('ё','е');
      return nameNorm.includes(q) && !starts.includes(c);
    });
    return [...starts, ...contains].slice(0, limit);
  }

  function find(query){
    const results = searchCities(query, 1);
    return results.length ? results[0] : null;
  }

  return {CITIES, TZ_HISTORY, getOffset, getAllCities, searchCities, find};
})();
