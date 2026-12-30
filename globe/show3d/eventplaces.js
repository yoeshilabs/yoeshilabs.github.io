import{HOURS,YEAR}from"./eventhours.js";const LIST=`
Pacific/Kiritimati: Kiritimati 1.9 -157.4 2
Pacific/Tongatapu: Nuku'alofa -21.1 -175.2 2
Pacific/Apia: Apia -13.8 -171.8 2
Pacific/Auckland: Auckland -36.8 174.8 6; Wellington -41.3 174.8 4; Christchurch -43.5 172.6 4; ~Hamilton -37.8 175.3 3; ~Dunedin -45.9 170.5 2; ~Napier -39.5 176.9 2
Pacific/Fiji: Suva -18.1 178.4 3; ~Nadi -17.8 177.4 2
Pacific/Majuro: Majuro 7.1 171.4 2
Pacific/Noumea: Nouméa -22.3 166.5 2
Pacific/Guadalcanal: Honiara -9.4 160.0 2
Pacific/Efate: Port Vila -17.7 168.3 2
Asia/Kamchatka: ~Petropavlovsk 53.0 158.6 3
Asia/Vladivostok: Vladivostok 43.1 131.9 4; ~Khabarovsk 48.5 135.1 4; ~Komsomolsk 50.6 137.0 3
Asia/Magadan: ~Magadan 59.6 150.8 2
Asia/Yakutsk: Yakutsk 62.0 129.7 3; ~Blagoveshchensk 50.3 127.5 3; ~Chita 52.0 113.5 3
Australia/Sydney: Sydney -33.9 151.2 8; Melbourne -37.8 145.0 8; Canberra -35.3 149.1 4; Hobart -42.9 147.3 3; ~Newcastle -32.9 151.8 4; ~Wollongong -34.4 150.9 3; ~Albury -36.1 146.9 2; ~Dubbo -32.2 148.6 2; ~Coffs Harbour -30.3 153.1 2; ~Ballarat -37.6 143.9 2; ~Launceston -41.4 147.1 2
Australia/Brisbane: Brisbane -27.5 153.0 7; Cairns -16.9 145.8 3; ~Townsville -19.3 146.8 3; ~Rockhampton -23.4 150.5 2; ~Mackay -21.1 149.2 2; ~Toowoomba -27.6 151.9 3
Australia/Adelaide: Adelaide -34.9 138.6 6; ~Port Augusta -32.5 137.8 2; ~Mount Gambier -37.8 140.8 2
Australia/Eucla: Eucla -31.7 128.9 1
Australia/Darwin: Darwin -12.5 130.8 3; ~Alice Springs -23.7 133.9 2
Australia/Perth: Perth -31.9 115.9 7; ~Bunbury -33.3 115.6 2; ~Geraldton -28.8 114.6 2; ~Kalgoorlie -30.7 121.5 2; ~Broome -18.0 122.2 1; ~Karratha -20.7 116.8 2
Pacific/Port_Moresby: Port Moresby -9.4 147.2 3; ~Lae -6.7 147.0 2
Pacific/Guam: Hagåtña 13.5 144.7 2
Asia/Tokyo: Tokyo 35.7 139.7 10; Osaka 34.7 135.5 9; Sapporo 43.1 141.4 5; Fukuoka 33.6 130.4 6; ~Nagoya 35.2 136.9 8; ~Hiroshima 34.4 132.5 5; ~Sendai 38.3 140.9 5; ~Niigata 37.9 139.0 4; ~Kagoshima 31.6 130.6 4; ~Kanazawa 36.6 136.7 4; ~Takamatsu 34.3 134.0 4; ~Aomori 40.8 140.7 3; ~Morioka 39.7 141.2 3; ~Shizuoka 35.0 138.4 5; ~Okayama 34.7 133.9 5; Naha 26.2 127.7 3
Asia/Seoul: Seoul 37.6 127.0 9; Busan 35.2 129.1 7; ~Daegu 35.9 128.6 6; ~Daejeon 36.4 127.4 6; ~Gwangju 35.2 126.9 5; ~Gangneung 37.8 128.9 3
Asia/Pyongyang: Pyongyang 39.0 125.8 2
Asia/Shanghai: Shanghai 31.2 121.5 10; Beijing 39.9 116.4 10; Guangzhou 23.1 113.3 10; Chengdu 30.7 104.1 8; Xi'an 34.3 108.9 7; Ürümqi 43.8 87.6 4; Wuhan 30.6 114.3 8; ~Shenzhen 22.5 114.1 9; ~Chongqing 29.6 106.5 8; ~Tianjin 39.1 117.2 8; ~Nanjing 32.1 118.8 8; ~Hangzhou 30.3 120.2 8; ~Shenyang 41.8 123.4 7; Harbin 45.8 126.5 6; ~Changchun 43.9 125.3 6; ~Dalian 38.9 121.6 6; ~Qingdao 36.1 120.4 7; ~Jinan 36.7 117.0 7; ~Zhengzhou 34.7 113.7 8; ~Shijiazhuang 38.0 114.5 7; ~Taiyuan 37.9 112.5 6; ~Hefei 31.8 117.2 6; ~Changsha 28.2 112.9 7; ~Nanchang 28.7 115.9 6; ~Fuzhou 26.1 119.3 6; ~Xiamen 24.5 118.1 7; ~Wenzhou 28.0 120.7 6; Kunming 25.0 102.7 6; ~Guiyang 26.6 106.7 5; ~Nanning 22.8 108.3 5; ~Haikou 20.0 110.3 4; ~Lanzhou 36.1 103.8 5; ~Xining 36.6 101.8 3; ~Yinchuan 38.5 106.2 4; ~Hohhot 40.8 111.7 5; ~Baotou 40.7 109.8 4; Lhasa 29.7 91.1 2; ~Kashgar 39.5 76.0 3; ~Xuzhou 34.3 117.2 6; ~Linyi 35.1 118.4 6; ~Luoyang 34.6 112.5 6; ~Shantou 23.4 116.7 6; ~Korla 41.7 86.2 2; ~Jiuquan 39.7 98.5 2; ~Zhanjiang 21.3 110.4 4; ~Yichang 30.7 111.3 4; ~Qiqihar 47.3 123.9 4
Asia/Hong_Kong: Hong Kong 22.3 114.2 8
Asia/Taipei: Taipei 25.0 121.6 8; ~Kaohsiung 22.6 120.3 6; ~Taichung 24.1 120.7 6
Asia/Manila: Manila 14.6 121.0 8; Cebu 10.3 123.9 5; Davao 7.1 125.6 5; ~Baguio 16.4 120.6 3; ~Iloilo 10.7 122.6 3; ~Zamboanga 6.9 122.1 3; ~Naga 13.6 123.2 3; ~Tuguegarao 17.6 121.7 2; ~Cagayan de Oro 8.5 124.6 3
Asia/Singapore: Singapore 1.35 103.8 9
Asia/Kuala_Lumpur: Kuala Lumpur 3.1 101.7 8; ~Penang 5.4 100.3 5; ~Johor Bahru 1.5 103.7 5; ~Kuantan 3.8 103.3 3; ~Kota Bharu 6.1 102.2 3; ~Kota Kinabalu 6.0 116.1 3; ~Kuching 1.6 110.3 3; ~Miri 4.4 114.0 2
Asia/Makassar: Makassar -5.1 119.4 4; Denpasar -8.7 115.2 5; ~Manado 1.5 124.8 3; ~Mataram -8.6 116.1 3; ~Balikpapan -1.3 116.8 3; ~Kupang -10.2 123.6 2; ~Banjarmasin -3.3 114.6 3
Asia/Jakarta: Jakarta -6.2 106.8 9; Surabaya -7.3 112.7 7; ~Bandung -6.9 107.6 6; ~Semarang -7.0 110.4 6; ~Yogyakarta -7.8 110.4 5; ~Malang -8.0 112.6 4; ~Medan 3.6 98.7 5; ~Palembang -3.0 104.8 4; ~Padang -0.9 100.4 3; ~Pekanbaru 0.5 101.4 4; ~Pontianak 0.0 109.3 3; ~Banda Aceh 5.6 95.3 2; ~Bandar Lampung -5.4 105.3 4; ~Jambi -1.6 103.6 2
Asia/Jayapura: Jayapura -2.5 140.7 2; ~Ambon -3.7 128.2 2; ~Sorong -0.9 131.3 2
Asia/Bangkok: Bangkok 13.8 100.5 9; Chiang Mai 18.8 99.0 4; ~Khon Kaen 16.4 102.8 4; ~Nakhon Ratchasima 15.0 102.1 4; ~Hat Yai 7.0 100.5 4; ~Phuket 7.9 98.4 4; ~Udon Thani 17.4 102.8 3; ~Phitsanulok 16.8 100.3 3; ~Surat Thani 9.1 99.3 3; ~Ubon 15.2 104.9 3
Asia/Ho_Chi_Minh: Hanoi 21.0 105.8 8; Ho Chi Minh City 10.8 106.7 9; Da Nang 16.1 108.2 5; ~Hai Phong 20.9 106.7 6; ~Can Tho 10.0 105.8 5; ~Nha Trang 12.2 109.2 4; ~Vinh 18.7 105.7 4; ~Hue 16.5 107.6 3; ~Quy Nhon 13.8 109.2 3
Asia/Phnom_Penh: Phnom Penh 11.6 104.9 4
Asia/Vientiane: Vientiane 18.0 102.6 3; ~Savannakhet 16.6 104.8 2
Asia/Ulaanbaatar: Ulaanbaatar 47.9 106.9 4
Asia/Yangon: Yangon 16.8 96.2 5; Mandalay 22.0 96.1 4; ~Naypyidaw 19.8 96.1 3
Asia/Dhaka: Dhaka 23.8 90.4 8; Chittagong 22.4 91.8 6; ~Khulna 22.8 89.6 5; ~Sylhet 24.9 91.9 4; ~Rajshahi 24.4 88.6 4
Asia/Thimphu: Thimphu 27.5 89.6 2
Asia/Almaty: Almaty 43.2 76.9 5; Astana 51.2 71.4 5; ~Shymkent 42.3 69.6 4; ~Karaganda 49.8 73.1 4; ~Aktobe 50.3 57.2 3; ~Atyrau 47.1 51.9 3; ~Pavlodar 52.3 77.0 3
Asia/Bishkek: Bishkek 42.9 74.6 4; ~Osh 40.5 72.8 3
Asia/Omsk: Omsk 55.0 73.4 5
Asia/Novosibirsk: Novosibirsk 55.0 82.9 6; ~Tomsk 56.5 85.0 4; ~Barnaul 53.4 83.8 4; ~Novokuznetsk 53.8 87.1 4
Asia/Krasnoyarsk: Krasnoyarsk 56.0 92.9 5; ~Norilsk 69.3 88.2 2
Asia/Irkutsk: Irkutsk 52.3 104.3 5; ~Bratsk 56.2 101.6 3; ~Ulan-Ude 51.8 107.6 3
Asia/Kathmandu: Kathmandu 27.7 85.3 5; Pokhara 28.2 84.0 3; ~Biratnagar 26.5 87.3 3
Asia/Kolkata: Mumbai 19.1 72.9 10; Delhi 28.6 77.2 10; Kolkata 22.6 88.4 9; Chennai 13.1 80.3 8; Bengaluru 13.0 77.6 9; Hyderabad 17.4 78.5 8; ~Ahmedabad 23.0 72.6 8; ~Pune 18.5 73.9 7; ~Surat 21.2 72.8 7; ~Jaipur 26.9 75.8 7; ~Lucknow 26.8 80.9 7; ~Kanpur 26.4 80.3 6; ~Nagpur 21.1 79.1 6; ~Indore 22.7 75.9 6; ~Bhopal 23.3 77.4 5; ~Patna 25.6 85.1 6; ~Varanasi 25.3 83.0 5; ~Amritsar 31.6 74.9 5; ~Ludhiana 30.9 75.9 6; ~Chandigarh 30.7 76.8 5; ~Kochi 9.9 76.3 6; ~Thiruvananthapuram 8.5 76.9 5; ~Coimbatore 11.0 77.0 6; ~Madurai 9.9 78.1 5; ~Visakhapatnam 17.7 83.2 5; ~Vijayawada 16.5 80.6 5; ~Bhubaneswar 20.3 85.8 5; ~Ranchi 23.3 85.3 5; ~Raipur 21.3 81.6 5; Guwahati 26.1 91.7 4; ~Jodhpur 26.2 73.0 4; ~Rajkot 22.3 70.8 5; ~Goa 15.5 73.8 4; ~Mangaluru 12.9 74.8 4; ~Agra 27.2 78.0 5; ~Hubli 15.4 75.1 4; ~Aurangabad 19.9 75.3 5; ~Jabalpur 23.2 79.9 4; ~Bikaner 28.0 73.3 3; ~Allahabad 25.4 81.8 5; ~Siliguri 26.7 88.4 4; ~Tiruchirappalli 10.8 78.7 5; ~Solapur 17.7 75.9 4
Asia/Colombo: Colombo 6.9 79.9 6; ~Kandy 7.3 80.6 3; ~Jaffna 9.7 80.0 2; ~Galle 6.0 80.2 3
Asia/Karachi: Karachi 24.9 67.0 8; Lahore 31.5 74.3 8; Islamabad 33.7 73.1 6; ~Faisalabad 31.4 73.1 6; ~Multan 30.2 71.5 5; ~Peshawar 34.0 71.6 5; ~Hyderabad Sindh 25.4 68.4 5; ~Quetta 30.2 67.0 3; ~Sukkur 27.7 68.9 4
Asia/Tashkent: Tashkent 41.3 69.3 6; Samarkand 39.7 67.0 4; ~Bukhara 39.8 64.4 3; ~Namangan 41.0 71.7 4; ~Nukus 42.5 59.6 3
Asia/Dushanbe: Dushanbe 38.6 68.8 3
Asia/Ashgabat: Ashgabat 37.9 58.4 4; ~Mary 37.6 61.8 3
Indian/Maldives: Malé 4.2 73.5 2
Asia/Yekaterinburg: Yekaterinburg 56.8 60.6 6; ~Chelyabinsk 55.2 61.4 5; ~Perm 58.0 56.2 5; ~Ufa 54.7 56.0 5; ~Tyumen 57.2 65.5 5; ~Surgut 61.3 73.4 4; ~Orenburg 51.8 55.1 4
Asia/Kabul: Kabul 34.5 69.2 4; ~Herat 34.3 62.2 2; ~Kandahar 31.6 65.7 2; ~Mazar-i-Sharif 36.7 67.1 2
Asia/Dubai: Dubai 25.2 55.3 9; Abu Dhabi 24.5 54.4 7; ~Al Ain 24.2 55.8 5; ~Ras al-Khaimah 25.8 56.0 5
Asia/Muscat: Muscat 23.6 58.4 6; ~Salalah 17.0 54.1 3; ~Sohar 24.3 56.7 4; ~Nizwa 22.9 57.5 3
Asia/Tbilisi: Tbilisi 41.7 44.8 5; ~Batumi 41.6 41.6 3
Asia/Yerevan: Yerevan 40.2 44.5 5
Asia/Baku: Baku 40.4 49.9 6; ~Ganja 40.7 46.4 3
Indian/Mauritius: Port Louis -20.2 57.5 4
Indian/Reunion: ~Saint-Denis -20.9 55.5 3
Indian/Mahe: Victoria -4.6 55.5 2
Europe/Samara: Samara 53.2 50.1 6
Asia/Tehran: Tehran 35.7 51.4 9; Isfahan 32.7 51.7 6; Shiraz 29.6 52.5 5; ~Mashhad 36.3 59.6 6; ~Tabriz 38.1 46.3 5; ~Ahvaz 31.3 48.7 6; ~Kerman 30.3 57.1 4; ~Rasht 37.3 49.6 5; ~Bandar Abbas 27.2 56.3 4; ~Kermanshah 34.3 47.1 4; ~Yazd 31.9 54.4 4; ~Zahedan 29.5 60.9 3
Asia/Riyadh: Riyadh 24.7 46.7 8; Jeddah 21.5 39.2 7; ~Medina 24.5 39.6 5; ~Dammam 26.4 50.1 7; ~Buraidah 26.3 44.0 5; ~Tabuk 28.4 36.6 4; ~Abha 18.2 42.5 5; ~Hail 27.5 41.7 4; ~Jazan 16.9 42.6 4; ~Hofuf 25.4 49.6 5; ~Najran 17.5 44.1 3
Asia/Kuwait: Kuwait City 29.4 48.0 7
Asia/Qatar: Doha 25.3 51.5 7
Asia/Bahrain: Manama 26.2 50.6 6
Asia/Baghdad: Baghdad 33.3 44.4 7; Basra 30.5 47.8 6; ~Mosul 36.3 43.1 5; Erbil 36.2 44.0 5; ~Najaf 32.0 44.3 5; ~Kirkuk 35.5 44.4 4
Asia/Aden: Sana'a 15.4 44.2 3; Aden 12.8 45.0 3; ~Mukalla 14.5 49.1 2
Asia/Amman: Amman 31.9 35.9 6; ~Aqaba 29.5 35.0 3; ~Irbid 32.6 35.9 4
Asia/Damascus: Damascus 33.5 36.3 5; Aleppo 36.2 37.2 4; ~Homs 34.7 36.7 3; ~Latakia 35.5 35.8 3
Asia/Beirut: Beirut 33.9 35.5 5
Asia/Jerusalem: Tel Aviv 32.1 34.8 6; ~Haifa 32.8 35.0 4; ~Beersheba 31.3 34.8 4
Asia/Gaza: Gaza City 31.5 34.5 3
Europe/Istanbul: Istanbul 41.0 29.0 9; Ankara 39.9 32.9 7; Izmir 38.4 27.1 7; ~Antalya 36.9 30.7 5; ~Adana 37.0 35.3 6; ~Bursa 40.2 29.1 6; ~Konya 37.9 32.5 5; ~Gaziantep 37.1 37.4 5; ~Kayseri 38.7 35.5 4; ~Samsun 41.3 36.3 4; ~Trabzon 41.0 39.7 4; ~Diyarbakir 37.9 40.2 4; ~Erzurum 39.9 41.3 3; ~Eskisehir 39.8 30.5 4; ~Van 38.5 43.4 3
Europe/Moscow: Moscow 55.8 37.6 10; Saint Petersburg 59.9 30.3 8; ~Nizhny Novgorod 56.3 44.0 6; Kazan 55.8 49.1 6; ~Voronezh 51.7 39.2 5; ~Rostov 47.2 39.7 6; ~Krasnodar 45.0 39.0 5; ~Volgograd 48.7 44.5 5; ~Saratov 51.5 46.0 5; ~Yaroslavl 57.6 39.9 4; ~Tula 54.2 37.6 4; ~Smolensk 54.8 32.0 3; ~Murmansk 69.0 33.1 3; ~Arkhangelsk 64.5 40.5 3; ~Penza 53.2 45.0 4; ~Kirov 58.6 49.7 3; ~Vologda 59.2 39.9 3; ~Makhachkala 43.0 47.5 4; ~Bryansk 53.2 34.4 3; ~Petrozavodsk 61.8 34.3 3; ~Stavropol 45.0 42.0 4
Europe/Minsk: Minsk 53.9 27.6 6; ~Gomel 52.4 31.0 3; ~Brest 52.1 23.7 3; ~Vitebsk 55.2 30.2 3
Africa/Cairo: Cairo 30.0 31.2 10; Alexandria 31.2 29.9 7; ~Asyut 27.2 31.2 5; ~Luxor 25.7 32.6 5; Aswan 24.1 32.9 4; ~Minya 28.1 30.8 5; ~Qena 26.2 32.7 4; ~Sohag 26.6 31.7 5; ~Mansoura 31.0 31.4 7; ~Port Said 31.3 32.3 5; ~Suez 30.0 32.5 5; ~Beni Suef 29.1 31.1 5; ~Hurghada 27.3 33.8 3; ~Tanta 30.8 31.0 7
Africa/Khartoum: Khartoum 15.5 32.6 4; ~Port Sudan 19.6 37.2 2; ~Wad Madani 14.4 33.5 2
Africa/Addis_Ababa: Addis Ababa 9.0 38.7 5; ~Dire Dawa 9.6 41.9 2; ~Mekelle 13.5 39.5 2; ~Hawassa 7.1 38.5 2; ~Bahir Dar 11.6 37.4 2
Africa/Nairobi: Nairobi -1.3 36.8 6; Mombasa -4.0 39.7 4; ~Kisumu -0.1 34.8 3; ~Eldoret 0.5 35.3 2; ~Nakuru -0.3 36.1 3
Africa/Kampala: Kampala 0.3 32.6 4; ~Mbarara -0.6 30.7 2; ~Gulu 2.8 32.3 1
Africa/Dar_es_Salaam: Dar es Salaam -6.8 39.3 5; Zanzibar -6.2 39.2 3; ~Arusha -3.4 36.7 3; ~Mwanza -2.5 32.9 3; ~Dodoma -6.2 35.7 2; ~Mbeya -8.9 33.5 2
Africa/Mogadishu: Mogadishu 2.0 45.3 2; ~Hargeisa 9.6 44.1 2
Africa/Djibouti: Djibouti 11.6 43.1 3
Africa/Asmara: Asmara 15.3 38.9 2
Indian/Antananarivo: Antananarivo -18.9 47.5 3; ~Toamasina -18.1 49.4 2; ~Mahajanga -15.7 46.3 1; ~Toliara -23.4 43.7 1
Indian/Comoro: Moroni -11.7 43.3 1
Europe/Kyiv: Kyiv 50.5 30.5 6; Lviv 49.8 24.0 5; Odesa 46.5 30.7 5; ~Dnipro 48.5 35.0 5; ~Kharkiv 50.0 36.2 5; ~Vinnytsia 49.2 28.5 3; ~Poltava 49.6 34.6 3; ~Zaporizhzhia 47.8 35.1 4; ~Chernihiv 51.5 31.3 3
Europe/Bucharest: Bucharest 44.4 26.1 7; ~Cluj 46.8 23.6 4; ~Iasi 47.2 27.6 4; ~Timisoara 45.8 21.2 4; ~Constanta 44.2 28.6 4; ~Brasov 45.7 25.6 4; ~Craiova 44.3 23.8 4
Europe/Sofia: Sofia 42.7 23.3 6; ~Varna 43.2 27.9 4; ~Plovdiv 42.1 24.7 4
Europe/Athens: Athens 38.0 23.7 7; Thessaloniki 40.6 22.9 6; ~Heraklion 35.3 25.1 4; ~Patras 38.2 21.7 4; ~Larissa 39.6 22.4 4; ~Rhodes 36.4 28.2 3; ~Ioannina 39.7 20.9 3
Asia/Nicosia: Nicosia 35.2 33.4 4; ~Limassol 34.7 33.0 4
Europe/Helsinki: Helsinki 60.2 24.9 7; ~Tampere 61.5 23.8 5; ~Turku 60.5 22.3 5; ~Oulu 65.0 25.5 4; ~Rovaniemi 66.5 25.7 3; ~Kuopio 62.9 27.7 4; ~Vaasa 63.1 21.6 3; ~Jyväskylä 62.2 25.7 4
Europe/Tallinn: Tallinn 59.4 24.8 5; ~Tartu 58.4 26.7 3
Europe/Riga: Riga 56.9 24.1 5; ~Daugavpils 55.9 26.5 3
Europe/Vilnius: Vilnius 54.7 25.3 5; ~Kaunas 54.9 23.9 4; ~Klaipeda 55.7 21.1 3
Europe/Chisinau: Chișinău 47.0 28.9 4
Africa/Johannesburg: Johannesburg -26.2 28.0 9; Cape Town -33.9 18.4 7; Durban -29.9 31.0 7; ~Port Elizabeth -33.9 25.6 5; ~Bloemfontein -29.1 26.2 4; ~East London -33.0 27.9 4; ~Polokwane -23.9 29.5 4; ~Nelspruit -25.5 31.0 4; ~Kimberley -28.7 24.8 3; ~Upington -28.4 21.3 2; ~George -34.0 22.5 3; ~Rustenburg -25.7 27.2 5
Africa/Harare: Harare -17.8 31.0 4; ~Bulawayo -20.2 28.6 3
Africa/Lusaka: Lusaka -15.4 28.3 4; ~Ndola -13.0 28.6 4; ~Livingstone -17.8 25.9 2
Africa/Maputo: Maputo -25.9 32.6 4; ~Beira -19.8 34.9 2; ~Nampula -15.1 39.3 2
Africa/Gaborone: Gaborone -24.7 25.9 4; ~Francistown -21.2 27.5 2
Africa/Windhoek: Windhoek -22.6 17.1 3; ~Walvis Bay -22.9 14.5 2; ~Oshakati -17.8 15.7 2
Africa/Blantyre: Lilongwe -14.0 33.8 2; ~Blantyre -15.8 35.0 2
Africa/Kigali: Kigali -1.9 30.1 3
Africa/Bujumbura: ~Bujumbura -3.4 29.4 2
Africa/Lubumbashi: Lubumbashi -11.7 27.5 3; ~Kisangani 0.5 25.2 1; ~Goma -1.7 29.2 2; ~Kananga -5.9 22.4 1
Africa/Tripoli: Tripoli 32.9 13.2 6; Benghazi 32.1 20.1 5; ~Misrata 32.4 15.1 4; ~Sabha 27.0 14.4 3; ~Tobruk 32.1 24.0 3
Africa/Juba: ~Juba 4.9 31.6 1
Europe/Paris: Paris 48.9 2.4 10; Lyon 45.8 4.8 7; Marseille 43.3 5.4 7; ~Bordeaux 44.8 -0.6 6; ~Toulouse 43.6 1.4 6; ~Nantes 47.2 -1.6 6; ~Lille 50.6 3.1 7; ~Strasbourg 48.6 7.8 6; ~Nice 43.7 7.3 6; ~Rennes 48.1 -1.7 5; ~Montpellier 43.6 3.9 5; ~Dijon 47.3 5.0 4; ~Clermont-Ferrand 45.8 3.1 4; ~Brest F 48.4 -4.5 4; ~Rouen 49.4 1.1 5; ~Tours 47.4 0.7 4; ~Limoges 45.8 1.3 3; ~Grenoble 45.2 5.7 5; ~Reims 49.3 4.0 4; ~Ajaccio 41.9 8.7 3
Europe/Brussels: Brussels 50.9 4.4 8; ~Antwerp 51.2 4.4 7; ~Liège 50.6 5.6 6
Europe/Luxembourg: Luxembourg 49.6 6.1 5
Europe/Amsterdam: Amsterdam 52.4 4.9 8; ~Rotterdam 51.9 4.5 8; ~Eindhoven 51.4 5.5 6; ~Groningen 53.2 6.6 4
Europe/Berlin: Berlin 52.5 13.4 9; Hamburg 53.6 10.0 7; Munich 48.1 11.6 8; Cologne 50.9 7.0 8; ~Frankfurt 50.1 8.7 8; ~Stuttgart 48.8 9.2 7; ~Leipzig 51.3 12.4 6; ~Dresden 51.1 13.7 5; ~Hannover 52.4 9.7 6; ~Nuremberg 49.5 11.1 6; ~Bremen 53.1 8.8 5; ~Dortmund 51.5 7.5 8; ~Kassel 51.3 9.5 4; ~Rostock 54.1 12.1 4; ~Erfurt 51.0 11.0 4; ~Freiburg 48.0 7.8 4; ~Kiel 54.3 10.1 4; ~Regensburg 49.0 12.1 4
Europe/Zurich: Zurich 47.4 8.5 7; Geneva 46.2 6.1 6; ~Bern 46.9 7.4 5; ~Basel 47.6 7.6 5; ~Lugano 46.0 9.0 4
Europe/Vienna: Vienna 48.2 16.4 7; ~Graz 47.1 15.4 5; ~Salzburg 47.8 13.0 4; ~Innsbruck 47.3 11.4 4; ~Linz 48.3 14.3 4
Europe/Rome: Rome 41.9 12.5 8; Milan 45.5 9.2 9; Naples 40.9 14.3 8; Palermo 38.1 13.4 5; ~Turin 45.1 7.7 7; ~Bologna 44.5 11.3 7; ~Florence 43.8 11.3 6; ~Venice 45.4 12.3 6; ~Bari 41.1 16.9 6; ~Catania 37.5 15.1 5; ~Cagliari 39.2 9.1 4; ~Genoa 44.4 8.9 6; ~Verona 45.4 11.0 6; ~Pescara 42.5 14.2 5; ~Reggio 38.1 15.7 4; ~Lecce 40.4 18.2 4; ~Ancona 43.6 13.5 5; ~Sassari 40.7 8.6 3
Europe/Madrid: Madrid 40.4 -3.7 9; Barcelona 41.4 2.2 8; Seville 37.4 -6.0 6; ~Valencia 39.5 -0.4 7; ~Bilbao 43.3 -2.9 6; ~Zaragoza 41.7 -0.9 5; ~Málaga 36.7 -4.4 6; ~Murcia 38.0 -1.1 5; ~Alicante 38.3 -0.5 5; ~Vigo 42.2 -8.7 4; ~A Coruña 43.4 -8.4 4; ~Valladolid 41.7 -4.7 4; ~Granada 37.2 -3.6 5; ~Palma 39.6 2.7 5; ~Oviedo 43.4 -5.8 4; ~Salamanca 41.0 -5.7 3; ~Badajoz 38.9 -7.0 3; ~Albacete 39.0 -1.9 3; ~Córdoba 37.9 -4.8 4
Europe/Andorra: ~Andorra 42.5 1.5 3
Europe/Malta: Valletta 35.9 14.5 4
Europe/Copenhagen: Copenhagen 55.7 12.6 7; ~Aarhus 56.2 10.2 5; ~Aalborg 57.0 9.9 4; ~Odense 55.4 10.4 4; ~Esbjerg 55.5 8.5 3
Europe/Stockholm: Stockholm 59.3 18.1 7; Gothenburg 57.7 12.0 6; ~Malmö 55.6 13.0 5; ~Uppsala 59.9 17.6 4; ~Umeå 63.8 20.3 4; ~Luleå 65.6 22.2 3; ~Kiruna 67.9 20.2 2; ~Sundsvall 62.4 17.3 3; ~Örebro 59.3 15.2 4; ~Jönköping 57.8 14.2 4; ~Östersund 63.2 14.6 2; ~Gävle 60.7 17.1 3
Europe/Oslo: Oslo 59.9 10.8 7; Bergen 60.4 5.3 5; Tromsø 69.6 18.9 3; ~Trondheim 63.4 10.4 4; ~Stavanger 59.0 5.7 5; ~Bodø 67.3 14.4 3; ~Kristiansand 58.1 8.0 4; ~Ålesund 62.5 6.2 3; ~Lillehammer 61.1 10.5 3
Europe/Warsaw: Warsaw 52.2 21.0 8; Kraków 50.1 19.9 6; ~Gdańsk 54.4 18.6 6; ~Wrocław 51.1 17.0 6; ~Poznań 52.4 16.9 6; ~Łódź 51.8 19.5 6; ~Katowice 50.3 19.0 7; ~Lublin 51.2 22.6 4; ~Białystok 53.1 23.2 4; ~Szczecin 53.4 14.6 4; ~Rzeszów 50.0 22.0 4; ~Olsztyn 53.8 20.5 3
Europe/Prague: Prague 50.1 14.4 7; ~Brno 49.2 16.6 5; ~Ostrava 49.8 18.3 5; ~Plzeň 49.7 13.4 4
Europe/Bratislava: Bratislava 48.1 17.1 5; ~Košice 48.7 21.3 4; ~Žilina 49.2 18.7 3
Europe/Budapest: Budapest 47.5 19.0 7; ~Debrecen 47.5 21.6 4; ~Szeged 46.3 20.1 4; ~Pécs 46.1 18.2 3
Europe/Ljubljana: Ljubljana 46.1 14.5 4
Europe/Zagreb: Zagreb 45.8 16.0 5; ~Split 43.5 16.4 4; ~Rijeka 45.3 14.4 3
Europe/Sarajevo: Sarajevo 43.9 18.4 4; ~Banja Luka 44.8 17.2 3
Europe/Belgrade: Belgrade 44.8 20.5 6; ~Niš 43.3 21.9 4; ~Novi Sad 45.3 19.8 4; ~Pristina 42.7 21.2 4
Europe/Skopje: Skopje 42.0 21.4 4
Europe/Podgorica: Podgorica 42.4 19.3 3
Europe/Tirane: Tirana 41.3 19.8 4
Africa/Algiers: Algiers 36.8 3.1 7; Oran 35.7 -0.6 5; ~Constantine 36.4 6.6 5; ~Annaba 36.9 7.8 4; ~Sétif 36.2 5.4 5; ~Biskra 34.9 5.7 4; ~Ghardaïa 32.5 3.7 3; ~Hassi Messaoud 31.7 6.1 4; ~Tlemcen 34.9 -1.3 4; ~Béchar 31.6 -2.2 2; ~Tamanrasset 22.8 5.5 2; ~Djelfa 34.7 3.3 3
Africa/Tunis: Tunis 36.8 10.2 6; ~Sfax 34.7 10.8 5; ~Sousse 35.8 10.6 5; ~Gabès 33.9 10.1 3
Africa/Casablanca: Casablanca 33.6 -7.6 7; Marrakesh 31.6 -8.0 5; ~Rabat 34.0 -6.8 6; ~Fès 34.0 -5.0 5; ~Tangier 35.8 -5.8 5; ~Agadir 30.4 -9.6 5; ~Oujda 34.7 -1.9 4; ~Laâyoune 27.2 -13.2 2
Africa/Lagos: Lagos 6.5 3.4 8; Abuja 9.1 7.5 6; Kano 12.0 8.5 5; ~Ibadan 7.4 3.9 5; ~Port Harcourt 4.8 7.0 6; ~Benin City 6.3 5.6 5; ~Kaduna 10.5 7.4 4; ~Enugu 6.4 7.5 5; ~Jos 9.9 8.9 3; ~Maiduguri 11.8 13.2 2; ~Warri 5.5 5.7 5; ~Sokoto 13.1 5.2 2; ~Ilorin 8.5 4.6 4
Africa/Porto-Novo: Cotonou 6.4 2.4 4
Africa/Niamey: Niamey 13.5 2.1 2; ~Zinder 13.8 9.0 1
Africa/Ndjamena: N'Djamena 12.1 15.0 2
Africa/Douala: Douala 4.1 9.7 4; Yaoundé 3.9 11.5 4; ~Garoua 9.3 13.4 2; ~Bafoussam 5.5 10.4 2
Africa/Libreville: Libreville 0.4 9.5 4; ~Port-Gentil -0.7 8.8 3
Africa/Malabo: Malabo 3.8 8.8 3
Africa/Brazzaville: ~Pointe-Noire -4.8 11.9 4
Africa/Kinshasa: Kinshasa -4.3 15.3 5; ~Matadi -5.8 13.5 2; ~Mbandaka 0.0 18.3 1
Africa/Bangui: ~Bangui 4.4 18.6 1
Africa/Luanda: Luanda -8.8 13.2 6; ~Benguela -12.6 13.4 3; ~Huambo -12.8 15.7 3; ~Lubango -14.9 13.5 3
Europe/London: London 51.5 -0.1 10; Edinburgh 56.0 -3.2 6; Manchester 53.5 -2.2 8; Cardiff 51.5 -3.2 5; Belfast 54.6 -5.9 5; ~Birmingham 52.5 -1.9 8; ~Glasgow 55.9 -4.3 6; ~Leeds 53.8 -1.5 7; ~Liverpool 53.4 -3.0 7; ~Newcastle UK 55.0 -1.6 6; ~Bristol 51.5 -2.6 6; ~Nottingham 53.0 -1.2 6; ~Southampton 50.9 -1.4 6; ~Norwich 52.6 1.3 4; ~Plymouth 50.4 -4.1 4; ~Aberdeen 57.1 -2.1 4; ~Inverness 57.5 -4.2 3; ~Cambridge 52.2 0.1 5
Europe/Dublin: Dublin 53.3 -6.3 6; ~Cork 51.9 -8.5 4; ~Galway 53.3 -9.0 3; ~Limerick 52.7 -8.6 3
Europe/Lisbon: Lisbon 38.7 -9.1 7; Porto 41.1 -8.6 6; ~Faro 37.0 -7.9 4; ~Coimbra 40.2 -8.4 4; ~Évora 38.6 -7.9 3; ~Funchal 32.7 -16.9 3
Atlantic/Canary: Las Palmas 28.1 -15.4 5; ~Tenerife 28.4 -16.4 5
Atlantic/Reykjavik: Reykjavík 64.1 -21.9 5; ~Akureyri 65.7 -18.1 3
Africa/Dakar: Dakar 14.7 -17.4 5; ~Thiès 14.8 -16.9 3; ~Saint-Louis 16.0 -16.5 2; ~Ziguinchor 12.6 -16.3 1
Africa/Banjul: Banjul 13.5 -16.6 2
Africa/Bissau: ~Bissau 11.9 -15.6 1
Africa/Conakry: Conakry 9.6 -13.6 2
Africa/Freetown: Freetown 8.5 -13.2 2
Africa/Monrovia: Monrovia 6.3 -10.8 2
Africa/Abidjan: Abidjan 5.3 -4.0 6; ~Bouaké 7.7 -5.0 3; ~Yamoussoukro 6.8 -5.3 3; ~San Pedro 4.7 -6.6 2
Africa/Accra: Accra 5.6 -0.2 6; Kumasi 6.7 -1.6 5; ~Tamale 9.4 -0.8 3; ~Takoradi 4.9 -1.8 3
Africa/Lome: Lomé 6.1 1.2 3
Africa/Ouagadougou: Ouagadougou 12.4 -1.5 3; ~Bobo-Dioulasso 11.2 -4.3 2
Africa/Bamako: Bamako 12.6 -8.0 3; ~Mopti 14.5 -4.2 1
Africa/Nouakchott: Nouakchott 18.1 -16.0 2; ~Nouadhibou 20.9 -17.0 2
Atlantic/Cape_Verde: Praia 14.9 -23.5 2; ~Mindelo 16.9 -25.0 2
Atlantic/Azores: Ponta Delgada 37.7 -25.7 3
America/Nuuk: Nuuk 64.2 -51.7 2; ~Sisimiut 66.9 -53.7 1; ~Tasiilaq 65.6 -37.6 1
America/Noronha: ~Noronha -3.9 -32.4 1
America/Sao_Paulo: São Paulo -23.5 -46.6 10; Rio de Janeiro -22.9 -43.2 9; Brasília -15.8 -47.9 7; Porto Alegre -30.0 -51.2 7; ~Belo Horizonte -19.9 -43.9 8; ~Curitiba -25.4 -49.3 7; ~Florianópolis -27.6 -48.5 5; ~Goiânia -16.7 -49.3 6; ~Campinas -22.9 -47.1 8; ~Ribeirão Preto -21.2 -47.8 6; ~Vitória -20.3 -40.3 5; ~Londrina -23.3 -51.2 5; ~Uberlândia -18.9 -48.3 5; ~Bauru -22.3 -49.1 5; ~Santa Maria -29.7 -53.8 4; ~Caxias -29.2 -51.2 5; ~Montes Claros -16.7 -43.9 3; ~Juiz de Fora -21.8 -43.4 5; ~Cascavel -25.0 -53.5 4; ~Pelotas -31.8 -52.3 4; ~Presidente Prudente -22.1 -51.4 4; ~Chapecó -27.1 -52.6 4
America/Bahia: Salvador -13.0 -38.5 7; ~Feira de Santana -12.3 -39.0 4; ~Vitória da Conquista -14.9 -40.8 3; ~Ilhéus -14.8 -39.0 3; ~Barreiras -12.1 -45.0 2
America/Recife: Recife -8.1 -34.9 7; ~Natal -5.8 -35.2 5; ~João Pessoa -7.1 -34.9 5; ~Maceió -9.7 -35.7 5; ~Aracaju -10.9 -37.1 4; ~Petrolina -9.4 -40.5 3
America/Fortaleza: Fortaleza -3.7 -38.5 7; ~Teresina -5.1 -42.8 4; ~São Luís -2.5 -44.3 4; ~Juazeiro -7.2 -39.3 3; ~Imperatriz -5.5 -47.5 3
America/Belem: Belém -1.5 -48.5 6; ~Macapá 0.0 -51.1 3; ~Marabá -5.4 -49.1 3
America/Araguaina: ~Palmas -10.2 -48.3 3
America/Argentina/Buenos_Aires: Buenos Aires -34.6 -58.4 9; Córdoba -31.4 -64.2 6; Rosario -32.9 -60.6 6; Mendoza -32.9 -68.8 5; ~Mar del Plata -38.0 -57.6 4; ~Tucumán -26.8 -65.2 5; ~Salta -24.8 -65.4 4; ~Bahía Blanca -38.7 -62.3 4; ~Neuquén -38.9 -68.1 4; ~Resistencia -27.5 -59.0 4; ~Santa Fe -31.6 -60.7 4; ~Comodoro Rivadavia -45.9 -67.5 3; Ushuaia -54.8 -68.3 2; ~Río Gallegos -51.6 -69.2 2; ~Bariloche -41.1 -71.3 3; ~Posadas -27.4 -55.9 4; ~San Juan -31.5 -68.5 4; ~San Luis -33.3 -66.3 3; ~Trelew -43.2 -65.3 2
America/Montevideo: Montevideo -34.9 -56.2 6; ~Salto -31.4 -58.0 3; ~Punta del Este -34.9 -54.9 4
America/Paramaribo: Paramaribo 5.9 -55.2 3
America/Cayenne: Cayenne 4.9 -52.3 3
America/Santiago: Santiago -33.4 -70.7 8; ~Valparaíso -33.0 -71.6 5; ~Concepción -36.8 -73.0 5; ~Temuco -38.7 -72.6 4; ~Puerto Montt -41.5 -72.9 4; ~Antofagasta -23.7 -70.4 4; ~La Serena -29.9 -71.3 4; ~Iquique -20.2 -70.1 3; ~Copiapó -27.4 -70.3 3; ~Talca -35.4 -71.7 4; ~Calama -22.5 -68.9 3
America/Punta_Arenas: Punta Arenas -53.2 -70.9 3
America/Asuncion: Asunción -25.3 -57.6 6; ~Ciudad del Este -25.5 -54.6 4
America/Halifax: Halifax 44.6 -63.6 5; ~Moncton 46.1 -64.8 4; ~Sydney NS 46.1 -60.2 3; ~Fredericton 46.0 -66.6 3; ~Goose Bay 53.3 -60.3 1
America/St_Johns: St. John's 47.6 -52.7 4; ~Corner Brook 49.0 -57.9 2; ~Gander 48.9 -54.6 2
Atlantic/Bermuda: Hamilton 32.3 -64.8 3
America/Puerto_Rico: San Juan 18.5 -66.1 6; ~Ponce 18.0 -66.6 4
America/Santo_Domingo: Santo Domingo 18.5 -69.9 6; ~Santiago DR 19.5 -70.7 5; ~Punta Cana 18.6 -68.4 3
America/Martinique: Fort-de-France 14.6 -61.1 3
America/Barbados: Bridgetown 13.1 -59.6 3
America/Port_of_Spain: Port of Spain 10.7 -61.5 5
America/Curacao: Willemstad 12.1 -68.9 3
America/Caracas: Caracas 10.5 -66.9 6; Maracaibo 10.6 -71.6 5; ~Valencia VE 10.2 -68.0 5; ~Barquisimeto 10.1 -69.3 4; ~Ciudad Guayana 8.3 -62.7 4; ~Maturín 9.7 -63.2 4; ~San Cristóbal 7.8 -72.2 3
America/Guyana: Georgetown 6.8 -58.2 3
America/Manaus: Manaus -3.1 -60.0 5; ~Porto Velho -8.8 -63.9 3; ~Boa Vista 2.8 -60.7 2; ~Santarém -2.4 -54.7 2
America/Cuiaba: ~Cuiabá -15.6 -56.1 4; ~Rondonópolis -16.5 -54.6 3; ~Sinop -11.9 -55.5 2; ~Campo Grande -20.5 -54.6 4; ~Dourados -22.2 -54.8 3
America/La_Paz: La Paz -16.5 -68.1 5; Santa Cruz -17.8 -63.2 5; ~Cochabamba -17.4 -66.2 4; ~Sucre -19.0 -65.3 3; ~Tarija -21.5 -64.7 2
America/New_York: New York 40.7 -74.0 10; Miami 25.8 -80.2 9; Atlanta 33.7 -84.4 9; Boston 42.4 -71.1 8; Detroit 42.3 -83.0 8; ~Washington 38.9 -77.0 9; ~Philadelphia 40.0 -75.2 9; ~Baltimore 39.3 -76.6 7; ~Charlotte 35.2 -80.8 7; ~Orlando 28.5 -81.4 8; ~Tampa 28.0 -82.5 8; ~Jacksonville 30.3 -81.7 6; ~Pittsburgh 40.4 -80.0 7; ~Cleveland 41.5 -81.7 7; ~Columbus 40.0 -83.0 7; ~Cincinnati 39.1 -84.5 7; ~Indianapolis 39.8 -86.2 7; ~Louisville 38.3 -85.8 6; ~Buffalo 42.9 -78.9 6; ~Rochester 43.2 -77.6 5; ~Albany 42.7 -73.8 5; ~Raleigh 35.8 -78.6 6; ~Richmond 37.5 -77.4 6; ~Norfolk 36.9 -76.2 6; ~Charleston 32.8 -80.0 5; ~Savannah 32.1 -81.1 4; ~Knoxville 36.0 -83.9 5; ~Greenville 34.9 -82.4 6; ~Portland ME 43.7 -70.3 4; ~Burlington 44.5 -73.2 3; ~Grand Rapids 43.0 -85.7 6; ~Toledo 41.7 -83.6 5; ~Fort Myers 26.6 -81.9 6; ~Lexington 38.0 -84.5 5; ~Bangor 44.8 -68.8 3; ~Syracuse 43.0 -76.1 4; ~Scranton 41.4 -75.7 4; ~Hartford 41.8 -72.7 6; ~Columbia 34.0 -81.0 5; ~Roanoke 37.3 -79.9 4; ~Traverse City 44.8 -85.6 3; ~Macon 32.8 -83.6 4; ~Charleston WV 38.3 -81.6 4
America/Toronto: Toronto 43.7 -79.4 9; Montréal 45.5 -73.6 8; ~Ottawa 45.4 -75.7 6; Québec 46.8 -71.2 6; ~London ON 43.0 -81.2 5; ~Sudbury 46.5 -81.0 3; ~Thunder Bay 48.4 -89.2 3; ~Saguenay 48.4 -71.1 3; ~Rimouski 48.4 -68.5 2; ~Val-d'Or 48.1 -77.8 2; ~Timmins 48.5 -81.3 2; ~Sept-Îles 50.2 -66.4 2
America/Iqaluit: Iqaluit 63.7 -68.5 1
America/Havana: Havana 23.1 -82.4 5; ~Santiago de Cuba 20.0 -75.8 3; ~Santa Clara 22.4 -80.0 3; ~Camagüey 21.4 -77.9 3; ~Holguín 20.9 -76.3 3
America/Nassau: Nassau 25.0 -77.4 4
America/Jamaica: Kingston 18.0 -76.8 5; ~Montego Bay 18.5 -77.9 4
America/Port-au-Prince: Port-au-Prince 18.5 -72.3 3; ~Cap-Haïtien 19.8 -72.2 2
America/Bogota: Bogotá 4.7 -74.1 8; Medellín 6.2 -75.6 7; Cartagena 10.4 -75.5 5; Cali 3.4 -76.5 6; ~Barranquilla 11.0 -74.8 5; ~Bucaramanga 7.1 -73.1 5; ~Pereira 4.8 -75.7 4; ~Pasto 1.2 -77.3 3; ~Cúcuta 7.9 -72.5 4; ~Villavicencio 4.1 -73.6 3; ~Neiva 2.9 -75.3 3
America/Panama: Panama City 9.0 -79.5 6; ~David 8.4 -82.4 3
America/Guayaquil: Quito -0.2 -78.5 6; Guayaquil -2.2 -79.9 6; ~Cuenca -2.9 -79.0 4; ~Manta -1.0 -80.7 3
America/Lima: Lima -12.0 -77.0 8; Cusco -13.5 -72.0 4; ~Arequipa -16.4 -71.5 5; ~Trujillo -8.1 -79.0 4; ~Chiclayo -6.8 -79.8 4; ~Piura -5.2 -80.6 4; ~Iquitos -3.7 -73.3 3; ~Huancayo -12.1 -75.2 3; ~Tacna -18.0 -70.3 3; ~Pucallpa -8.4 -74.5 2; ~Ica -14.1 -75.7 4
America/Rio_Branco: ~Rio Branco -10.0 -67.8 2
America/Cayman: ~George Town 19.3 -81.4 2
America/Cancun: Cancún 21.2 -86.9 5
America/Chicago: Chicago 41.9 -87.6 10; Houston 29.8 -95.4 9; New Orleans 30.0 -90.1 7; Minneapolis 45.0 -93.3 8; ~Dallas 32.8 -97.0 9; ~Austin 30.3 -97.7 7; ~San Antonio 29.4 -98.5 7; ~St. Louis 38.6 -90.2 7; ~Kansas City 39.1 -94.6 7; Nashville 36.2 -86.8 7; ~Memphis 35.1 -90.0 6; ~Milwaukee 43.0 -87.9 7; ~Oklahoma City 35.5 -97.5 6; ~Tulsa 36.2 -96.0 5; ~Omaha 41.3 -96.0 5; ~Des Moines 41.6 -93.6 5; ~Little Rock 34.7 -92.3 5; ~Birmingham AL 33.5 -86.8 6; ~Mobile 30.7 -88.0 5; ~Jackson 32.3 -90.2 4; ~Baton Rouge 30.4 -91.1 5; ~Wichita 37.7 -97.3 5; ~Madison 43.1 -89.4 5; ~Fargo 46.9 -96.8 4; ~Sioux Falls 43.5 -96.7 4; ~Duluth 46.8 -92.1 3; ~Green Bay 44.5 -88.0 4; ~Corpus Christi 27.8 -97.4 4; ~McAllen 26.2 -98.2 5; ~Lubbock 33.6 -101.9 4; ~Midland 32.0 -102.1 6; ~Amarillo 35.2 -101.8 4; ~Shreveport 32.5 -93.8 4; ~Springfield 37.2 -93.3 4; ~Bismarck 46.8 -100.8 3; ~Williston 48.2 -103.6 5; ~Huntsville 34.7 -86.6 5; ~Peoria 40.7 -89.6 4; ~Quad Cities 41.5 -90.5 4; ~Pensacola 30.4 -87.2 4; ~Lafayette 30.2 -92.0 4; ~Montgomery 32.4 -86.3 4
America/Winnipeg: Winnipeg 49.9 -97.1 5; ~Brandon 49.8 -99.9 2; ~Thompson 55.7 -97.9 1
America/Regina: Regina 50.5 -104.6 4; ~Saskatoon 52.1 -106.7 4
America/Mexico_City: Mexico City 19.4 -99.1 10; Guadalajara 20.7 -103.3 8; Monterrey 25.7 -100.3 8; Mérida 21.0 -89.6 5; ~Puebla 19.0 -98.2 7; ~León 21.1 -101.7 6; ~Querétaro 20.6 -100.4 6; ~Veracruz 19.2 -96.1 5; ~Oaxaca 17.1 -96.7 4; ~Acapulco 16.9 -99.8 4; ~San Luis Potosí 22.2 -101.0 5; ~Torreón 25.5 -103.4 5; ~Villahermosa 18.0 -92.9 5; ~Tuxtla 16.8 -93.1 4; ~Tampico 22.2 -97.9 5; ~Aguascalientes 21.9 -102.3 5; ~Morelia 19.7 -101.2 5; ~Durango 24.0 -104.7 4; ~Chihuahua 28.6 -106.1 5; ~Zacatecas 22.8 -102.6 4; ~Campeche 19.8 -90.5 3
America/Guatemala: Guatemala City 14.6 -90.5 6; ~Quetzaltenango 14.8 -91.5 3
America/Belize: Belize City 17.5 -88.2 2
America/El_Salvador: San Salvador 13.7 -89.2 5
America/Tegucigalpa: Tegucigalpa 14.1 -87.2 4; ~San Pedro Sula 15.5 -88.0 5
America/Managua: Managua 12.1 -86.3 4
America/Costa_Rica: San José 9.9 -84.1 6
Pacific/Galapagos: ~Galápagos -0.7 -90.3 1
America/Denver: Denver 39.7 -105.0 8; Albuquerque 35.1 -106.7 5; ~Salt Lake City 40.8 -111.9 7; ~El Paso 31.8 -106.5 6; ~Boise 43.6 -116.2 5; ~Billings 45.8 -108.5 3; ~Colorado Springs 38.8 -104.8 5; ~Cheyenne 41.1 -104.8 3; ~Missoula 46.9 -114.0 3; ~Grand Junction 39.1 -108.6 3; ~Casper 42.9 -106.3 3; ~Rapid City 44.1 -103.2 3; ~Great Falls 47.5 -111.3 3; ~Farmington 36.7 -108.2 3; ~Idaho Falls 43.5 -112.0 3
America/Phoenix: Phoenix 33.4 -112.1 8; ~Tucson 32.2 -110.9 5; ~Flagstaff 35.2 -111.7 3
America/Edmonton: Calgary 51.0 -114.1 7; Edmonton 53.5 -113.5 7; ~Yellowknife 62.5 -114.4 2; ~Lethbridge 49.7 -112.8 3; ~Fort McMurray 56.7 -111.4 4; ~Grande Prairie 55.2 -118.8 3
America/Hermosillo: Hermosillo 29.1 -111.0 4; ~Culiacán 24.8 -107.4 5; ~Mazatlán 23.2 -106.4 4; ~La Paz MX 24.1 -110.3 3
America/Los_Angeles: Los Angeles 34.1 -118.2 10; San Francisco 37.8 -122.4 9; Seattle 47.6 -122.3 8; Las Vegas 36.2 -115.1 8; ~San Diego 32.7 -117.2 8; ~Portland 45.5 -122.7 7; ~Sacramento 38.6 -121.5 7; ~Fresno 36.7 -119.8 6; ~Bakersfield 35.4 -119.0 5; ~Reno 39.5 -119.8 5; ~Spokane 47.7 -117.4 5; ~Eugene 44.1 -123.1 4; ~Redding 40.6 -122.4 3; ~Medford 42.3 -122.9 3; ~Tri-Cities 46.2 -119.2 4; ~Eureka 40.8 -124.2 2; ~Bend 44.1 -121.3 3; ~Santa Barbara 34.4 -119.7 5; ~Elko 40.8 -115.8 2; ~Palm Springs 33.8 -116.5 5
America/Tijuana: Tijuana 32.5 -117.0 6; ~Mexicali 32.6 -115.5 5; ~Ensenada 31.9 -116.6 4
America/Vancouver: Vancouver 49.3 -123.1 7; ~Victoria BC 48.4 -123.4 4; ~Kelowna 49.9 -119.5 4; ~Prince George 53.9 -122.8 3; ~Prince Rupert 54.3 -130.3 2; ~Kamloops 50.7 -120.3 3
America/Whitehorse: Whitehorse 60.7 -135.1 2
America/Anchorage: Anchorage 61.2 -149.9 5; Fairbanks 64.8 -147.7 4; Juneau 58.3 -134.4 3; ~Prudhoe Bay 70.3 -148.5 3; ~Bethel 60.8 -161.8 1; ~Kodiak 57.8 -152.4 1; ~Nome 64.5 -165.4 1
Pacific/Honolulu: Honolulu 21.3 -157.9 6; ~Hilo 19.7 -155.1 3; ~Kahului 20.9 -156.5 3
Pacific/Tahiti: Papeete -17.5 -149.6 3
Pacific/Rarotonga: Avarua -21.2 -159.8 1
Pacific/Pago_Pago: Pago Pago -14.3 -170.7 2
Pacific/Marquesas: Taiohae -8.9 -140.1 1
Pacific/Chatham: Waitangi -44.0 -176.5 1
`;export function begins(zone,year){const u0=Date.UTC(year,0,1),f=new Intl.DateTimeFormat("en-US",{timeZone:zone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}),off=t2=>{const p=Object.fromEntries(f.formatToParts(t2).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-t2};let t=u0;for(let i=0;i<2;i++)t=u0-off(t);return(t-u0)/36e5}const KNOWN={};for(const[h,l]of Object.entries(HOURS))for(const z of l)KNOWN[z]=+h;export function places(year=YEAR){const out=[],lost=[];LIST.trim().split("\n").forEach((line,z)=>{const k=line.indexOf(": "),zone=line.slice(0,k);let at;try{at=year===YEAR&&zone in KNOWN?KNOWN[zone]:begins(zone,year)}catch(e){lost.push(zone);return}for(const p of line.slice(k+2).split(";")){const m=/^\s*(~?)(.+?) (-?[\d.]+) (-?[\d.]+) (\d+)\s*$/.exec(p);if(!m){lost.push(p);continue}out.push({name:m[2],quiet:!!m[1],lat:+m[3],lon:+m[4],w:+m[5],at,z})}});return{list:out,lost}}
