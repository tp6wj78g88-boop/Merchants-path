(function(){if(typeof document=="undefined"||!document.addEventListener)return;const ua=navigator.userAgent||"",ip=/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);if(ip&&document.documentElement.classList)document.documentElement.classList.add("ipad");
 ["gesturestart","gesturechange","gestureend"].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
 document.addEventListener("touchmove",e=>{const t=e.target;if(e.touches&&e.touches.length>1||!(t&&t.closest&&t.closest("#wbody,#log,#sbox,.dbox,#menu,#detail,select,textarea")))e.preventDefault()},{passive:false});
 document.addEventListener("contextmenu",e=>e.preventDefault());
 const unlock=()=>{try{if(typeof audioInit=="function")audioInit()}catch(_){}},save=()=>{try{if(typeof autosave=="function"&&typeof S!="undefined"&&S&&S.hero)autosave()}catch(_){}};
 ["touchend","pointerup","click"].forEach(t=>document.addEventListener(t,unlock,{passive:true}));
 document.addEventListener("visibilitychange",()=>{if(document.hidden)save();else unlock()});window.addEventListener("pagehide",save);})();

/* ---------- ЛОКАЛИЗАЦИЯ ---------- */
let LANG="ru",TRE=null,TCACHE=new Map();
const LANGS={ru:"Русский",en:"English"};
const I18N={en:{"АЗИЯ": "ASIA", "АРАВИЯ": "ARABIA", "АФРИКА": "AFRICA", "Абордаж": "Boarding", "Абордаж!": "Boarding!", "Автосохранение": "Autosave", "Автосохранение делается при отплытии, прибытии и раз в 30 игровых дней (два слота по очереди). Сохранения хранятся в браузере этого устройства.": "Autosave happens on departure, on arrival and every 30 game days (two slots in turn). Saves are stored in this device’s browser.", "Аден": "Aden", "Александрия": "Alexandria", "Алеппо": "Aleppo", "Алжир": "Algiers", "Али": "Ali", "Али Рейс": "Ali Reis", "Амбон": "Ambon", "Амстердам": "Amsterdam", "Анадырск": "Anadyrsk", "Английская Ост-Индская компания": "English East India Company", "Англия": "England", "Андрей": "Andrew", "Анна Орлова": "Anna Orlova", "Арабские и персидские порты": "Arab and Persian ports", "Арабские купцы": "Arab merchants", "Аравийское море": "Arabian Sea", "Архангельск": "Arkhangelsk", "Астрахань": "Astrakhan", "Асуан": "Aswan", "Атакэбунэ": "Atakebune", "Атлантический океан": "Atlantic Ocean", "Африка": "Africa", "Аютия": "Ayutthaya", "Баггала": "Baghlah", "Багдад": "Baghdad", "Багла": "Bagala", "Базовая цена": "Base price", "Балтика": "Baltic", "Банк": "Bank", "Банк выдаёт кредит только тем, у кого нет долгов в стране «": "The bank lends only to those with no debts in the country «", "Банк города": "Bank of", "Банк отказал: у вас есть долг в этой стране.": "The bank refused: you have a debt in this country.", "Бантам": "Bantam", "Баренцево море": "Barents Sea", "Баренцево море: зима": "Barents Sea: winter", "Барк": "Barque", "Барса": "Barza", "Басра": "Basra", "Батавия": "Batavia", "Бейрут": "Beirut", "Белград": "Belgrade", "Белый Парус": "White Sail", "Бенгальский залив": "Bay of Bengal", "Бендер-Аббас": "Bandar Abbas", "Берберийские корсары": "Barbary corsairs", "Берген": "Bergen", "Бискайский залив": "Bay of Biscay", "Ближний Восток": "Middle East", "Богатый урожай в порту": "A rich harvest in the port of", "Большая джонка": "Great Junk", "Большой флейт": "Great Fluyt", "Бордо": "Bordeaux", "Бородатый": "the Bearded", "Бригантина": "Brigantine", "Бум": "Boom", "Быстрый": "the Swift", "В": "In", "В главное меню": "To main menu", "В караване": "In caravan", "В меню": "To menu", "В пути:": "En route:", "В путь!": "Set sail!", "В этом городе нет большой верфи: новые корабли здесь не продаются.": "This town has no large shipyard: new ships are not sold here.", "Вам достанется самый маленький корабль страны — «": "You will get the smallest ship of the country — «", "Вам оставили": "You were left", "Вам удалось уйти от погони.": "You managed to escape the pursuit.", "Варшава": "Warsaw", "Васа": "Vasa", "Ваш «": "Your «", "Ваш корабль:": "Your ship:", "Ваш кредит": "Your loan", "Ваш отец, известный купец, умер, и тяжёлая ноша легла на ваши плечи,": "Your father, a well-known merchant, has died, and a heavy burden has fallen on your shoulders,", "Ваша команда": "Your crew", "Ваши долги в стране «": "Your debts in the country «", "Ваши караваны в пути": "Your caravans on the road", "Ваши матросы падают духом и сдаются...": "Your sailors lose heart and surrender...", "Ваши управляющие": "Your wardens", "Путь Торговца": "The Merchant's Path", "Путь Торговца — создание персонажа": "The Merchant's Path — character creation", "Великий Устюг": "Veliky Ustyug", "Вена": "Vienna", "Венеция": "Venice", "Верфь": "Shipyard", "Верфь:": "Shipyard:", "Весна": "Spring", "Взят кредит в банке": "Took a loan at the bank of", "Взять": "Take", "Взять максимум (": "Take maximum (", "Вино": "Wine", "Во весь экран": "Fullscreen", "Воин": "Warrior", "Войти в порт": "Enter the port", "Вокруг": "Around", "Вологда": "Vologda", "Враждебная вам компания атакует!": "A company hostile to you attacks!", "Все долги выплачены!": "All debts are paid!", "Все сохранения…": "All saves…", "Всего:": "Total:", "Встреча в море": "Meeting at sea", "Вы вернулись в порт": "You returned to the port of", "Вы враг этой компании — они нападают.": "You are an enemy of this company — they attack.", "Вы купили корабль:": "You bought a ship:", "Вы купили склад в порту": "You bought a warehouse in the port of", "Вы напали на судно компании «": "You attacked a ship of the company «", "Вы одолели противника в рукопашной!": "You overpowered the enemy in hand-to-hand combat!", "Вы переждали": "You waited", "Вы разошлись мирно с судном": "You parted peacefully with the ship", "Вы расплатились со всеми долгами отца! Теперь ваше дело — только ваше.": "You have paid all your father’s debts! Now the business is yours alone.", "Вы уже в пути.": "You are already at sea. Press «Cancel voyage» to return.", "Выберите матроса со своего корабля:": "Choose a sailor from your ship:", "Выберите товары для каравана.": "Choose goods for the caravan.", "Выбрать": "Choose", "Выйти в море (выберите порт на карте)": "Go to sea (choose a port on the map)", "Выключить режим бога": "Turn off god mode", "Выплачено": "Paid", "Галеас": "Galleass", "Галеон": "Galleon", "Галера": "Galley", "Гамбург": "Hamburg", "Ганджа": "Ganja", "Ганза и Империя": "Hansa and the Empire", "Ганзейский союз": "Hanseatic League", "Где": "Where", "Генуя": "Genoa", "Главный офис": "Head office", "Главный офис —": "Head office —", "Главный офис:": "Head office:", "Гоа": "Goa", "Голландия": "Holland", "Голландская Ост-Индская компания": "Dutch East India Company", "Город": "City", "Город:": "City:", "Государство, где начнётся игра:": "Country where the game begins:", "Грифон": "Griffin", "Громкость:": "Volume:", "Груз": "Cargo", "Груз взять:": "Take cargo:", "Груз не поместится.": "The cargo will not fit.", "Гуанчжоу": "Guangzhou", "Гуджаратские купцы": "Gujarati merchants", "Гхураб": "Ghurab", "Дакка": "Dhaka", "Дания и Норвегия": "Denmark and Norway", "Данциг": "Danzig", "Датская Ост-Индская компания": "Danish East India Company", "Дельфин": "Dolphin", "Джон": "John", "Джон Бейкер": "John Baker", "Джонка": "Junk", "Диего": "Diego", "Диего Мартинес": "Diego Martinez", "Дирк": "Dirk", "Добыча:": "Loot:", "Долг отца": "Father’s debt", "Долг отца:": "Father’s debt:", "Долг перед": "Debt to", "Долги": "Debts", "Долги и кредиты": "Debts and loans", "Долги».": "Debts».", "Дорого:": "Expensive:", "Доступный кредит: до": "Available loan: up to", "Дух матросов": "Sailors’ morale", "Дёшево:": "Cheap:", "ЕВРОПА": "EUROPE", "Евдокия Строганова": "Evdokia Stroganova", "Европа": "Europe", "Единорог": "Unicorn", "Есть": "Have", "Жалованье": "Wage", "Жан": "Jean", "Жан Лаваль": "Jean Laval", "Жанна Лаваль": "Jeanne Laval", "Железо": "Iron", "Женщина": "Female", "Жуан": "João", "Журнал событий": "Event log", "З": "W", "За борт смыло": "Washed overboard:", "Загрузить": "Load", "Загрузить из файла:": "Load from file:", "Задание выполнено! Награда": "Task completed! Reward:", "Задание: доставить пассажира": "Task: deliver a passenger", "Задание: доставить пассажира в": "Task: deliver a passenger to", "Закрыть": "Close", "Закуп": "Bought at", "Занято": "Used", "Запас": "Stock", "Звезда": "Star", "Звук": "Sound", "Звук включён": "Sound on", "Здесь строят корабли своей страны. Старый корабль принимают за 50% цены.": "Ships of the home country are built here. An old ship is taken back at 50% of its price.", "Зима": "Winter", "Золотая Лань": "Golden Hind", "Золото": "Gold", "Золото:": "Gold:", "Золотой Лев": "Golden Lion", "Зоркий": "Sharp-Eyed", "ИНДИЯ": "INDIA", "Иван": "Ivan", "Игра загружена:": "Game loaded:", "Игра сохранена.": "Game saved.", "Идёт обратно с грузом.": "On the way back with cargo.", "Из наследства вам достался только старый «": "All you got from the inheritance is an old «", "Из этого города нет рек и дорог вглубь страны. Караваны отправляются из Архангельска, Амстердама, Гамбурга, Данцига, Риги, Александрии, Басры, Хугли, Нинбо, Охотска, Килии и других городов у рек.": "There are no rivers or roads inland from this town. Caravans leave from Arkhangelsk, Amsterdam, Hamburg, Danzig, Riga, Alexandria, Basra, Hooghly, Ningbo, Okhotsk, Kilia and other river towns.", "Имя": "Name", "Имя:": "Name:", "Ингрид Андерсон": "Ingrid Andersson", "Индийский океан": "Indian Ocean", "Индия": "India", "Индия и ЮВА": "India and SE Asia", "Исабель Мартинес": "Isabel Martinez", "Испания": "Spain", "Исход зависит от числа пушек, матросов и их духа, целостности корпуса. Если дух матросов низок, они сдаются при больших потерях.": "The outcome depends on the number of guns, sailors and their morale, and on hull integrity. If morale is low, sailors surrender after heavy losses.", "Итальянские республики": "Italian republics", "Йол": "Yawl", "Йола": "Yawl", "К прибытию (": "By the time of arrival (", "КИТАЙ": "CHINA", "КОНЕЦ:": "THE END:", "Кадырга": "Kadırga", "Казань": "Kazan", "Казна:": "Treasury:", "Каир": "Cairo", "Кайык": "Kayık", "Каликут": "Calicut", "Капитан": "Captain", "Капитан для судна «": "Captain for the ship «", "Капитан приказал повернуть назад: возвращаемся в": "The captain ordered to turn back: returning to", "Караван в сторону": "The caravan to", "Караван вернулся в": "The caravan returned to", "Караван идёт по рекам и дорогам, продаёт товары в городе назначения, закупает там местные товары и возвращается. Найм:": "The caravan travels along rivers and roads, sells goods in the destination town, buys local goods there and returns. Hire:", "Караван из": "Caravan from", "Караван прибыл в": "The caravan arrived in", "Караваны": "Caravans", "Караваны вглубь страны": "Caravans inland", "Караваны».": "Caravans».", "Каравела-латина": "Lateen Caravel", "Каравелла": "Caravel", "Каррака": "Carrack", "Карское море": "Kara Sea", "Кафа": "Caffa", "Кейптаун": "Cape Town", "Килия": "Kilia", "Китай": "China", "Китай и Япония": "China and Japan", "Китайские купеческие гильдии": "Chinese merchant guilds", "Китайские пираты": "Chinese pirates", "Кобунэ": "Kobune", "Когг": "Cog", "Кола": "Kola", "Коломбо": "Colombo", "Команда": "Crew", "Компания": "Company", "Компания открывается в любом вашем складе за": "A company opens in any of your warehouses for", "Компания:": "Company:", "Компас": "Compass", "Кому": "To whom", "Константинополь": "Constantinople", "Копенгаген": "Copenhagen", "Кора-кора": "Kora-kora", "Кораблей нет. Купите на верфи в морском порту.": "No ships yet. Buy one at a shipyard in a seaport.", "Корабли для компании можно покупать после её открытия (раздел «Склад» во вкладке «Компания»).": "Company ships can be bought after the company is opened (the «Warehouse» tab).", "Корабли компании": "Company ships", "Корабли разошлись": "The ships parted", "Корабли расходятся, не добившись победы.": "The ships drift apart without a decisive victory.", "Корабли страны:": "Ships of the country:", "Корабль": "Ship", "Корабль «Фредерик»": "Ship «Frederick»", "Корабль затонул в шторме.": "The ship sank in the storm.", "Корабль идёт на 10% быстрее, шторма наносят на 25% меньше урона.": "The ship is 10% faster, storms do 25% less damage.", "Корабль компании покупается отдельно. Капитаном назначается матрос с вашего корабля. Дальше капитан сам торгует за счёт казны компании.": "A company ship is bought separately. A sailor from your ship becomes its captain. After that the captain trades on his own with the company treasury.", "Корабль починен за": "Ship repaired for", "Корабль противника затонул — часть добычи ушла на дно.": "The enemy ship sank — part of the loot went to the bottom.", "Королева Моря": "Queen of the Sea", "Королевский галеон": "Royal Galleon", "Корпус": "Hull", "Кофе": "Coffee", "Кочин": "Cochin", "Кочь": "Koch", "Краков": "Kraków", "Красная Борода": "Redbeard", "Красные значки «!» на карте отмечают порты, где вас ждут кредиторы. Список долгов — кнопка «": "Red «!» markers on the map show ports where creditors are waiting for you. The list of debts is the button «", "Кредит в банке": "Loan at the bank", "Кредит недоступен.": "Loan unavailable.", "Кредиторы в": "Creditors in", "Крепкий": "the Sturdy", "Кровавый Парус": "Bloody Sail", "Куда:": "Where to:", "Купив склад, вы сможете открыть торговую компанию.": "After buying a warehouse you will be able to open a trading company.", "Купить": "Buy", "Купить склад за": "Buy a warehouse for", "Куплен корабль компании «": "Company ship bought «", "Куплен склад в порту": "Warehouse bought in the port of", "Купцы Красной печати": "Red Seal merchants", "Кёльн": "Cologne", "Кёнигсберг": "Königsberg", "Левантийская компания": "Levant Company", "Легенда": "Legend", "Лейла Рейс": "Leila Reis", "Лето": "Summer", "Линейный корабль": "Ship of the Line", "Лиссабон": "Lisbon", "Лодья": "Lodya", "Лондон": "London", "Луанда": "Luanda", "Лука": "Luke", "МОЩЬ": "POWER", "Магдебург": "Magdeburg", "Мазаган": "Mazagan", "Макао": "Macau", "Малайские торговцы": "Malay traders", "Малайский мир": "Malay world", "Малакка": "Malacca", "Малаккский пролив": "Strait of Malacca", "Малая джонка": "Small Junk", "Мангазея": "Mangazeya", "Манила": "Manila", "Манильский галеон": "Manila Galleon", "Мария ван Дейк": "Maria van Dijk", "Марко": "Marco", "Марсель": "Marseille", "Маскат": "Muscat", "Массауа": "Massawa", "Матросы": "Sailors", "Матросы (": "Sailors (", "Матросы в таверне": "Sailors in the tavern", "Мачуа": "Machua", "Меркурий": "Mercury", "Меха": "Furs", "Мехмет": "Mehmet", "Мистраль": "Mistral", "Мозамбик": "Mozambique", "Мокка": "Mocha", "Молчун": "the Silent", "Момбаса": "Mombasa", "Море Лаптевых": "Laptev Sea", "Мореход": "Mariner", "Морская джонка": "Sea Junk", "Морской Волк": "Sea Wolf", "Морской Лев": "Sea Lion", "Москва": "Moscow", "Мужчина": "Male", "Мы": "We", "Мы заметно сильнее противника": "We are clearly stronger than the enemy", "Мы сильнее": "We are stronger", "Мыс Бурь (Доброй Надежды)": "Cape of Storms (Good Hope)", "На вашем корабле должен остаться хотя бы один матрос.": "At least one sailor must stay on your ship.", "На корабле": "On the ship", "На корабле нет мест для матросов.": "There is no room for sailors on the ship.", "Нагасаки": "Nagasaki", "Надежда": "Hope", "Нажмите на порт на карте, чтобы отплыть.');": "Click a port on the map to set sail.');", "Название:": "Name:", "Назначить": "Assign", "Назначить капитаном и купить": "Assign as captain and buy", "Найм": "Hire", "Налоги": "Taxes", "Налоги города растут от торговли компании.": "City taxes grow from the company’s trade.", "Налоги городам:": "Taxes to cities:", "Нанкин": "Nanjing", "Нанят матрос": "Sailor hired:", "Нанят управляющий склада": "Warehouse warden hired:", "Нанять": "Hire", "Нао": "Nao", "Нападение на торговца сделает его компанию вашим врагом.": "Attacking a merchant will make his company your enemy.", "Напасть": "Attack", "Нарва": "Narva", "Настройки": "Settings", "Нау да Индия": "Nau da India", "Начать игру": "Start game", "Начать новую игру": "Start new game", "Не удалось загрузить файл:": "Failed to load the file:", "Не удалось загрузить:": "Failed to load:", "Не удалось сохранить:": "Failed to save:", "Не хватает золота на найм каравана.": "Not enough gold to hire a caravan.", "Не хватает золота на склад.": "Not enough gold for a warehouse.", "Не хватает золота.": "Not enough gold.", "Неаполь": "Naples", "Неверный код.": "Wrong code.", "Недостаточно золота. Это можно сделать позже в любом вашем складе.": "Not enough gold. You can do this later in any of your warehouses.", "Недоступно": "Unavailable", "Нельзя починить.": "Cannot repair.", "Нет водного пути.": "No water route.", "Нет пути.": "No route.", "Нет.": "None.", "Неурожай и голод в": "Crop failure and famine in", "Нижний Новгород": "Nizhny Novgorod", "Нинбо": "Ningbo", "Новая игра": "New game", "Новости порта": "Port news", "Ночной Ястреб": "Night Hawk", "Одноглазый": "One-Eye", "Олаф": "Olaf", "Олаф Андерсон": "Olaf Andersson", "Он оставил не золото, а долги:": "He left not gold, but debts:", "Он станет главным офисом компании, остальные склады — филиалами. Компания покупает корабли, назначает капитанов и управляющих, а город получает налоги и богатеет.": "It will become the head office of the company, the other warehouses its branches. The company buys ships, appoints captains and wardens, and the city receives taxes and grows rich.", "Опыт": "Skill", "Орёл": "Eagle", "Осенние шторма Балтики": "Autumn storms of the Baltic", "Осень": "Autumn", "Османская империя": "Ottoman Empire", "Османские купцы": "Ottoman merchants", "Основана компания «": "Company founded «", "Основать компанию здесь (": "Found the company here (", "Ост-индиец": "East Indiaman", "Откройте компанию, чтобы склад стал офисом.": "Open a company to turn the warehouse into an office.", "Открыть компанию": "Open company", "Открыть торговую компанию?": "Open a trading company?", "Отмена рейса": "Cancel voyage", "Оторваться не удалось — противник догнал вас!": "Could not break away — the enemy caught up with you!", "Отплытие в": "Departure for", "Отплытие отменено, корабль остался в порту.": "Departure cancelled, the ship stayed in port.", "Отплыть": "Sail away", "Отправить караван (": "Send the caravan (", "Офис": "Office", "Офисы": "Offices", "Охотск": "Okhotsk", "Охотское море": "Sea of Okhotsk", "Охотское море: осень и зима": "Sea of Okhotsk: autumn and winter", "Патамар": "Patamar", "Патаче": "Patache", "Патна": "Patna", "Педро": "Pedro", "Пекин": "Beijing", "Переждать 1 дн.": "Wait 1 day", "Пинас": "Pinnace", "Пинас ВОК": "VOC Pinnace", "Пиратский корабль": "Pirate ship", "Пираты": "Pirates", "Пираты нападают!": "Pirates attack!", "Пираты ограбили судно «": "Pirates robbed the ship «", "Пираты потопили ваш корабль.": "Pirates sank your ship.", "Пираты!": "Pirates!", "Пираты! Пушки:": "Pirates! Guns:", "Платить нужно лично: в верфях, тавернах и банках указанных портов. Просроченный долг дает кредитору право отобрать часть груза при заходе в порт его страны.": "You must pay in person: at the shipyards, taverns and banks of the ports indicated. An overdue debt gives the creditor the right to seize part of your cargo when you enter a port of his country.", "По реке:": "By river:", "Победа!": "Victory!", "Победа! Добыча:": "Victory! Loot:", "Победители": "Victors", "Поверните устройство горизонтально": "Rotate your device to landscape", "Погиб матрос.": "A sailor died.", "Подписи портов": "Port labels", "Подписи:": "Labels:", "Подписи: авто": "Labels: auto", "Подписи: все": "Labels: all", "Подписи: нет": "Labels: none", "Подробности: корабль, погода, задание": "Details: ship, weather, task", "Пожар на складах": "Fire in the warehouses of", "Пожар на складах:": "Fire in the warehouses:", "Позже": "Later", "Пока долг в этой стране не закрыт, кредита не будет. Если просрочить возврат, кредиторы страны могут конфисковать часть вашего груза при заходе в порт.": "While the debt in this country is not closed, there will be no loan. If you miss the repayment date, the country’s creditors may confiscate part of your cargo when you enter a port.", "Покупает на 4% дешевле, продаёт на 4% дороже.": "Buys 4% cheaper, sells 4% higher.", "Пол:": "Gender:", "Полоцк": "Polotsk", "Пополнять казну можно только в порту с вашим офисом. Капитаны покупают товары на деньги казны.": "You can top up the treasury only in a port with your office. Captains buy goods with the treasury money.", "Поражение": "Defeat", "Поражение: потеряно": "Defeat: lost", "Порт": "Port", "Португалия": "Portugal", "Португальская Ост-Индская компания": "Portuguese East India Company", "Починить (": "Repair (", "Прага": "Prague", "Прау": "Prau", "Пресвятая Анна": "Holy Anna", "Прибыл большой караван:": "A large caravan arrived:", "Прибыль": "Profit", "Прибытие в": "Arrival in", "Применить": "Apply", "Принц Оранский": "Prince of Orange", "Продать": "Sell", "Продолжить": "Continue", "Продолжить (": "Continue (", "Просрочен долг! Кредиторы могут отобрать часть груза.": "Debt overdue! Creditors may take part of your cargo.", "Просрочка!": "Overdue!", "Противник": "Enemy", "Противник намного сильнее — лучше уйти": "The enemy is much stronger — better to leave", "Противник одолел вашу команду.": "The enemy overpowered your crew.", "Противник открыл огонь первым!": "The enemy opened fire first!", "Противник сильнее": "The enemy is stronger", "Процветание": "Prosperity", "Процветание:": "Prosperity:", "Пустозёрск": "Pustozyorsk", "Пушки": "Guns", "Пётр": "Peter", "Пётр Орлов": "Peter Orlov", "РОССИЯ": "RUSSIA", "Рагуза": "Ragusa", "Раунд": "Round", "Ревель": "Reval", "Режим бога включён: бесконечные деньги, корабль не портится.": "God mode on: infinite money, the ship takes no damage.", "Рейсов": "Trips", "Реки": "Rivers", "Реки скованы льдом до весны.": "The rivers are frozen until spring.", "Ретурншип": "Retourschip", "Рига": "Riga", "Россия": "Russia", "Русский": "Русский", "Русский Север": "Russian North", "Рыба": "Fish", "Рыжий": "the Red", "Рынок": "Market", "С": "N", "СРОК ВЫШЕЛ, кредитор вправе отобрать груз!": "DEADLINE PASSED, the creditor has the right to seize cargo!", "Самбук": "Sambuk", "Сампан": "Sampan", "Свен": "Sven", "Святой Георгий": "St. George", "Северная Атлантика: зимние штормы": "North Atlantic: winter storms", "Северное море": "North Sea", "Северное море: зимние шторма": "North Sea: winter storms", "Северный Ветер": "North Wind", "Северный морской путь вдоль Сибири свободен ото льда только в июле–сентябре.": "The Northern Sea Route along Siberia is free of ice only from July to September.", "Севильский торговый дом": "Seville Trading House", "Севилья": "Seville", "Сегодня желающих нет.": "No one is looking for work today.", "Сен-Луи": "Saint-Louis", "Серебро": "Silver", "Силы примерно равны": "Forces are roughly equal", "Сильнее в бою с пиратами (+30% к огневой мощи).": "Stronger in fights with pirates (+30% firepower).", "Ситец": "Calico", "Скачать текущую игру файлом": "Download the current game as a file", "Скачать файлом": "Download as a file", "Склад": "Warehouse", "Склад позволяет хранить товары в": "A warehouse lets you store goods in", "Склад порта": "Port stock", "Склада здесь нет": "No warehouse here", "Склонность:": "Inclination:", "Скорость": "Speed", "Слоновая кость": "Ivory", "Слот": "Slot", "Смелый": "the Bold", "Смирна": "Smyrna", "Управляющие складов": "Warehouse wardens", "Управляющий": "Warden", "Управляющий продаёт товары со склада, когда цена достигает целевой (её можно менять кнопками": "The warden sells goods from the warehouse when the price reaches the target (you can change it with the buttons", "Управляющий:": "Warden:", "Сначала купите склад (раздел «Склад» во вкладке «Компания»).": "First buy a warehouse (the «Warehouse» tab).", "Снять": "Remove", "Соль": "Salt", "Сомалийские пираты": "Somali pirates", "Состояние": "Condition", "Софала": "Sofala", "Сохранения": "Saves", "Сохранить": "Save", "Специи": "Spices", "Спокойно.": "Quiet.", "Сражаться": "Fight", "Средиземное море": "Mediterranean Sea", "Средиземноморье": "Mediterranean", "Срок": "Due", "Старый": "the Old", "Статус": "Status", "Стоимость:": "Cost:", "Стокгольм": "Stockholm", "Струг": "Strug", "Судно": "Ship", "Судно «": "Ship «", "Судно идёт мирно.": "The ship is peaceful.", "Судно компании «": "Company ship «", "Сукно": "Cloth", "Султанский галеон": "Sultan’s Galleon", "Сумма": "Amount", "Сурат": "Surat", "Счастливчик": "the Lucky", "Сэкибунэ": "Sekibune", "Сюинсэн": "Shuinsen", "Сямэнь": "Xiamen", "Таверна": "Tavern", "Тайфуны Южно-Китайского моря": "Typhoons of the South China Sea", "Теперь она ваш враг: её корабли будут нападать на вас.": "Now it is your enemy: its ships will attack you.", "Тип": "Type", "Тихий океан": "Pacific Ocean", "Товар": "Goods", "Только караваном": "Caravan only", "Томас": "Thomas", "Торговая компания": "Trading company", "Торговец": "Merchant", "Торговые пути 1640 года": "Trade routes of 1640", "Торговый дом": "Trading House", "Торговый дом «": "Trading House «", "Торговый дом Строгановых": "Stroganov Trading House", "Торунь": "Toruń", "Тренд": "Trend", "Три Короны": "Three Crowns", "Трюм": "Hold", "Тунис": "Tunis", "У вас нет корабля. Купите его на верфи (вкладка «Верфь»), нажав на свой порт.": "You have no ship. Buy one at the shipyard («Shipyard» tab) by clicking your port.", "Уильям": "William", "Уплыть (шанс": "Flee (chance", "Фарфор": "Porcelain", "Флейт": "Fluyt", "Форт Зеландия": "Fort Zeelandia", "Фортуна": "Fortuna", "Франкфурт": "Frankfurt", "Франция": "France", "Французская торговая компания": "French Trading Company", "Фрегат": "Frigate", "Фучуань": "Fuchuan", "Фёдор": "Fyodor", "Фёдор Строганов": "Fyodor Stroganov", "Ханс": "Hans", "Ханчжоу": "Hangzhou", "Хендрик": "Hendrik", "Хлеб": "Grain", "Холмогоры": "Kholmogory", "Хольк": "Hulk", "Хромой": "the Lame", "Хугли": "Hooghly", "Цель": "Target", "Цена": "Price", "Цена в": "Price in", "Цена зависит от запасов в порту и сдвигается вашими сделками. Зелёная цена — дёшево, красная — дорого.": "The price depends on the stock in port and moves with your trades. A green price is cheap, a red one is expensive.", "Цена на «": "Price of «", "Цена сейчас": "Price now", "Циклоны Бенгальского залива": "Cyclones of the Bay of Bengal", "Циклоны Мозамбикского пролива": "Cyclones of the Mozambique Channel", "Чай": "Tea", "Чит-код:": "Cheat code:", "Краденое": "Stolen goods", "Фальшивые монеты": "Counterfeit coins", "Древности и реликвии": "Antiquities and relics", "Секретные карты": "Secret charts", "Опиум": "Opium", "Запрещённые книги": "Banned books", "Яд и зелья": "Poisons and potions", "Пенька": "Hemp", "Лён": "Flax", "Смола и дёготь": "Pitch and tar", "Парусина": "Canvas", "Индиго": "Indigo", "Кошениль": "Cochineal", "Хлопок-сырец": "Raw cotton", "Шёлк-сырец": "Raw silk", "Перец": "Pepper", "Корица": "Cinnamon", "Гвоздика": "Cloves", "Мускатный орех": "Nutmeg", "Жемчуг": "Pearls", "Олово": "Tin", "Свинец": "Lead", "Ртуть": "Mercury", "Кожа и шкуры": "Hides and skins", "Китовый жир": "Whale oil", "Цитрусы": "Citrus fruit", "Пеньковые поля": "Hemp fields", "Льняные поля": "Flax fields", "Смолокурня": "Tar works", "Плантация индиго": "Indigo plantation", "Плантация кошенили": "Cochineal plantation", "Хлопковые поля": "Cotton fields", "Хлопковая плантация": "Cotton plantation", "Шелководство": "Sericulture", "Плантация перца": "Pepper plantation", "Коричные рощи": "Cinnamon groves", "Гвоздичные сады": "Clove gardens", "Мускатные рощи": "Nutmeg groves", "Жемчужный промысел": "Pearl fishery", "Оловянный рудник": "Tin mine", "Свинцовый рудник": "Lead mine", "Ртутный рудник": "Mercury mine", "Скотоводство (кожа и шкуры)": "Cattle ranching (hides)", "Китобойный промысел": "Whaling", "Цитрусовые сады": "Citrus orchards", "Ситцевая мануфактура": "Calico manufactory", "Шелкоткацкая мануфактура": "Silk weaving manufactory", "Парусинная мануфактура": "Canvas manufactory", "Фарфоровая мануфактура": "Porcelain manufactory", "⚙ Настройки": "⚙ Settings", "🎁 Передать городу со склада:": "🎁 Give to the city from the warehouse:", "Передать": "Give", "всё": "all", "Чтобы передавать городу материалы, нужен ваш склад в этом городе.": "To give materials to the city you need your warehouse here.", "🎁 Передать городу материалы: на складе пусто.": "🎁 Give materials to the city: the warehouse is empty.", "Сначала начните игру.": "Start a game first.", "Получено 1 000 000 золота.": "Received 1,000,000 gold.", "Чума в": "Plague in", "Чёрная Вдова": "Black Widow", "Чёрное море": "Black Sea", "Чёрный Дракон": "Black Dragon", "Шведская Южная компания": "Swedish South Company", "Швеция": "Sweden", "Шторм": "Storm", "Шторм!": "Storm!", "Шторм: судно «": "Storm: the ship «", "Шёлк": "Silk", "Экипаж": "Crew", "Элизабет Бейкер": "Elizabeth Baker", "Эльмина": "Elmina", "Ю": "S", "Юго-западный муссон": "Southwest monsoon", "Южно-Китайское море": "South China Sea", "Язык /": "Language /", "Яков": "Jacob", "Якутск": "Yakutsk", "Ян": "Jan", "Ян ван Дейк": "Jan van Dijk", "Янтарь": "Amber", "Япония": "Japan", "Японское море": "Sea of Japan", "Ярославль": "Yaroslavl", "августа": "August", "апреля": "April", "апреля 1640 года.": "April 1640.", "банк": "bank", "банк города": "bank of", "будет во льдах. Дождитесь оттепели.": "will be frozen. Wait for the thaw.", "в": "in", "в море": "at sea", "в порту": "in port", "в пути в": "en route to", "ваш офис": "your office", "ваш)": "yours)", "везёт груз на склад в": "carries cargo to the warehouse in", "верфь": "shipyard", "внести всё": "deposit all", "внутренний город": "inland town", "возвращается": "returning", "вошёл в моду товар «": "became fashionable: «", "враги:": "enemies:", "встречный муссон": "headwind monsoon", "вступает в наследство: старый": "takes up the inheritance: an old", "всё": "all", "всё, что есть": "all you have", "вы получили в наследство старый": "you inherited an old", "выгрузило": "unloaded", "выручка": "revenue", "вышло из": "left", "главный": "main", "год.": "year.", "город на реке": "river town", "груза и": "cargo and", "да": "yes", "декабря": "December", "день": "day", "день)": "day)", "дефицит": "shortage", "дешевеет.": "gets cheaper.", "дн.": "days", "дн. (жалованье команде выплачено).": "days (the crew’s wages were paid).", "дн. в порту.": "days in port.", "дн. пути": "days of travel", "дн.)": "days)", "до": "until", "дождь": "rain", "долг": "debt", "долги отца — 10 000.": "father’s debts — 10,000.", "дорога": "road", "дорожает.": "gets more expensive.", "доставить пассажира в": "deliver a passenger to", "ед.": "pcs.", "ед. «": "pcs. «", "ед. Зимой и в распутицу дороги медленнее, на дорогах возможны разбойники.": "pcs. In winter and in the spring/autumn mud season the roads are slower, and bandits are possible on the roads.", "ед. груза в": "pcs. of cargo in", "ед. груза на склад в": "pcs. of cargo to the warehouse in", "ед. груза.": "pcs. of cargo.", "ед. товара).": "pcs. of goods).", "ждёт в": "waits in", "за": "for", "забрали груз, золото и сам корабль. Вас высадили в порту": "took the cargo, the gold and the ship itself. You were put ashore in the port of", "забрать всё": "take all", "закован льдом — выход невозможен до оттепели. Можно переждать.": "is frozen — departure is impossible until the thaw. You can wait.", "закрыт льдом: вы зимовали в бухте": "is closed by ice: you wintered in the bay for", "залп": "volley", "залп — корпус противника": "volley — enemy hull", "зол. в день.": "gold per day.", "зол.)": "gold)", "зол., вместимость": "gold, capacity", "золота": "gold", "золота — на самый дешёвый корабль местной верфи («": "gold — enough for the cheapest ship at the local shipyard («", "золота.": "gold.", "золота. После этого склады становятся офисами, склад, где вы открыли компанию, — главным офисом. Можно покупать корабли компании с капитанами, которые сами торгуют, и нанимать управляющих. Город получает налоги и богатеет.": "gold. After that the warehouses become offices, and the warehouse where you opened the company becomes the head office. You can buy company ships with captains who trade on their own, and hire wardens. The city receives taxes and grows rich.", "золота. Ставка 1,5% в месяц, срок 180 дней. Лимит зависит от процветания города, вашего корабля и офисов.": "gold. Rate 1.5% per month, term 180 days. The limit depends on the city’s prosperity, your ship and your offices.", "золотых в кошельке. Торгуйте, плавайте, расплачивайтесь с кредиторами — а потом, быть может, создайте собственную торговую компанию.": "gold in your purse. Trade, sail, pay off your creditors — and then perhaps found your own trading company.", "и долги отца на 10 000. Нажмите на порт на карте, чтобы отплыть. Колесо мыши — масштаб, перетаскивание — сдвиг.": "and your father’s debts of 10,000. Click a port on the map to set sail. Mouse wheel — zoom, drag — pan.", "идёт война: растёт спрос на железо и лес.": "war is raging: demand for iron and timber is rising.", "идёт ко дну!": "goes to the bottom!", "идёт на абордаж.": "goes in to board.", "идёт туда": "going out", "из 10 000": "out of 10,000", "избыток": "surplus", "июля": "July", "июня": "June", "казна": "treasury", "казна компании:": "company treasury:", "капитан": "captain", "капитан —": "captain —", "код": "code", "команда": "crew", "компас": "compass", "конфисковал часть груза в счёт долга:": "confiscated part of the cargo to pay the debt:", "корпус": "hull", "кредит:": "loan:", "кредиты банков:": "bank loans:", "лёгкий бриз": "light breeze", "лёд": "ice", "макс": "max", "мало": "little", "марта": "March", "мастер верфи": "shipyard master", "мая": "May", "мес.)": "mo.)", "мест. Жалованье команды —": "places. Crew wages —", "много": "a lot", "может ходить по рекам": "can sail rivers", "можно добраться только караваном: откройте порт": "can only be reached by caravan: open the port", "мощь": "power", "на": "on", "на борт 10": "on board 10", "на склад)": "to the warehouse)", "награда": "reward", "назначен управляющим склада в": "appointed warden of the warehouse in", "напоминают о просроченном долге. Груза для конфискации у вас нет.": "remind you of the overdue debt. You have no cargo to confiscate.", "неверный формат сохранения": "invalid save format", "нет": "no", "нет корабля": "no ship", "нет. Наймите управляющего в таверне.": "none. Hire a warden in the tavern.", "норма": "normal", "ноября": "November", "облачно": "cloudy", "ограбили разбойники: потеряно": "robbers robbed it: lost", "октября": "October", "ориентировочно": "approximately", "остались с вами.": "stayed with you.", "отправлен в": "sent to", "отправлен на склад.": "sent to the warehouse.", "офис": "office", "по реке)": "by river)", "погашен полностью!": "fully repaid!", "погашен.": "repaid.", "под 1,5% в месяц на 180 дней.": "at 1.5% per month for 180 days.", "получено": "received", "попутный муссон": "favorable monsoon", "порт": "port", "потери экипажа": "crew losses", "потеряло": "lost", "потрёпанный штормами, с командой из": "battered by storms, with a crew of", "прибыль": "profit", "пришёл большой караван:": "a large caravan has arrived:", "продал": "sold", "продало": "sold", "продать 10": "sell 10", "пропало в море вместе с капитаном": "vanished at sea along with captain", "просрочен)": "overdue)", "против": "against", "прочность:": "strength:", "пусто": "empty", "пушки": "guns", "разбросанных по портам мира. Кредиторы ждут в верфях и тавернах — каждый хочет вернуть своё. Срок — полтора года: после него кредиторы вправе отбирать часть груза в портах своей страны.": "scattered across the ports of the world. Creditors wait in shipyards and taverns — each wants his own back. The term is a year and a half: after that creditors have the right to seize part of your cargo in the ports of their country.", "река": "river", "речное плавание": "river voyage", "рост": "growth", "с грузом": "with cargo", "с корабля": "from ship", "свежий ветер": "fresh wind", "свободен": "free", "сентября": "September", "склад 10": "warehouse 10", "склад в": "warehouse in", "скорость": "speed", "слишком велик для рек": "too large for rivers", "слишком велик для рек. Нужен Баркас или Каравелла, либо отправьте караван.": "too large for rivers. You need a Barque or a Caravel, or send a caravan.", "снегопад": "snowfall", "со склада": "from warehouse", "сохранено": "saved", "спрос растёт.": "demand is rising.", "таверна": "tavern", "теряет дух и сдаётся!": "loses heart and surrenders!", "тонет!": "is sinking!", "торговля замирает.": "trade is grinding to a halt.", "трактирщик": "innkeeper", "требует вернуть": "demands repayment of", "трюм": "hold", "туман": "fog", "упала вдвое: «": "fell by half: «", "упала вдвое: груз судна «": "fell by half: the cargo of the ship «", "февраля": "February", "хлеб дешевеет.": "grain gets cheaper.", "хлеб дорожает.": "grain gets more expensive.", "ходит по рекам": "sails rivers", "человек, и": "people, and", "штиль": "calm", "шторм": "storm", "штормовое предупреждение": "storm warning", "января": "January", "ясно": "clear", "Мастер верфи": "Shipyard master", "Трактирщик": "Innkeeper", "авто": "auto", "все": "all", "миль": "miles", "Скорость времени в море": "Time speed at sea", "Пауза (пробел)": "Pause (space)", "В его трюме:": "On board the enemy ship:", "Вы откупились от пиратов: отдано": "You bought off the pirates: paid", "Груз в трюм": "Cargo to hold", "Груз захваченного корабля продан за": "The captured ship’s cargo was sold for", "Груз на склад": "Cargo to warehouse", "Если груз не поместится в ваш трюм, он останется на захваченном корабле, и вы отбуксируете его в порт.": "If the cargo does not fit in your hold, it will stay on the captured ship and you will tow it to port.", "Забрать только добычу": "Take the loot only", "Захватить корабль": "Capture the ship", "Захваченные корабли": "Captured ships", "Захваченные корабли идут за вами на буксире, поэтому вы плывёте медленнее. Здесь их можно починить, продать вместе с грузом или разгрузить.": "Captured ships follow you in tow, so you sail more slowly. Here you can repair them, sell them with their cargo or unload them.", "Захваченный корабль «": "Captured ship «", "Захваченных кораблей на буксире:": "Captured ships in tow:", "Корабль «": "Ship «", "Не хватает матросов для призовой команды.": "Not enough sailors for a prize crew.", "Откупиться (": "Pay off (", "Оценка": "Value", "Перегружено": "Transferred", "Пираты отвергли выкуп и атакуют!": "The pirates rejected the ransom and attack!", "Призовая команда:": "Prize crew:", "Продать груз": "Sell cargo", "Продать корабль": "Sell ship", "Противник сдался. Можно захватить корабль «": "The enemy has surrendered. You can capture the ship «", "Противник сдался: можно захватить корабль.": "The enemy surrendered: the ship can be captured.", "С захваченными кораблями на буксире нельзя идти по рекам: сначала продайте их.": "You cannot go up rivers with captured ships in tow: sell them first.", "груз — ещё": "cargo — another", "груза)": "of cargo)", "ед.)": "pcs.)", "захвачен и идёт на буксире": "captured and in tow", "золота и четверть груза.": "gold and a quarter of the cargo.", "золото:": "gold:", "матр.": "sailors.", "починен за": "repaired for", "продан за": "sold for", "с грузом (": "with cargo (", "цена около": "worth about", "В этом городе нет мастерской.": "This town has no workshop.", "Внешний вид": "Appearance", "Корабль переименован: «": "Ship renamed: «", "Корабль улучшен:": "Ship upgraded:", "Корпус:": "Hull:", "Кубрик": "Crew quarters", "Максимум": "Maximum", "Мастерская": "Workshop", "Мастерская:": "Workshop:", "Название корабля сброшено.": "Ship name reset.", "Назвать": "Rename", "Паруса и такелаж": "Sails and rigging", "Паруса:": "Sails:", "Расширение трюма": "Hold expansion", "У вас нет корабля.": "You have no ship.", "Улучшение": "Upgrade", "Улучшения": "Upgrades", "Улучшения остаются с кораблём. При продаже корабля часть потраченного возвращается.": "Upgrades stay with the ship. When the ship is sold, part of the cost is returned.", "Улучшить": "Upgrade", "Уровень": "Level", "Усиление корпуса": "Hull reinforcement", "Флаг:": "Flag:", "Эффект": "Effect", "ед. трюма за уровень": "hold units per level", "команда до": "crew up to", "мест для команды за уровень": "crew places per level", "прочности за уровень": "durability per level", "пушки за уровень": "guns per level", "скорости за уровень": "speed per level", "уровень": "level", "Акапулько": "Acapulco", "Америка": "Americas", "Арика": "Arica", "Баия": "Bahia", "Бостон": "Boston", "Бразилия": "Brazil", "Бриджтаун": "Bridgetown", "Буэнос-Айрес": "Buenos Aires", "Вальпараисо": "Valparaíso", "Веракрус": "Veracruz", "Гавана": "Havana", "Джеймстаун": "Jamestown", "Империя Великих Моголов": "Mughal Empire", "Кальяо": "Callao", "Карибские корсары": "Caribbean corsairs", "Карибское море": "Caribbean Sea", "Картахена": "Cartagena", "Квебек": "Québec", "Ла-Плата": "La Plata", "Мексиканский залив": "Gulf of Mexico", "Мехико": "Mexico City", "Мыс Горн": "Cape Horn", "Новая Англия": "New England", "Новая Гранада": "New Granada", "Новая Испания": "New Spain", "Новая Франция": "New France", "Новый Амстердам": "New Amsterdam", "Ньюфаундлендские шторма": "Newfoundland storms", "Панама": "Panama", "Персия": "Persia", "Перу": "Peru", "Польша": "Poland", "Портобело": "Portobelo", "Потоси": "Potosí", "Ресифи": "Recife", "Рио-де-Жанейро": "Rio de Janeiro", "СЕВЕРНАЯ АМЕРИКА": "NORTH AMERICA", "Санто-Доминго": "Santo Domingo", "Саргассово море": "Sargasso Sea", "Сахар": "Sugar", "Священная Римская империя": "Holy Roman Empire", "Сиам": "Siam", "Табак": "Tobacco", "Ураганы Карибского моря": "Caribbean hurricanes", "Флаг страны": "Country flag", "ЮЖНАЯ АМЕРИКА": "SOUTH AMERICA", "Австро-турецкая война": "Austro-Turkish War", "Английский Навигационный акт ударил по голландскому посредничеству в торговле.": "The English Navigation Act struck at Dutch middleman trade.", "Англичане захватили Новый Амстердам и назвали его Нью-Йорком.": "The English captured New Amsterdam and renamed it New York.", "Англичане захватили Ямайку у испанцев: в Карибском море множатся корсары.": "The English seized Jamaica from the Spanish: corsairs multiply in the Caribbean.", "Англо-испанская война": "Anglo-Spanish War", "Бирма": "Burma", "Бирмано-сиамская война": "Burmese–Siamese War", "Браганса.": "Braganza.", "В Англии казнён Карл": "In England King Charles", "В Англии началась гражданская война между королём и парламентом.": "Civil war broke out in England between the king and Parliament.", "В Лондоне бушует Великая чума: торговля замерла.": "The Great Plague rages in London: trade has stopped.", "В портах воюющей страны нельзя купить и улучшить пушки, оружие, порох и железо дороже на 80%, корабли дороже на 50%. Корабли воюющих держав при встрече нападают друг на друга.": "In the ports of a country at war you cannot buy or upgrade cannons; arms, gunpowder and iron cost 80% more and ships 50% more. Ships of warring powers attack each other when they meet.", "В стране «": "In the country «", "В стране идёт война": "The country is at war", "В стране идёт война: пушки здесь не продаются.": "The country is at war: cannons are not for sale here.", "Ваши страны воюют — они нападают.": "Your countries are at war — they attack.", "Великая Турецкая война": "Great Turkish War", "Великий лондонский пожар уничтожил склады и пол-города.": "The Great Fire of London destroyed warehouses and half the city.", "Вестфальский мир закончил Тридцатилетнюю войну; торговля в Германии оживает.": "The Peace of Westphalia ended the Thirty Years’ War; trade in Germany revives.", "Война за независимость Португалии": "Portuguese Restoration War", "Война окончена:": "War ended:", "Война — нет в продаже": "War — not for sale", "Война:": "War:", "Восстание Хмельницкого охватило Украину: хлебная торговля на Балтике нарушена.": "Khmelnytsky’s uprising engulfed Ukraine: the Baltic grain trade is disrupted.", "Восьмидесятилетняя война": "Eighty Years’ War", "Вторая англо-голландская война": "Second Anglo-Dutch War", "Генри Морган разграбил Портобело.": "Henry Morgan sacked Portobelo.", "Голландско-бантамская война": "Dutch–Bantam War", "Голландско-португальская война": "Dutch–Portuguese War", "Голландцев переселили на остров Дэдзима: Япония закрылась для остальных иностранцев.": "The Dutch were moved to the island of Dejima: Japan closed to other foreigners.", "Голландцы взяли Коломбо и вытеснили португальцев с Цейлона.": "The Dutch took Colombo and drove the Portuguese out of Ceylon.", "Голландцы взяли Кочин: португальское владычество на Малабаре рухнуло.": "The Dutch took Cochin: Portuguese rule on the Malabar coast collapsed.", "Голландцы потеряли Бразилию: Ресифи взяли португальцы.": "The Dutch lost Brazil: the Portuguese took Recife.", "Голландцы с союзниками из Джохора взяли Малакку у португальцев.": "The Dutch and their Johor allies took Malacca from the Portuguese.", "Густава": "Gustav", "Датско-шведская война Торстенсона": "Torstenson’s Dano-Swedish War", "Деволюционная война": "War of Devolution", "Девятилетняя война": "Nine Years’ War", "Действует до": "Lasts until", "Деканские войны Аурангзеба": "Aurangzeb’s Deccan wars", "Идущие войны": "Wars in progress", "Испанский: Европа готовится к войне за его наследство.": "of Spain: Europe is preparing for a war over his inheritance.", "Колонга изгнал голландцев с Тайваня: Форт Зеландия перешёл к Китаю.": "Koxinga drove the Dutch from Taiwan: Fort Zeelandia passed to China.", "Команде выдали ром: дух матросов поднят на месяц.": "The crew was given rum: morale is raised for a month.", "Корабль враждебной державы атакует!": "A ship of a hostile power attacks!", "Корсарский бриг": "Corsair Brig", "Критская война": "Cretan War", "Макассарская война": "Makassar War", "Моголо-сефевидская война за Кандагар": "Mughal–Safavid War for Kandahar", "Морган взял и разорил Панаму.": "Morgan took and ravaged Panama.", "На борту рома:": "Rum on board:", "Началась война:": "War began:", "Недавние события": "Recent events", "Оманцы осадили Форт Иисус в Момбасе.": "The Omanis besieged Fort Jesus in Mombasa.", "Оманцы против португальцев: Маскат": "Omanis against the Portuguese: Muscat", "Оружие": "Arms", "Осада Форта Зеландия": "Siege of Fort Zeelandia", "Осада Форта Иисус в Момбасе": "Siege of Fort Jesus in Mombasa", "Османы взяли Кандию: Крит потерян для Венеции.": "The Ottomans took Candia: Crete is lost to Venice.", "Османы разбиты под Веной: начинается их отступление.": "The Ottomans were defeated at Vienna: their retreat begins.", "Падение Мин и завоевание Китая маньчжурами": "Fall of the Ming and Manchu conquest of China", "Первая англо-голландская война": "First Anglo-Dutch War", "Пиратский фрегат": "Pirate Frigate", "Пиратский шлюп": "Pirate Sloop", "Пираты запомнили щедрого торговца: до": "The pirates remember a generous merchant: until", "Пираты кредитов не дают.": "Pirates do not give loans.", "Пираты щадят вас до": "Pirates spare you until", "Повстанцы взяли Пекин, династия Мин пала. Маньчжуры идут на юг.": "Rebels took Beijing and the Ming dynasty fell. The Manchus march south.", "Пока тихо.": "All quiet so far.", "Порох": "Gunpowder", "Португалия провозгласила независимость от Испании: королём стал Иоанн": "Portugal declared independence from Spain: the new king was John", "Продать пушку (+": "Sell a cannon (+", "Пушка продана за": "Cannon sold for", "Речь Посполитая": "the Polish–Lithuanian Commonwealth", "Ром": "Rum", "Ром для команды": "Rum for the crew", "Русско-польская война": "Russo-Polish War", "Русско-турецкая война за Чигирин": "Russo-Turkish War for Chyhyryn", "Русско-турецкая война: Азовские походы": "Russo-Turkish War: the Azov campaigns", "Сале": "Salé", "Северная война Карла": "Northern War of Charles", "Сейчас мир.": "Peace for now.", "Сканская война": "Scanian War", "Славная революция: Вильгельм Оранский стал королём Англии.": "Glorious Revolution: William of Orange became King of England.", "Тортуга": "Tortuga", "Третья англо-голландская война": "Third Anglo-Dutch War", "Тридцатилетняя война": "Thirty Years’ War", "Угостить команду": "Treat the crew", "Умер Карл": "Death of King Charles", "Флагман корсаров": "Corsair Flagship", "Франко-голландская война": "Franco-Dutch War", "Франко-испанская война": "Franco-Spanish War", "Хроника": "Chronicle", "Чарка поднимает дух команды на месяц (нужно": "A tot of rum lifts the crew’s morale for a month (needs", "Шиваджи коронован: поднимается Маратхская держава.": "Shivaji is crowned: the Maratha power rises.", "Шиваджи разграбил Сурат: торговля в городе нарушена.": "Shivaji sacked Surat: trade in the city is disrupted.", "Ян ван Рибек основал в Кейптауне станцию снабжения для кораблей ВОК.": "Jan van Riebeeck founded a supply station for VOC ships in Cape Town.", "ед.).": "pcs.).", "и": "and", "идёт война: оружие, порох и железо дороже на 80%, корабли — на 50%, пушки не продаются.": "is at war: arms, gunpowder and iron cost 80% more, ships 50% more, and cannons are not for sale.", "маньчжурские войска": "Manchu forces", "маратхи и султанаты Декана": "the Marathas and the Deccan sultanates", "они нападают на вас реже.": "they attack you less often.", "противников": "enemies", "с": "since", "страна стала республикой.": "the country became a republic.", "Андрусовское перемирие: Россия вернула Смоленск и получила Киев.": "Truce of Andrusovo: Russia regained Smolensk and received Kyiv.", "Бахчисарайский мир: Россия закрепила за собой Левобережную Украину.": "Treaty of Bakhchisarai: Russia secured Left-Bank Ukraine.", "Русские войска взяли Азов: Россия выходит к южным морям.": "Russian troops took Azov: Russia reaches the southern seas.", "Константинопольский мир: Азов остаётся за Россией.": "Treaty of Constantinople: Azov remains with Russia.", "Россия победила: мир заключён на её условиях.": "Russia won: peace was concluded on her terms.", "перешёл к России.": "passed to Russia.", "Россия побеждает": "Russia is winning", "Александр Второй стал императором России.": "Alexander II became Emperor of Russia.", "Александр Первый стал императором России.": "Alexander I became Emperor of Russia.", "Александр Третий стал императором России.": "Alexander III became Emperor of Russia.", "Американские колонии объявили независимость. Испанцы основали Сан-Франциско.": "The American colonies declared independence. The Spanish founded San Francisco.", "Англичане взяли Малакку по договору с голландцами.": "The English took Malacca under a treaty with the Dutch.", "Англичане взяли у голландцев Коломбо.": "The English took Colombo from the Dutch.", "Англичане заняли Гонконг.": "The English occupied Hong Kong.", "Англичане окончательно заняли Кейптаун.": "The English finally took Cape Town.", "Англичане основали Галифакс на берегу Новой Шотландии.": "The English founded Halifax on the coast of Nova Scotia.", "Англичане основали Калькутту на реке Хугли.": "The English founded Calcutta on the Hooghly River.", "Англичане основали Сидней: начало колонизации Австралии.": "The English founded Sydney: the colonization of Australia begins.", "Англичане основали Чарльстон в Каролине.": "The English founded Charleston in Carolina.", "Англия и Шотландия объединились в Великобританию.": "England and Scotland united as Great Britain.", "Англо-американская война": "Anglo-American War", "Анна стала королевой Англии.": "Anne became Queen of England.", "Аргентина провозгласила независимость.": "Argentina declared independence.", "Атомные бомбы упали на Хиросиму и Нагасаки.": "Atomic bombs fell on Hiroshima and Nagasaki.", "Балкер": "Bulk Carrier", "Белл изобрёл телефон.": "Bell invented the telephone.", "Битва при Аякучо: Перу стало свободным.": "Battle of Ayacucho: Peru became free.", "Бразилия провозгласила независимость.": "Brazil declared independence.", "Братья Райт совершили первый полёт на самолёте.": "The Wright brothers made the first airplane flight.", "Бриг": "Brig", "Британия проголосовала за выход из Евросоюза.": "Britain voted to leave the European Union.", "В Калифорнии нашли золото: начинается золотая лихорадка.": "Gold was found in California: the gold rush begins.", "В России пала монархия: Николай Второй отрёкся от престола.": "The monarchy fell in Russia: Nicholas II abdicated.", "В США началась Гражданская война.": "The Civil War began in the United States.", "Ванкувер": "Vancouver", "Ванкувер вырос у конца Канадской Тихоокеанской железной дороги.": "Vancouver grew up at the end of the Canadian Pacific Railway.", "Ватерлоо и Венский конгресс переустроили Европу.": "Waterloo and the Congress of Vienna remade Europe.", "Вблизи Дакара основан французский форт: растёт колониальная Африка.": "A French fort was founded near Dakar: colonial Africa grows.", "Великая Северная война": "Great Northern War", "Версальский мир завершил Первую мировую войну.": "The Treaty of Versailles ended the First World War.", "Версальский мир: США получили независимость.": "Treaty of Paris: the United States won independence.", "Взятие Бастилии: началась Французская революция.": "The storming of the Bastille: the French Revolution began.", "Виктория взошла на британский престол.": "Victoria ascended the British throne.", "Владивосток": "Vladivostok", "Война во Вьетнаме": "Vietnam War", "Война за австрийское наследство": "War of the Austrian Succession", "Война за испанское наследство": "War of the Spanish Succession", "Война за независимость США": "American War of Independence", "Вторая мировая война": "Second World War", "Вторая опиумная война": "Second Opium War", "Галифакс": "Halifax", "Георг Первый Ганноверский стал королём Великобритании.": "George I of Hanover became King of Great Britain.", "Георг Пятый стал королём Великобритании.": "George V became King of Great Britain.", "Георг Третий стал королём Великобритании.": "George III became King of Great Britain.", "Гитлер стал канцлером Германии.": "Hitler became Chancellor of Germany.", "Гонконг": "Hong Kong", "Гонконг возвращён Китаю.": "Hong Kong was returned to China.", "Грузовой пароход": "Cargo Steamer", "Дакар": "Dakar", "Доминиканская республика стала независимой.": "The Dominican Republic became independent.", "Екатерина Вторая взошла на русский престол.": "Catherine II ascended the Russian throne.", "Елизавета Вторая стала королевой.": "Elizabeth II became Queen.", "Закончилась война во Вьетнаме.": "The Vietnam War ended.", "Запущен первый искусственный спутник Земли.": "The first artificial Earth satellite was launched.", "Индия и Пакистан обрели независимость.": "India and Pakistan gained independence.", "Индия перешла под власть британской Короны.": "India passed under the rule of the British Crown.", "Индия присоединила Гоа.": "India annexed Goa.", "Индонезия получила независимость от Голландии.": "Indonesia won independence from the Netherlands.", "Испано-американская война": "Spanish–American War", "Испанцы основали Монтевидео.": "The Spanish founded Montevideo.", "Июльская революция: Луи-Филипп стал королём французов.": "July Revolution: Louis-Philippe became King of the French.", "Каботажный пароход": "Coastal Steamer", "Казнён Людовик Шестнадцатый.": "Louis XVI was executed.", "Калькутта": "Calcutta", "Карл Двенадцатый стал королём Швеции.": "Charles XII became King of Sweden.", "Китайско-японская война": "Sino-Japanese War", "Колумбия стала независимой.": "Colombia became independent.", "Колёсный пароход": "Paddle Steamer", "Контейнеровоз": "Container Ship", "Контейнеровоз перегородил Суэцкий канал.": "A container ship blocked the Suez Canal.", "Корейская война": "Korean War", "Крах на нью-йоркской бирже: началась Великая депрессия.": "The New York stock market crashed: the Great Depression began.", "Крымская война": "Crimean War", "Латинская Америка": "Latin America", "Люди высадились на Луне.": "Humans landed on the Moon.", "Людовик Пятнадцатый стал королём Франции.": "Louis XV became King of France.", "Людовик Четырнадцатый взял власть в свои руки: Франция становится сильнейшей державой Европы.": "Louis XIV took power into his own hands: France becomes the strongest power in Europe.", "Людовик Четырнадцатый стал королём Франции: начинается эпоха Короля-Солнца.": "Louis XIV became King of France: the age of the Sun King begins.", "Людовик Шестнадцатый стал королём Франции.": "Louis XVI became King of France.", "Мегаконтейнеровоз": "Mega Container Ship", "Мексика стала независимой.": "Mexico became independent.", "Мексика уступила Калифорнию США.": "Mexico ceded California to the United States.", "Монтевидео": "Montevideo", "Муссолини пришёл к власти в Италии.": "Mussolini came to power in Italy.", "Наполеон Бонапарт стал первым консулом Франции.": "Napoleon Bonaparte became First Consul of France.", "Наполеон Третий провозглашён императором французов.": "Napoleon III was proclaimed Emperor of the French.", "Наполеон вторгся в Россию и потерпел крах.": "Napoleon invaded Russia and met disaster.", "Наполеон провозглашён императором французов.": "Napoleon was proclaimed Emperor of the French.", "Наполеоновские войны": "Napoleonic Wars", "Начался мировой финансовый кризис.": "The global financial crisis began.", "Начато строительство Суэцкого канала.": "Construction of the Suez Canal began.", "Нерчинский договор установил границу России и Китая.": "The Treaty of Nerchinsk set the border between Russia and China.", "Николай Второй стал императором России.": "Nicholas II became Emperor of Russia.", "Николай Первый стал императором России.": "Nicholas I became Emperor of Russia.", "Новая карта торговых путей": "A New Map of the Trade Routes", "Новая эпоха в судостроении: на верфях появились новые типы судов.": "A new era in shipbuilding: new types of ships have appeared at the yards.", "Новый Орлеан": "New Orleans", "Объединение Италии; в России отменено крепостное право.": "Italy was unified; serfdom was abolished in Russia.", "Одесса": "Odessa", "Океанский лайнер": "Ocean Liner", "Океанский пароход": "Ocean Steamer", "Основан Банк Англии.": "The Bank of England was founded.", "Основана Компания Гудзонова залива: англичане идут за мехами на север.": "The Hudson’s Bay Company was founded: the English go north for furs.", "Основана Одесса.": "Odessa was founded.", "Основана Организация Объединённых Наций.": "The United Nations was founded.", "Основана Саванна: английская колония Джорджия.": "Savannah was founded: the English colony of Georgia.", "Отдалить": "Zoom out", "Открыт Панамский канал: пути Атлантики и Тихого океана соединены.": "The Panama Canal opened: the Atlantic and the Pacific are connected.", "Открыт Суэцкий канал.": "The Suez Canal opened.", "Павел Первый стал императором России.": "Paul I became Emperor of Russia.", "Падение Наполеона: Людовик Восемнадцатый вернулся на престол.": "Napoleon fell: Louis XVIII returned to the throne.", "Пала Берлинская стена.": "The Berlin Wall fell.", "Пандемия остановила мировую торговлю.": "The pandemic brought world trade to a halt.", "Парижский договор: Манила и Куба вышли из-под власти Испании.": "Treaty of Paris: Manila and Cuba passed out of Spanish rule.", "Парижский мир: Франция уступила Канаду Англии.": "Peace of Paris: France ceded Canada to England.", "Пароходофрегат": "Steam Frigate", "Пассажирский лайнер": "Passenger Liner", "Первая мировая война": "First World War", "Первая опиумная война": "First Opium War", "Погиб Титаник.": "The Titanic sank.", "Приблизить": "Zoom in", "Провозглашена Германская империя.": "The German Empire was proclaimed.", "Провозглашена Китайская Народная Республика.": "The People’s Republic of China was proclaimed.", "Пётр Первый основал Санкт-Петербург: у России появился порт на Балтике.": "Peter I founded Saint Petersburg: Russia gains a port on the Baltic.", "Пётр Первый провозглашён императором России.": "Peter I was proclaimed Emperor of Russia.", "Пётр Первый стал царём России.": "Peter I became Tsar of Russia.", "Распался Советский Союз.": "The Soviet Union dissolved.", "Революции охватили Европу.": "Revolutions swept Europe.", "Реставрация: Карл Второй вернулся на английский престол.": "Restoration: Charles II returned to the English throne.", "Россия основала Владивосток.": "Russia founded Vladivostok.", "Россия присоединила Крым и основала Севастополь.": "Russia annexed Crimea and founded Sevastopol.", "Русско-турецкая война (Прутский и Белградский походы)": "Russo-Turkish War (the Prut and Belgrade campaigns)", "Русско-турецкая война Екатерины": "Catherine’s Russo-Turkish War", "Русско-турецкая война за Балканы": "Russo-Turkish War for the Balkans", "Русско-турецкая война за Очаков": "Russo-Turkish War for Ochakov", "Русско-японская война": "Russo-Japanese War", "США": "USA", "США купили у Франции Луизиану: Новый Орлеан стал американским.": "The USA bought Louisiana from France: New Orleans became American.", "Саванна": "Savannah", "Сан-Франциско": "San Francisco", "Санкт-Петербург": "Saint Petersburg", "Севастополь": "Sevastopol", "Семилетняя война": "Seven Years’ War", "Сидней": "Sydney", "Сингапур": "Singapore", "Стамфорд Раффлз основал Сингапур.": "Stamford Raffles founded Singapore.", "Супертанкер": "Supertanker", "Танкер": "Tanker", "Теплоход-сухогруз": "Motor Freighter", "Террористические атаки одиннадцатого сентября потрясли мир.": "The terrorist attacks of September 11 shook the world.", "Трафальгарское сражение: британский флот разгромил французский и испанский.": "Battle of Trafalgar: the British fleet defeated the French and Spanish.", "Уильям Пенн основал Филадельфию.": "William Penn founded Philadelphia.", "Умерла Елизавета Вторая: королём стал Карл Третий.": "Elizabeth II died: Charles III became King.", "Умерла королева Виктория: Эдуард Седьмой стал королём.": "Queen Victoria died: Edward VII became King.", "Фидерное судно": "Feeder Ship", "Филадельфия": "Philadelphia", "Фолклендская война": "Falklands War", "Франко-прусская война": "Franco-Prussian War", "Французские революционные войны": "French Revolutionary Wars", "Французы основали Новый Орлеан в устье Миссисипи.": "The French founded New Orleans at the mouth of the Mississippi.", "Фридрих Второй стал королём Пруссии.": "Frederick II became King of Prussia.", "Чайный клипер": "Tea Clipper", "Чарльстон": "Charleston", "Чили стало независимым.": "Chile became independent.", "Шанхай": "Shanghai", "Шанхай открыт для иностранной торговли.": "Shanghai was opened to foreign trade.", "Шнява": "Snow", "Шхуна": "Schooner", "Шхуна-клипер": "Schooner Clipper", "Эдуард Восьмой отрёкся от престола: королём стал Георг Шестой.": "Edward VIII abdicated: George VI became King.", "Юрий Гагарин совершил первый полёт в космос.": "Yuri Gagarin made the first spaceflight.", "Яков Второй взошёл на английский престол.": "James II ascended the English throne.", "Рома на борту нет: можно купить в таверне за": "No rum on board: you can buy it at the tavern for", "Купить ром и угостить (": "Buy rum and treat the crew (", "Не хватает золота для рома.": "Not enough gold for rum.", "Авиагруз": "Air freight", "Авиагруз прибыл в": "Air freight arrived in", "Атлас": "Atlas", "В Японии открыт первый скоростной поезд.": "The first high-speed train opened in Japan.", "В пути": "In transit", "В самолёт": "On the plane", "Ваши дороги": "Your railways", "Военные заказы": "War orders", "Военные контракты": "War contracts", "Вы вложили": "You invested", "Выполнить": "Fulfil", "Генри Форд выпустил модель «Т»: начинается эпоха автомобилей и грузовиков.": "Henry Ford launched the Model T: the age of cars and trucks begins.", "Гравюра": "Engraving", "Груз отправлен самолётом в": "Cargo sent by plane to", "Груз с корабля отправляется самолётом в другой порт и продаётся там по цене в день прибытия. Цена перевозки растёт с расстоянием, срок от 1 до 7 дней.": "Cargo from your ship is flown to another port and sold there at the price on the day of arrival. The shipping price grows with distance; delivery takes 1 to 7 days.", "Дивиденды железных дорог: всего получено": "Railway dividends: total received", "Железные дороги": "Railways", "Казна страны «": "The treasury of «", "Карл Бенц запатентовал первый автомобиль.": "Karl Benz patented the first automobile.", "Контракт выполнен: получено": "Contract fulfilled: received", "Лайнер Боинг открыл эпоху дальних авиаперевозок.": "The Boeing jumbo jet opened the age of long-distance air travel.", "Линдберг перелетел через Атлантику.": "Lindbergh flew across the Atlantic.", "Меняется стиль карт и книг:": "The style of maps and books is changing:", "Начались рейсы первого реактивного авиалайнера.": "Flights of the first jet airliner began.", "Начато строительство Транссибирской магистрали.": "Construction of the Trans-Siberian Railway began.", "Не хватает груза для контракта.": "Not enough cargo for the contract.", "Не хватает золота для вклада.": "Not enough gold for the investment.", "Не хватает золота на авиаперевозку.": "Not enough gold for the air shipment.", "Отказать": "Decline", "Открыта железная дорога Санкт-Петербург — Москва.": "The Saint Petersburg–Moscow railway opened.", "Открыта линия Ливерпуль — Манчестер: начался век железных дорог.": "The Liverpool–Manchester line opened: the age of railways began.", "Открыта первая в мире общественная железная дорога: Стоктон — Дарлингтон.": "The world’s first public railway opened: Stockton–Darlington.", "Открыты первые регулярные авиалинии: самолёты начинают возить почту и грузы.": "The first regular airlines opened: aircraft begin carrying mail and cargo.", "Отправить": "Send", "Пергамент": "Parchment", "Подробности: кнопка «": "Details: the « button", "Пока вы не вкладывались.": "You have not invested yet.", "Построена первая трансконтинентальная железная дорога в США.": "The first transcontinental railroad in the USA was completed.", "Правитель страны «": "The ruler of «", "Предложения": "Offers", "Сейчас предложений нет.": "No offers at the moment.", "Современная карта": "Modern map", "Стоимость перевозки:": "Shipping cost:", "У вас:": "You have:", "Цифровая карта": "Digital map", "в дорогу": "in the line", "вклад": "invested", "доля": "share", "ед. товара «": "units of «", "за ед.": "per unit", "за ед. (всего": "per unit (total", "за единицу.": "per unit.", "заказывает": "orders", "золотых.": "gold.", "и получаете": "and receive", "по": "at", "предложение до": "offer valid until", "прибытие": "arrival", "продано": "sold", "просит денег на железную дорогу": "asks for money for the railway", "с перевозок.": "of the freight.", "срок до": "due by", "стоимость": "cost", "Правители просят денег на стройку. Чем больше вы вложите, тем выше ваша доля от перевозок: от 1% (малый вклад) до 25% (полное финансирование).": "Rulers ask for money to build. The more you invest, the higher your share of the freight: from 1% (small investment) to 25% (full funding).", "Аэропорт": "Airport", "Аэропорт позволяет покупать самолёты, возить грузы и пассажиров и заказывать чартерные рейсы.": "An airport lets you buy aircraft, carry cargo and passengers, and order charter flights.", "Биплан-почтовик": "Mail Biplane", "В порту": "In port", "В рейс": "To the flight", "Ваш парк": "Your fleet", "Грузовой терминал": "Freight terminal", "Дуглас": "Douglas Airliner", "Ждут": "Waiting", "Желающих плыть сейчас нет.": "Nobody wants to sail right now.", "Каждый пассажир занимает одну единицу трюма и платит при высадке. Свободно мест:": "Each passenger takes one unit of hold space and pays on disembarking. Free places:", "Караван привёз в": "The caravan brought to", "Куда": "Where to", "Куплено:": "Bought:", "На борту": "On board", "Нет места на корабле для пассажиров.": "No room on the ship for passengers.", "Нет направлений: для составов нужна ваша железная дорога от этого порта.": "No destinations: trains need your railway from this port.", "Парк пуст.": "The fleet is empty.", "Паровоз с вагонами": "Steam Locomotive with Cars", "Пассажиров": "Passengers", "Пассажиры": "Passengers", "Пассажиры (": "Passengers (", "Плата за человека": "Fare per person", "Пока нет в продаже.": "Not for sale yet.", "Построить аэропорт (": "Build an airport (", "Построить терминал (": "Build a terminal (", "Реактивный лайнер": "Jet Airliner", "Рейс в": "Flight to", "Рейс:": "Trip:", "Скоростной поезд": "High-speed Train", "Тепловозный состав": "Diesel Train", "Терминал": "Terminal", "Терминал нужен, чтобы держать здесь составы и отправлять грузы и пассажиров по вашим железным дорогам.": "A terminal is needed to keep trains here and send cargo and passengers along your railways.", "Товарно-пассажирский состав": "Mixed Freight and Passenger Train", "Широкофюзеляжный лайнер": "Wide-body Airliner", "Электропоезд": "Electric Train", "дн. Пассажиров: до": "days. Passengers: up to", "завершён: выручка": "completed: revenue", "здесь": "here", "пассажиров": "passengers", "пассажиров:": "passengers:", "плата": "fare", "построен аэропорт.": "an airport was built.", "построен грузовой терминал.": "a freight terminal was built.", "прибудет": "arrives", "продан.": "sold.", "сошли в порту": "disembarked in port", "чел.": "ppl.", "Играть всё равно": "Play anyway", "Автомобили": "Automobiles", "Большая стройка": "Major construction", "В торговле появился новый товар:": "A new commodity appeared in trade:", "Военный заказ": "War order", "Вы взяли почту для порта": "You took mail for the port of", "Голод в городе": "Famine in the city", "Доставить письма в": "Deliver letters to", "Заказ королевского двора": "Royal court order", "Заказы и контракты": "Orders and contracts", "Какао": "Cocoa", "Картофель": "Potatoes", "Каучук": "Rubber", "Контракты": "Contracts", "Курьерская почта": "Courier mail", "Нефть": "Oil", "Нужды флота": "Fleet needs", "Почта доставлена в": "Mail delivered to", "Почта на борту": "Mail on board", "Провиант для армии": "Army provisions", "Промышленный заказ": "Industrial order", "Снабжение колонии": "Colony supply", "Сталь": "Steel", "Уголь": "Coal", "Электроника": "Electronics", "дн., награда": "days, reward", "место в трюме не занимает).": "takes no hold space).", "с опозданием)": "late)", "срок": "due in", "страна «": "the country of «", "Рожь": "Rye", "Пшеница": "Wheat", "Пшено": "Millet", "Рис": "Rice", "Кукуруза": "Maize", "Дефицит товара «": "Shortage of «", "Избыток товара «": "Glut of «", "Мангазея пришла в упадок и покинута жителями.": "Mangazeya fell into decline and was abandoned by its people.", "Основан Анадырский острог на крайнем северо-востоке.": "The Anadyr stockade was founded in the far northeast.", "Основан Охотск: русские выходят к Тихому океану.": "Okhotsk was founded: the Russians reach the Pacific.", "Французы основали Сен-Луи в устье Сенегала.": "The French founded Saint-Louis at the mouth of the Senegal.", "на складах порта": "in the warehouses of the port of", "цена выросла.": "price has risen.", "цена упала.": "price has fallen.", "Вы подняли пиратский флаг: на вас будут нападать все державы, заходить можно только в пиратские порты.": "You hoisted the pirate flag: all powers will attack you, and you may enter only pirate ports.", "Вы подняли флаг:": "You hoisted the flag:", "На пиратов нападают все — они атакуют.": "Everyone attacks pirates — they attack.", "Найти свой корабль": "Find my ship", "Под флагом другой державы вас считают её кораблём: её враги нападают на вас. На пиратский флаг нападают все.": "Under another power’s flag you are taken for her ship: her enemies attack you. Everyone attacks the pirate flag.", "Порт не принимает корабль с пиратским флагом. Смените флаг в мастерской или идите в пиратский порт.": "The port does not admit a ship flying the pirate flag. Change your flag in the workshop or go to a pirate port.", "Агра": "Agra", "Базель": "Basel", "Буда": "Buda", "Бухара": "Bukhara", "Гондар": "Gondar", "Дамаск": "Damascus", "Дели": "Delhi", "Исфахан": "Isfahan", "Лейпциг": "Leipzig", "Львов": "Lviv", "Нюрнберг": "Nuremberg", "Сиань": "Xi'an", "Тимбукту": "Timbuktu", "Лес": "Timber", "Вы выделяете деньги — товар в караван не грузится. Караван сам закупает выгодный товар здесь, продаёт его в городе назначения (в том числе в иностранных странах без выхода к морю), покупает там местные товары и возвращается: товары поступают на ваш склад (если он есть, иначе продаются на рынке), деньги идут в казну компании или вам. Найм:": "You allocate money — no goods are loaded. The caravan buys profitable goods here itself, sells them in the destination (including foreign landlocked countries), buys local goods there and returns: the goods go to your warehouse (or are sold on the market if you have none), the money goes to the company treasury or to you. Hire:", "Выгодно везти туда:": "Profitable to take there:", "Выделите на караван хотя бы 300 золота.": "Allocate at least 300 gold to the caravan.", "Габсбурги освободили Буду от османов.": "The Habsburgs liberated Buda from the Ottomans.", "Идёт обратно.": "Heading back.", "Из этого города нет рек и дорог вглубь страны. Караваны отправляются из Архангельска, Амстердама, Гамбурга, Данцига, Риги, Александрии, Басры, Хугли, Нинбо, Сен-Луи, Массауа, Сурата, Охотска, Килии и других городов у рек.": "There are no rivers or roads inland from this town. Caravans depart from Arkhangelsk, Amsterdam, Hamburg, Danzig, Riga, Alexandria, Basra, Hooghly, Ningbo, Saint-Louis, Massawa, Surat, Okhotsk, Kilia and other river towns.", "Итого с наймом:": "Total with hire:", "Не хватает золота на найм и торговый капитал каравана.": "Not enough gold for hire and trading capital.", "Нельзя купить на склад: нет товара, золота или места.": "Cannot buy for the warehouse: no goods, gold or space.", "Отправить караван": "Send caravan", "Торговый капитал:": "Trading capital:", "в казну компании": "to the company treasury", "вам": "you", "деньги": "money", "ед. товара": "units of goods", "ед. товара.": "units of goods.", "закуплено": "bought", "закуплено товаров на": "bought goods worth", "зачислены": "credited", "зол.": "gold", "зол. Зимой дороги медленнее, на дорогах возможны разбойники.": "gold. Roads are slower in winter and bandits may appear.", "капитал": "capital", "на склад доставлено": "delivered to the warehouse:", "продано на рынке": "sold on the market", "Авиастроительный завод": "Aircraft factory", "Аделаида": "Adelaide", "Акции «": "Shares of «", "Акции приносят ежемесячные дивиденды; курс колеблется, во время войн доходы падают.": "Shares pay monthly dividends; the price fluctuates and income falls during wars.", "Алюминий": "Aluminium", "Английская Компания Гудзонова залива получила хартию.": "The English Hudson's Bay Company received its charter.", "Англичане взяли Ямайку: Порт-Ройал становится базой флота и корсаров.": "The English took Jamaica: Port Royal becomes a base for the fleet and corsairs.", "Англичане основали Дурбан.": "The English founded Durban.", "Армия (сила": "Army (strength", "Армия слишком слаба для штурма.": "The army is too weak for an assault.", "Баллотироваться можно только в городе, где у вас есть представительство (компания) и склад.": "You can run only in a town where you have a representation (company) and a warehouse.", "Бангкок": "Bangkok", "Бани и водопровод": "Baths and waterworks", "Блокада": "Blockade", "Богадельня и приют": "Almshouse and shelter", "Бомбей": "Bombay", "Бомбей перешёл к Англии как приданое Екатерины Браганса.": "Bombay passed to England as the dowry of Catherine of Braganza.", "Британская Ост-Индская компания": "British East India Company", "Британцы заняли Лагос.": "The British took Lagos.", "Бумага и книги": "Paper and books", "В городе должно быть построено не менее 5 проектов.": "At least 5 projects must be built in the city.", "В пиратском порту выборов не бывает.": "There are no elections in a pirate port.", "В складе столицы не хватает товаров для набора.": "The capital's warehouse lacks goods for recruitment.", "В складе столицы не хватает товаров для постройки эскадры.": "The capital's warehouse lacks goods to build a squadron.", "Вас избрали мэром города": "You were elected mayor of", "Вас назначили губернатором региона «": "You were appointed governor of the region «", "Вас переизбрали мэром города": "You were re-elected mayor of", "Ваш флот блокировал порт": "Your fleet blockaded the port of", "Ваши владения": "Your domains", "Виллемстад": "Willemstad", "Вы воюете": "You are at war", "Вы мэр города": "You are the mayor of", "Вы мэр: корабль остаётся в порту. Управляйте городом и компанией или уйдите в отставку.": "You are mayor: the ship stays in port. Run the city and the company or resign.", "Вы мэр: личная торговля на корабле недоступна.": "You are mayor: personal trading by ship is unavailable.", "Вы мэр: личная торговля на корабле недоступна. Торгуйте через склад и компанию или уйдите в отставку.": "You are mayor: personal trading by ship is unavailable. Trade through the warehouse and company or resign.", "Вы не губернатор.": "You are not a governor.", "Вы недавно проиграли здесь выборы: подождите до": "You recently lost an election here: wait until", "Вы пожертвовали городу": "You donated to the city of", "Вы проиграли выборы в": "You lost the election in", "Вы проиграли перевыборы в": "You lost re-election in", "Вы уже мэр.": "You are already a mayor.", "Вы ушли в отставку с поста мэра": "You resigned as mayor of", "Выборы мэра": "Mayoral election", "Выкупить мир (": "Buy peace (", "Гарнизон": "Garrison", "Гимназия и библиотека": "Gymnasium and library", "Голландская Вест-Индская компания": "Dutch West India Company", "Городская больница": "City hospital", "Городские проекты": "City projects", "Господство на море повышает налоги региона и позволяет блокировать порты врага.": "Sea dominance raises regional taxes and lets you blockade enemy ports.", "Господство на море:": "Sea dominance:", "Губернатор": "Governor", "Губернатор региона «": "Governor of the region «", "Губернатор региона строит свои эскадры, нанимает армию, захватывает земли и господствует на море.": "A regional governor builds squadrons, hires an army, conquers land and dominates the sea.", "Губернаторство": "Governorship", "Деньги идут из": "Money comes from", "Деньги на кампанию потеряны.": "The campaign money is lost.", "Дивиденд": "Dividend", "Дивиденды «": "Dividends of «", "Для блокады нужны минимум 2 эскадры.": "A blockade needs at least 2 squadrons.", "Для проекта нужны товары: купите склад в этом городе.": "The project needs goods: buy a warehouse in this city.", "Дурбан": "Durban", "Железная дорога": "Railway", "Жилые кварталы": "Housing districts", "Заключён мир со страной «": "Peace concluded with «", "Земли для завоевания": "Lands to conquer", "Инфраструктура и промышленность": "Infrastructure and industry", "Казармы и арсенал": "Barracks and arsenal", "Казне нечем платить армии: солдаты разбегаются.": "The treasury cannot pay the army: soldiers are deserting.", "Кайенна": "Cayenne", "Камень и кирпич": "Stone and brick", "Клиника и санитарная служба": "Clinic and sanitary service", "Компания Гудзонова залива": "Hudson's Bay Company", "Крепость и бастионы": "Fortress and bastions", "Крытый рынок и ярмарка": "Covered market and fair", "Куплено акций «": "Shares bought: «", "Курс": "Price", "Лагос": "Lagos", "Лазарет": "Infirmary", "Лекарства": "Medicines", "Лошади": "Horses", "Мадрас": "Madras", "Медицина": "Medicine", "Мельбурн": "Melbourne", "Монреаль": "Montreal", "Мощёные дороги и мосты": "Paved roads and bridges", "Мэрия": "City Hall", "Мэрия:": "City Hall:", "Набрано 100": "Recruited 100", "Назначение сорвано придворными интригами. Деньги потеряны.": "The appointment was thwarted by court intrigue. The money is lost.", "Налоги:": "Taxes:", "Нанять 100": "Hire 100", "Не хватает золота на выкуп мира.": "Not enough gold to buy peace.", "Не хватает золота на назначение.": "Not enough gold for the appointment.", "Не хватает золота на предвыборную кампанию.": "Not enough gold for the campaign.", "Не хватает товаров на складе города.": "Not enough goods in the city warehouse.", "Нет ни одного склада.": "You have no warehouse.", "Новоархангельск": "Novoarkhangelsk", "Нужна городская верфь в столице.": "The capital needs a city shipyard.", "Нужна городская верфь в столице: проект «Порт и городская верфь».": "The capital needs a city shipyard: the project «Port and city shipyard».", "Нужно пробыть мэром не менее 2 лет.": "You must serve as mayor for at least 2 years.", "Нужны казармы в столице.": "The capital needs barracks.", "Нужны казармы в столице: проект в мэрии.": "The capital needs barracks: a City Hall project.", "Оборона": "Defence", "Образование": "Education", "Обычная": "Normal", "Окленд": "Auckland", "Основан Аделаида.": "Adelaide was founded.", "Основан Бангкок — новая столица Сиама.": "Bangkok was founded — the new capital of Siam.", "Основан Виль-Мари (Монреаль) — французский форпост на Святом Лаврентии.": "Ville-Marie (Montreal) was founded — a French outpost on the St Lawrence.", "Основан Мельбурн.": "Melbourne was founded.", "Основан Окленд в Новой Зеландии.": "Auckland was founded in New Zealand.", "Основан Рангун в Бирме.": "Rangoon was founded in Burma.", "Основана Российско-Американская компания; распущена Голландская Ост-Индская компания.": "The Russian-American Company was founded; the Dutch East India Company was dissolved.", "Основана Французская Ост-Индская компания.": "The French East India Company was founded.", "Основана Шведская Ост-Индская компания в Гётеборге.": "The Swedish East India Company was founded in Gothenburg.", "Пехота": "Infantry", "Пожертвовать:": "Donate:", "Пондишери": "Pondicherry", "Порт и городская верфь": "Port and city shipyard", "Порт-Луи": "Port Louis", "Порт-Ройал": "Port Royal", "Построена военная эскадра (всего": "A war squadron was built (total", "Построена железная дорога": "Railway built:", "Построить": "Build", "Построить эскадру (": "Build a squadron (", "Проект": "Project", "Просить назначения (": "Request appointment (", "Процветание города должно быть не ниже 55.": "The city's prosperity must be at least 55.", "Рангун": "Rangoon", "Роскошная": "Lavish", "Российско-Американская компания": "Russian-American Company", "Русские основали Форт Росс в Калифорнии.": "The Russians founded Fort Ross in California.", "Сайгон": "Saigon", "Своя ветка в свою страну; вы получаете 30% доходов с перевозок.": "Your own line within your country; you receive 30% of the freight income.", "Склады пополнены.": "Warehouses replenished.", "Скромная": "Modest", "Сначала нужно построить предыдущий проект.": "Build the previous project first.", "Социальные проекты": "Social projects", "Стоимость": "Cost", "Столица:": "Capital:", "Страна": "Country", "Страна «": "The country «", "Стройте флот, нанимайте армию и расширяйте владения.": "Build a fleet, hire an army and expand your domains.", "Теперь вы управляете городом и компанией, а торговля на корабле отходит на второй план.": "You now run the city and the company, and trading by ship takes second place.", "Товары": "Goods", "Торговля на корабле недоступна: вы развиваете город и управляете компанией. Казна города:": "Trading by ship is unavailable: you develop the city and run the company. City treasury:", "Торговые компании": "Trading companies", "У вас": "You have", "У вас здесь нет склада — проекты, требующие товаров, недоступны.": "You have no warehouse here — projects that need goods are unavailable.", "Уже построено.": "Already built.", "Уйти в отставку": "Resign", "Университет": "University", "Флот (эскадр:": "Fleet (squadrons:", "Форт Росс": "Fort Ross", "Французская Ост-Индская компания": "French East India Company", "Французская компания основала Пондишери в Индии.": "The French company founded Pondicherry in India.", "Французы заняли Маврикий: основан Порт-Луи.": "The French took Mauritius: Port Louis was founded.", "Французы заняли Сайгон.": "The French took Saigon.", "Французы основали поселение Кайенна в Гвиане.": "The French founded the settlement of Cayenne in Guiana.", "Чит 101: на": "Cheat 101: on", "Чтобы баллотироваться, нужны ваше представительство (компания) и склад в этом городе.": "To run you need your representation (company) and a warehouse in this city.", "Шанс зависит от ваших вложений в город, кампании, происхождения и репутации. Проигрыш — деньги пропадают, повтор через год.": "The chance depends on your investments in the city, the campaign, origin and reputation. If you lose the money is gone; you can retry in a year.", "Шведская Ост-Индская компания": "Swedish East India Company", "Школа": "School", "Штурм": "Assault", "Электростанция": "Power plant", "армия потеряла большую часть людей.": "the army lost most of its men.", "артиллеристов": "gunners", "артиллерия": "artillery", "в год": "per year", "в месяц: владения +": "per month: domains +", "ваших средств": "your funds", "взят штурмом! Он теперь под вашим флагом (": "taken by storm! It now flies your flag (", "вложено в город:": "invested in the city:", "вы получаете 30% доходов.": "you receive 30% of the income.", "выборы:": "election:", "высокие": "high", "господство на море:": "sea dominance:", "доход от самолётов": "aircraft income", "жалованье": "salary", "за месяц.": "per month.", "за месяц: налоги": "per month: taxes", "кавалерии": "cavalry", "кавалерия": "cavalry", "казна:": "treasury:", "казны города и ваших средств": "the city treasury and your funds", "кампания (": "campaign (", "мес": "mo", "налоги +": "taxes +", "нет направлений": "no destinations", "низкие": "low", "объявила вам войну.": "declared war on you.", "обычные": "normal", "пехоты": "infantry", "поддержка горожан:": "citizen support:", "пожертвовано:": "donated:", "пока нет": "none yet", "полномочия мэра и губернатора окончены.": "your terms as mayor and governor are over.", "после:": "after:", "построено": "built", "построено —": "built —", "прекратила существование: выплачено за акции": "ceased to exist: paid out for shares", "провалился (шанс был": "failed (the chance was", "проданы за": "sold for", "продать всё": "sell all", "процветание": "prosperity", "процветание упало, добыча": "prosperity fell, loot", "рост +": "growth +", "складов добавлено по 1000 единиц каждого товара.": "warehouses received 1000 units of each good.", "содержание": "upkeep", "товары берутся со склада этого города.": "goods are taken from this city's warehouse.", "шанс был": "the chance was", "Автомобильный завод": "Car factory", "Алюминиевый завод": "Aluminium plant", "Аптекарская мануфактура": "Apothecary manufactory", "Бумажная фабрика": "Paper mill", "Ваш управляющий": "Your manager", "Виноградник": "Vineyard", "Винокурня (водка)": "Distillery (vodka)", "Виски": "Whisky", "Виски-дистиллерия": "Whisky distillery", "Водка": "Vodka", "Вы правите независимым государством: налоги владений +30%, ваш флаг признан в портах.": "You rule an independent state: domain taxes +30%, your flag is recognised in ports.", "Выпуск": "Output", "Город принадлежит вам: налоги идут в": "The city belongs to you: taxes go to", "Город теперь принадлежит вам: налоги идут в казну компании.": "The city now belongs to you: taxes go to the company treasury.", "Город уже принадлежит вам.": "The city already belongs to you.", "Государство «": "State «", "Для независимости нужны: армия силой от 40, хотя бы одна эскадра и ещё один город под вашим управлением.": "Independence needs: an army of strength 40+, at least one squadron and one more city under your control.", "Достигнут максимальный уровень.": "Maximum level reached.", "Дублин": "Dublin", "Животноводство": "Livestock", "Завод электроники": "Electronics plant", "Заводы и мануфактуры": "Factories and manufactories", "Звероферма (меха)": "Fur farm", "Здесь это построить нельзя.": "This cannot be built here.", "Зерновая ферма": "Grain farm", "Каучуковая плантация": "Rubber plantation", "Кирпичный завод": "Brickworks", "Конный завод": "Stud farm", "Коньяк": "Cognac", "Коньячный завод": "Cognac distillery", "Кофейная плантация": "Coffee plantation", "Ла-Рошель": "La Rochelle", "Материалы": "Materials", "Назначить мэром (": "Appoint as mayor (", "Не хватает денег на провозглашение независимости.": "Not enough money to proclaim independence.", "Не хватает золота на подкуп совета и назначение.": "Not enough gold to win over the council and appoint.", "Не хватает материалов на складе для строительства.": "Not enough materials in the warehouse to build.", "Независимость": "Independence", "Нужны компания, склад и назначенный управляющий.": "A company, a warehouse and an assigned warden are needed.", "Объявите независимость и создайте своё государство. Нужны: армия силой от 40 и хотя бы одна эскадра. Прежняя держава объявит вам войну. Стоимость": "Declare independence and create your own state. Required: an army of strength 40+ and at least one squadron. Your former power will declare war on you. Cost", "Овцеферма (шерсть)": "Sheep farm (wool)", "Оружейная мануфактура": "Arms manufactory", "Париж": "Paris", "Пиво": "Beer", "Пивоварня": "Brewery", "Плантации и фермы": "Plantations and farms", "Плантация какао": "Cocoa plantation", "Плантация пряностей": "Spice plantation", "Погреба портвейна и хереса": "Port and sherry cellars", "Погреба шампанского": "Champagne cellars", "Пороховой завод": "Powder works", "Портвейн и херес": "Port and sherry", "Предприятие": "Enterprise", "Провозглашено государство «": "A state was proclaimed: «", "Продукция раз в месяц поступает на склад. Заводы сами закупают недостающее сырьё на рынке города (оплата из казны компании или вашего кошелька) и списывают его со склада. Плантации и фермы можно строить только там, где товар исторически производят. Содержание — зарплата каждый месяц.": "Output goes to the warehouse once a month. Factories buy missing raw materials on the city market themselves (paid from the company treasury or your purse) and draw them from the warehouse. Plantations and farms can be built only where the good is historically produced. Upkeep is a monthly wage.", "Производство": "Production", "Производство строится там, где у вас есть склад.": "Production is built where you have a warehouse.", "Производство:": "Production:", "Республика": "Republic", "Рисовая плантация": "Rice plantation", "Ромовый завод": "Rum distillery", "Сахарная плантация": "Sugar plantation", "Совет капитанов": "Captains' Council", "Сталелитейный завод": "Steelworks", "Столица —": "Capital —", "Суконная мануфактура": "Cloth manufactory", "Сырьё": "Raw materials", "Табачная плантация": "Tobacco plantation", "Улучшить (": "Upgrade (", "Управляющий": "Manager", "Хлопковая плантация (ситец)": "Cotton plantation (calico)", "Чайная плантация": "Tea plantation", "Что": "What", "Шампанское": "Champagne", "Шерсть": "Wool", "Эдинбург": "Edinburgh", "городскую казну": "the city treasury", "казну компании": "the company treasury", "макс.": "max", "может стать мэром: город перейдёт под вашу власть.": "can become mayor: the city will come under your rule.", "назначен мэром города": "was appointed mayor of", "нет денег на зарплату": "no money for wages", "нет сырья": "no raw materials", "ок": "ok", "продукция": "product", "склад переполнен": "warehouse full", "улучшено": "upgraded", "Больницы и санитария региона": "Regional hospitals and sanitation", "Вы больше не плаваете: управляйте компанией (одной на всю игру) и городами. Нажимайте на города на карте: там можно строить склады, открывать представительства компании, вести проекты и производство. Город с вашим складом на карте отмечен флагом компании.": "You no longer sail: run the company (only one per game) and the cities. Click cities on the map: there you can build warehouses, open company representations, run projects and production. A city with your warehouse is marked on the map with the company flag.", "Для независимости нужны: армия силой от 40 и хотя бы одна эскадра.": "Independence needs: an army of strength 40+ and at least one squadron.", "Налоги города:": "City taxes:", "Налоги региона": "Regional taxes", "Не хватает денег.": "Not enough money.", "Программа": "Programme", "Программа уже на максимуме.": "The programme is already at maximum.", "Программы повышают процветание всех городов региона (ваших полностью, чужих вполовину) и ваши налоги.": "Programmes raise the prosperity of all cities in the region (yours fully, others by half) and your taxes.", "Развитие региона": "Regional development", "Развить (": "Develop (", "Региональная программа «": "Regional programme «", "Региональные налоги (все ваши города):": "Regional taxes (all your cities):", "Сельское хозяйство и колонизация": "Agriculture and colonisation", "Торговые пути и порты региона": "Regional trade routes and ports", "Школы и университеты региона": "Regional schools and universities", "низкие — быстрее рост, высокие — больше денег, меньше поддержки": "low — faster growth; high — more money, less support", "Ближайшие исторические события": "Upcoming historical events", "В ближайшие 4 года событий нет.": "No events in the next 4 years.", "Ваше посредничество остановило войну «": "Your mediation stopped the war «", "Влияние на историю": "Influence on history", "Война": "War", "Вы можете менять ход событий: предотвращать исторические события, заканчивать войны миром по линии фронта и разжигать новые. Если вы захватите столицу и большую часть земель страны, она исчезнет, а связанные с ней события отменятся. Цены зависят от вашего положения: мэр": "You can change the course of events: prevent historical events, end wars with peace along the front line and start new ones. If you capture a country's capital and most of its lands, it vanishes and its events are cancelled. Prices depend on your position: mayor", "Вы повлияли на исход войны «": "You influenced the outcome of the war «", "Вы приложили влияние: событие «": "You used your influence: the event «", "Вы разожгли войну между «": "You started a war between «", "Выберите две разные страны.": "Choose two different countries.", "Дата": "Date", "История": "History", "Исчезнувшие страны": "Vanished countries", "Мир (": "Peace (", "Начать (": "Start (", "Победа:": "Victory:", "Предотвратить (": "Prevent (", "Разжечь войну": "Start a war", "Сейчас войн нет.": "There are no wars now.", "Событие": "Event", "Событие предотвращено вашим вмешательством:": "Event prevented by your intervention:", "Стороны": "Sides", "глава государства": "head of state", "город": "city", "губернатор": "governor", "и «": "and «", "к «": "to «", "не произойдёт.": "will not happen.", "перешёл от «": "passed from «", "по вашей воле)": "at your will)", "победили": "won:", "предотвращено": "prevented", "прекратила существование: вы завоевали её столицу и земли. Ход истории изменён: связанные с ней войны и события больше не произойдут.": "ceased to exist: you conquered her capital and lands. History has changed: wars and events linked to her will no longer happen.", "Аламут": "Alamut", "Масиаф": "Masyaf", "Ассасины": "Assassins", "Ассасины убили:": "The Assassins killed:", "Братство Ассасинов": "Brotherhood of Assassins", "Братство ассасинов": "Brotherhood of Assassins", "В стране смута, правит регентский совет": "The country is in turmoil, a regency council rules", "Государства подписали мир по линии фронта: война «": "The states signed peace along the front line: the war «", "Заказ раскрыт, деньги потеряны.": "The order was exposed, the money is lost.", "Заказать": "Order", "Караван не смог основать представительство в": "The caravan could not found a representation in", "Караван основал представительство компании в городе": "The caravan founded a company representation in the city of", "Мир по линии фронта (": "Peace along the front line (", "На представительство и торговлю нужно больше капитала.": "More capital is needed for the representation and trade.", "Наследник престола": "Heir to the throne", "Не хватает денег на заказ.": "Not enough money for the order.", "Орден хашашинов (низаритов) основал Хасан ибн Саббах около 1090 года. В этой истории его крепости Аламут и Масиаф уцелели и существуют всегда. Братство исполняет заказы на убийство правителей — королей, царей, императоров, шахов, президентов. Доверие братства:": "The Order of Hashshashin (Nizaris) was founded by Hassan-i Sabbah around 1090. In this history its fortresses Alamut and Masyaf survive and always exist. The Brotherhood takes contracts to kill rulers — kings, tsars, emperors, shahs, presidents. Brotherhood trust:", "Основать представительство компании в «": "Found a company representation in «", "Покушение на правителя страны «": "The attempt on the ruler of «", "Правитель": "Ruler", "Регентский совет": "Regency council", "Сейчас убивать некого.": "There is no one to kill now.", "Чем выше доверие, тем дешевле и надёжнее заказы. Провал вызывает охоту на вас.": "The higher the trust, the cheaper and more reliable the orders. A failure makes them hunt you.", "Шанс": "Chance", "из капитала каравана)": "from the caravan's capital)", "не хватило денег.": "not enough money.", "окончена, города не меняют хозяев.": "is over, no cities change hands.", "правитель": "ruler", "прекращено войн:": "wars ended:", "провалилось (шанс был": "failed (the chance was", "регент": "regent", "смута": "turmoil", "убийств:": "kills:", "Ассасины убили губернатора региона «": "The Assassins killed the governor of the region «", "Ассасины убили мэра города": "The Assassins killed the mayor of", "Блокада возможна только во время войны.": "A blockade is possible only during a war.", "Ваш титул —": "Your title —", "Вы заняли место убитого губернатора региона «": "You took the place of the murdered governor of the region «", "Вы заняли место убитого мэра города": "You took the place of the murdered mayor of", "Вы объявили войну стране «": "You declared war on «", "Вы уже губернатор.": "You are already a governor.", "Выберите политический строй в губернаторской вкладке.": "Choose a political system in the Governor tab.", "Губернаторы региона «": "Governors of the region «", "Деньги потеряны, других последствий нет.": "The money is lost; there are no other consequences.", "Для переворота нужна армия силой от": "A coup needs an army of strength", "Занять место": "Take the place", "Занять трон": "Take the throne", "Занять трон может только губернатор.": "Only a governor can take a throne.", "Игрок стал правителем страны «": "The player became ruler of «", "Исполняющий обязанности": "Acting official", "Итог войны «": "Outcome of the war «", "Мэр": "Mayor", "Мэры ближайших городов": "Mayors of nearby cities", "Нападение «": "The attack of «", "Объявить войну": "Declare war", "Переворот провалился: часть армии потеряна.": "The coup failed: part of the army is lost.", "Переворот удался: вы заняли место правителя страны «": "The coup succeeded: you took the place of the ruler of «", "Покушение провалилось (шанс был": "The attempt failed (the chance was", "Политический строй изменён:": "Political system changed:", "Пост занят.": "The post is taken.", "Пост свободен: его можно занять.": "The post is vacant: you can take it.", "Правитель жив.": "The ruler is alive.", "Реформа строя (": "Reform of the system (", "Сначала объявите войну этой стране: захватывать города можно только во время войны.": "Declare war on this country first: cities can be captured only during a war.", "Сначала станьте мэром.": "Become a mayor first.", "Союзник страны «": "An ally of «", "Строй:": "System:", "Теперь можно захватывать её города.": "Now you can capture her cities.", "Чем выше доверие, тем дешевле и надёжнее заказы. Провал стоит только денег: никаких последствий.": "The higher the trust, the cheaper and more reliable the orders. A failure costs only money: no consequences.", "Чтобы занять пост, нужны ваши представительство (компания) и склад в этом городе.": "To take the post you need your representation (company) and a warehouse in this city.", "в регионе перешли под вашу власть.": "in the region came under your rule.", "ваш титул:": "your title:", "город разграблен, но устоял.": "the city was plundered but held.", "город теперь принадлежит вам.": "the city now belongs to you.", "города страны «": "the cities of «", "доходы": "income", "захватила ваш город": "captured your city", "объявила вам войну: ваши владения стали угрозой.": "declared war on you: your domains became a threat.", "отбито, армия понесла потери.": "repelled, the army suffered losses.", "предложила мир: война окончена.": "offered peace: the war is over.", "рост городов +": "city growth +", "содержание армии": "army upkeep", "тоже объявила вам войну.": "also declared war on you.", "штурм +": "assault +", "штурмовала вашу столицу": "stormed your capital", "поддержка": "support", "производство ×": "production ×", "Авиационный завод (боевые самолёты)": "Aircraft factory (warplanes)", "Боевые самолёты": "Warplanes", "Боеприпасы": "Ammunition", "Бокситовый рудник": "Bauxite mine", "Бокситы": "Bauxite", "Бронетехника": "Armoured vehicles", "Ваше положение не позволяет принять этот закон.": "Your position does not allow adopting this law.", "Ваше положение:": "Your position:", "Военные заводы": "Military factories", "Военный завод (оружие)": "Military factory (arms)", "Военный завод (порох)": "Military factory (powder)", "Глина": "Clay", "Глиняный карьер": "Clay pit", "Городские законы": "City laws", "Государственные законы": "National laws", "Доменная печь": "Blast furnace", "Железная руда": "Iron ore", "Железный рудник": "Iron mine", "Завод боеприпасов": "Ammunition plant", "Закон": "Law", "Закон не соответствует вашему политическому строю.": "The law does not fit your political system.", "Закон отменён.": "The law was repealed.", "Законодательство": "Legislation", "Законы": "Laws", "Золотой прииск": "Gold mine", "Идёт составление:": "Being drafted:", "Каменный карьер": "Stone quarry", "Кодексы и конституция": "Codes and constitution", "Кодексы составляет глава государства.": "Codes are drafted by the head of state.", "Комиссия приступила к составлению документа:": "The commission began drafting:", "Комиссия уже работает над другим кодексом.": "The commission is already working on another code.", "Конституцию, уголовный и гражданский кодексы составляет только глава государства.": "Only the head of state drafts the constitution and the criminal and civil codes.", "Медный рудник": "Copper mine", "Медь": "Copper", "Мэр принимает городские законы, губернатор — ещё и региональные, глава государства — государственные (по подходящему строю). Итог всех законов:": "A mayor adopts city laws, a governor also regional ones, a head of state also national ones (as the system allows). Total effect of all laws:", "Недоступно при вашем положении.": "Unavailable at your position.", "Отменить": "Repeal", "Песок": "Sand", "Песчаный карьер": "Sand pit", "Принят документ:": "Document adopted:", "Принят закон:": "Law adopted:", "Принять": "Adopt", "Региональные законы": "Regional laws", "Селитра": "Saltpeter", "Селитряные разработки": "Saltpeter works", "Серебряный рудник": "Silver mine", "Сначала примите конституцию.": "Adopt the constitution first.", "Соляная копь": "Salt mine", "Срок — полгода.": "Term: half a year.", "Стекло": "Glass", "Стекольный завод": "Glassworks", "Танковый завод": "Tank factory", "Тюрьма и каторжные работы": "Prison and penal labour", "Угольная шахта": "Coal mine", "Шахты и карьеры": "Mines and quarries", "армия": "army", "готово": "ready", "не принят": "not adopted", "производство": "production", "строй:": "system:", "штурм": "assault", "Конституция": "Constitution", "Уголовный кодекс": "Criminal code", "Гражданский кодекс": "Civil code", "iPad: откройте «Поделиться» → «На экран Домой» — игра запустится на весь экран, а сохранения не будут стираться Safari.": "iPad: open Share → Add to Home Screen — the game will run full-screen and Safari will not erase your saves.", "Автосохранение делается каждые 3 минуты, а также при отплытии и прибытии, всегда в один слот. Сохранения хранятся в браузере этого устройства.": "Autosave happens every 3 minutes, and also on departure and arrival, always into a single slot. Saves are stored in this device’s browser.", "Автосохранение (каждые 3 мин)": "Autosave (every 3 min)", "Бонус: покупка": "Bonus: buying", "В портовых драках и на палубе отцовского судна вы научились держать оружие и не пугаться пиратов.": "In harbour brawls and on your father's deck you learned to handle weapons and not fear pirates.", "Ваш отец, известный купец, всю жизнь водил суда: покупал товары там, где они дёшевы, и вёз туда, где за них дают втридорога. Теперь его нет.": "Your father, a well-known merchant, sailed all his life: buying goods where they are cheap and carrying them where they fetch a fortune. Now he is gone.", "Ваш путь": "Your path", "Владыка мира": "Ruler of the World", "Вы завоевали мир.": "You conquered the world.", "Вы можете продолжить игру и выбрать другой путь.": "You may continue the game and choose another path.", "Вы начинаете простым торговцем. Но у каждого торговца есть мечта, и вам предстоит выбрать свой путь — сейчас или позже.": "You begin as a simple merchant. But every merchant has a dream, and you must choose your path — now or later.", "Вы стали хозяином мировой торговли.": "You became master of world trade.", "Выбран путь: мировое господство. Бонус: штурм +5%, содержание армии": "Path chosen: world domination. Bonus: assault +5%, army upkeep", "Выбран путь: торговая держава. Бонус: цены покупки": "Path chosen: trading power. Bonus: buying prices", "Выбрать путь завоевателя": "Choose the conqueror's path", "Выбрать путь торговца": "Choose the merchant's path", "Далее": "Next", "Захватить мир": "Conquer the world", "Капитал:": "Capital:", "Мир 1640 года велик и опасен: идут войны, пираты грабят караваны, а золото любит тех, кто умеет считать.": "The world of 1640 is vast and dangerous: wars rage, pirates plunder caravans, and gold loves those who can count.", "Мировое господство": "World domination", "Мировое господство.": "World domination.", "Назад": "Back", "Наследство": "Inheritance", "Остаться торговцем": "Remain a merchant", "Остаться торговцем и построить компанию, которая захватит всю мировую торговлю: склады и представительства в большинстве портов и несметные богатства.": "Remain a merchant and build a company that captures all world trade: warehouses and representations in most ports and untold riches.", "Отец брал вас в рейсы с двенадцати лет: вы знаете ветра и течения лучше многих капитанов.": "Your father took you on voyages from the age of twelve: you know the winds and currents better than many captains.", "Отец оставил не золото, а долги:": "Your father left not gold but debts:", "Покорённых государств:": "Conquered states:", "Портов с офисами:": "Ports with offices:", "Продолжить игру": "Continue the game", "Процветание ваших владений:": "Prosperity of your domains:", "Процветание портов с вашими офисами:": "Prosperity of ports with your offices:", "Путь можно изменить в любой момент кнопкой «": "You can change your path at any time with the button «", "Путь можно менять в любой момент, прогресс сохраняется. Когда цель достигнута, вы победите, но сможете продолжить игру.": "You can change your path at any time; progress is kept. When the goal is reached you win, but you can keep playing.", "Путь: торговец или завоеватель": "Path: merchant or conqueror", "Решу позже": "Decide later", "С детства вы помогали отцу сводить счёты в конторе: цену товара вы чуете безошибочно.": "Since childhood you helped your father settle accounts in the counting-house: you sense a good's price unerringly.", "Стать мэром, губернатором, правителем и захватить мир: города, страны, моря — половину мира под вашей властью.": "Become mayor, governor, ruler and conquer the world: cities, countries, seas — half the world under your rule.", "Торговая держава": "Trading power", "Торговая держава.": "Trading power.", "Хозяин мировой торговли": "Master of World Trade", "Цель: компания контролирует всю торговлю — представительства в портах, дающих 60% мирового процветания (и не менее 40% портов), и капитал от": "Goal: the company controls all trade — representations in ports making up 60% of world prosperity (and at least 40% of ports), and capital from", "Цель: под вашей властью половина мирового процветания и не менее трёх исчезнувших государств. Бонус: штурм +5%, содержание армии": "Goal: half of the world's prosperity under your rule and at least three vanished states. Bonus: assault +5%, army upkeep", "в верхней панели.": "in the top bar.", "выбран": "chosen", "золотых в кошельке.": "gold in your purse.", "компания «": "the company «", "контролирует торговлю всего мира: её склады и представительства стоят почти в каждом крупном порту, а капитал не поддаётся счёту. Купец из долгового наследника превратился в хозяина морей и дорог.": "controls the trade of the whole world: its warehouses and representations stand in almost every major port, and its capital is beyond counting. The merchant has gone from a debt-ridden heir to master of the seas and roads.", "наследник торгового дома, чьё имя ещё недавно произносили с уважением от Балтики до Индии.": "heir to a trading house whose name was recently spoken with respect from the Baltic to India.", "пахнет дёгтем, солью и пряностями. На причале стоит": "smells of tar, salt and spices. On the quay stands", "под вашей властью половина мира: города, страны и моря подчинены вашей воле. История пошла по вашему пути.": "half the world is under your rule: cities, countries and seas bow to your will. History has taken your path.", "продажа +3%, доходы +5%, производство +5%.": "selling +3%, income +5%, production +5%.", "продажи +3%, доходы +5%, производство +5%.": "selling +3%, income +5%, production +5%."}};
function buildTR(){const d=I18N[LANG];if(!d){TRE=null;return}const keys=Object.keys(d).sort((a,b)=>b.length-a.length);
 TRE=new RegExp("(?:"+keys.map(k=>(/^[А-Яа-яЁё]/.test(k)?"(?<![А-Яа-яЁё])":"")+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(/[А-Яа-яЁё]$/.test(k)?"(?![А-Яа-яЁё])":"")).join("|")+")","g");TCACHE=new Map()}
function TX(s){if(LANG=="ru"||!TRE||typeof s!="string"||!/[А-Яа-яЁё]/.test(s))return s;const sh=s.length<400;if(sh){const c=TCACHE.get(s);if(c!==undefined)return c}
 const r=s.replace(TRE,m=>I18N[LANG][m]!==undefined?I18N[LANG][m]:m);if(sh){if(TCACHE.size>4000)TCACHE.clear();TCACHE.set(s,r)}return r}
(function(){if(typeof Element!="undefined"){const d=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");if(d)Object.defineProperty(Element.prototype,"innerHTML",{get(){return d.get.call(this)},set(v){d.set.call(this,TX(v))},configurable:true})}
 if(typeof CanvasRenderingContext2D!="undefined"){const P=CanvasRenderingContext2D.prototype,f=P.fillText,s=P.strokeText,m=P.measureText;P.fillText=function(t,x,y,w){return f.call(this,TX(t),x,y,w)};P.strokeText=function(t,x,y,w){return s.call(this,TX(t),x,y,w)};P.measureText=function(t){return m.call(this,TX(t))}}})();
const SETKEY="vt_settings";let SET={lang:null,sound:true,vol:.6,god:false};
function loadSettings(){try{Object.assign(SET,JSON.parse(localStorage.getItem(SETKEY)||"{}"))}catch(e){}
 if(!SET.lang)SET.lang=((typeof navigator!="undefined"&&navigator.language)||"ru").toLowerCase().startsWith("ru")?"ru":"en";LANG=SET.lang;buildTR();if(typeof document!="undefined"){document.documentElement.lang=LANG;document.title=TX("Путь Торговца")}}
function saveSettings(){try{localStorage.setItem(SETKEY,JSON.stringify(SET))}catch(e){}}

const GOODS=[["Меха",90],["Рыба",25],["Хлеб",30],["Соль",20],["Лес",35],["Сукно",40],["Вино",55],["Железо",70],["Янтарь",120],["Ситец",80],["Кофе",110],["Чай",130],["Специи",150],["Фарфор",200],["Шёлк",220],["Слоновая кость",300],["Золото",420],["Серебро",260],["Сахар",75],["Табак",85],["Ром",65],["Оружие",110],["Порох",70],["Какао",95,1650],["Картофель",30,1700],["Уголь",40,1780],["Каучук",120,1780],["Сталь",90,1860],["Нефть",70,1870],["Автомобили",450,1910],["Электроника",380,1960],["Рожь",32],["Пшеница",42],["Пшено",28],["Рис",36],["Кукуруза",26],["Камень и кирпич",35],["Бумага и книги",60],["Лекарства",140,1700],["Лошади",100],["Алюминий",160,1910],["Шерсть",30],["Пиво",22],["Водка",50],["Виски",75],["Коньяк",105],["Шампанское",150,1700],["Портвейн и херес",80],["Стекло",55],["Песок",12],["Глина",15],["Железная руда",35],["Медь",80],["Селитра",45],["Бокситы",60,1900],["Боеприпасы",50,1850],["Бронетехника",500,1916],["Боевые самолёты",900,1935]];
const G={fur:0,fish:1,grain:2,salt:3,wood:4,cloth:5,wine:6,iron:7,amber:8,cotton:9,coffee:10,tea:11,spice:12,porc:13,silk:14,ivory:15,gold:16,silver:17,sugar:18,tobacco:19,rum:20,arms:21,powder:22,cocoa:23,potato:24,coal:25,rubber:26,steel:27,oil:28,cars:29,elec:30,rye:31,wheat:32,millet:33,rice:34,maize:35,stone:36,paper:37,medic:38,horse:39,alum:40,wool:41,beer:42,vodka:43,whisky:44,cognac:45,champ:46,porto:47,glass:48,sand:49,clay:50,ore:51,copper:52,saltpeter:53,bauxite:54,ammo:55,armor:56,warplane:57};
const REG={N:{n:"Русский Север",c:"#ff8a8a"},B:{n:"Балтика",c:"#ffb66b"},E:{n:"Европа",c:"#ffe36b"},M:{n:"Средиземноморье",c:"#c6f56b"},A:{n:"Африка",c:"#6bf5a8"},W:{n:"Ближний Восток",c:"#6bd8f5"},I:{n:"Индия и ЮВА",c:"#a9b8ff"},C:{n:"Китай и Япония",c:"#e0a0ff"},Z:{n:"Америка",c:"#ff9ad5"}};
const PORTS=[{"n": "Архангельск", "lon": 40.5, "lat": 64.5, "r": "N", "p": [[0, 2.8], [4, 2.8], [1, 1.8]], "c": [[6, 0.8], [5, 0.8], [7, 0.8], [12, 0.8], [14, 0.8], [3, 0.8], [8, 0.8]], "ice": [11, 12, 1, 2, 3, 4, 5], "inland": false, "w0": 25, "nat": "RU"}, {"n": "Кола", "lon": 33.0, "lat": 68.9, "r": "N", "p": [[1, 2.8], [3, 1.8], [0, 1.8]], "c": [[2, 0.8], [6, 0.8], [5, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "RU"}, {"n": "Пустозёрск", "lon": 52.3, "lat": 67.6, "r": "N", "p": [[0, 2.8], [1, 1.8]], "c": [[2, 0.8], [5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8]], "ice": [10, 11, 12, 1, 2, 3, 4, 5, 6], "inland": false, "w0": 25, "nat": "RU"}, {"n": "Мангазея", "lon": 82.3, "lat": 66.7, "r": "N", "p": [[0, 2.8]], "c": [[2, 0.8], [5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8], [14, 0.8]], "ice": [10, 11, 12, 1, 2, 3, 4, 5, 6], "inland": false, "w0": 25, "nat": "RU", "until": [1672, 1]}, {"n": "Охотск", "lon": 143.2, "lat": 59.4, "r": "N", "p": [[0, 2.8], [1, 1.8], [15, 1.8]], "c": [[2, 0.8], [5, 0.8], [7, 0.8], [3, 0.8], [6, 0.8]], "ice": [11, 12, 1, 2, 3, 4, 5], "inland": false, "w0": 25, "nat": "RU", "from": [1647, 1], "off": true}, {"n": "Анадырск", "lon": 177.5, "lat": 64.7, "r": "N", "p": [[15, 2.8], [0, 1.8]], "c": [[2, 0.8], [5, 0.8], [7, 0.8], [3, 0.8]], "ice": [10, 11, 12, 1, 2, 3, 4, 5, 6], "inland": false, "w0": 25, "nat": "RU", "from": [1649, 1], "off": true}, {"n": "Нарва", "lon": 28.2, "lat": 59.4, "r": "B", "p": [[4, 2.8], [2, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [3, 0.8], [12, 0.8], [7, 0.8]], "ice": [1, 2, 3], "inland": false, "w0": 25, "nat": "SE"}, {"n": "Ревель", "lon": 24.75, "lat": 59.44, "r": "B", "p": [[2, 2.8], [4, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [12, 0.8], [3, 0.8], [7, 0.8]], "ice": [1, 2, 3], "inland": false, "w0": 25, "nat": "SE"}, {"n": "Рига", "lon": 24.1, "lat": 56.9, "r": "B", "p": [[4, 2.8], [2, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [3, 0.8], [12, 0.8], [14, 0.8]], "ice": [12, 1, 2, 3], "inland": false, "w0": 25, "nat": "SE"}, {"n": "Кёнигсберг", "lon": 20.5, "lat": 54.7, "r": "B", "p": [[8, 2.8], [2, 1.8], [4, 1.8]], "c": [[5, 0.8], [6, 0.8], [12, 0.8], [3, 0.8], [7, 0.8]], "ice": [1, 2, 3], "inland": false, "w0": 25, "nat": "HA"}, {"n": "Данциг", "lon": 18.65, "lat": 54.35, "r": "B", "p": [[2, 2.8], [4, 1.8], [8, 1.8]], "c": [[5, 0.8], [6, 0.8], [12, 0.8], [3, 0.8], [14, 0.8], [11, 0.8]], "ice": [1, 2], "inland": false, "w0": 25, "nat": "HA"}, {"n": "Стокгольм", "lon": 18, "lat": 59.3, "r": "B", "p": [[7, 2.8], [4, 1.8], [17, 1.8]], "c": [[2, 0.8], [6, 0.8], [5, 0.8], [12, 0.8], [3, 0.8]], "ice": [1, 2, 3], "inland": false, "w0": 25, "nat": "SE"}, {"n": "Копенгаген", "lon": 12.57, "lat": 55.68, "r": "B", "p": [[1, 1.8], [2, 1.8]], "c": [[6, 0.8], [12, 0.8], [5, 0.8], [14, 0.8], [0, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "DK"}, {"n": "Гамбург", "lon": 10, "lat": 53.5, "r": "B", "p": [[5, 1.8], [2, 1.8]], "c": [[12, 0.8], [14, 0.8], [0, 0.8], [10, 0.8], [11, 0.8], [8, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "HA"}, {"n": "Берген", "lon": 5.3, "lat": 60.4, "r": "B", "p": [[1, 2.8], [4, 1.8]], "c": [[2, 0.8], [6, 0.8], [5, 0.8], [3, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "DK"}, {"n": "Лондон", "lon": -0.1, "lat": 51.5, "r": "E", "p": [[5, 2.8], [7, 1.8]], "c": [[0, 0.8], [12, 0.8], [14, 0.8], [11, 0.8], [10, 0.8], [6, 0.8], [8, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 50, "nat": "EN"}, {"n": "Амстердам", "lon": 4.9, "lat": 52.4, "r": "E", "p": [[1, 1.8], [5, 1.8], [13, 1.8]], "c": [[0, 0.8], [4, 0.8], [2, 0.8], [8, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 60, "nat": "NL"}, {"n": "Бордо", "lon": -0.57, "lat": 44.84, "r": "E", "p": [[6, 2.8], [3, 1.8]], "c": [[5, 0.8], [0, 0.8], [1, 0.8], [4, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR"}, {"n": "Лиссабон", "lon": -9.1, "lat": 38.7, "r": "E", "p": [[3, 2.8], [6, 1.8], [12, 1.8]], "c": [[2, 0.8], [0, 0.8], [4, 0.8], [5, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 45, "nat": "PT"}, {"n": "Севилья", "lon": -6, "lat": 37.4, "r": "E", "p": [[17, 2.8], [6, 1.8]], "c": [[5, 0.8], [7, 0.8], [1, 0.8], [4, 0.8], [12, 0.8]], "ice": [], "inland": false, "w0": 50, "nat": "ES"}, {"n": "Марсель", "lon": 5.4, "lat": 43.3, "r": "E", "p": [[6, 1.8], [3, 1.8], [5, 1.8]], "c": [[0, 0.8], [2, 0.8], [12, 0.8], [4, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR"}, {"n": "Генуя", "lon": 8.9, "lat": 44.4, "r": "M", "p": [[14, 1.8], [5, 1.8]], "c": [[2, 0.8], [12, 0.8], [10, 0.8], [0, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "IT"}, {"n": "Венеция", "lon": 12.3, "lat": 45.4, "r": "M", "p": [[14, 1.8], [6, 1.8], [13, 1.8]], "c": [[12, 1.15], [0, 0.8], [2, 0.8], [9, 0.8], [10, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 55, "nat": "IT"}, {"n": "Неаполь", "lon": 14.3, "lat": 40.8, "r": "M", "p": [[6, 2.8], [14, 1.8], [2, 1.8]], "c": [[7, 0.8], [0, 0.8], [1, 0.8], [4, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES"}, {"n": "Рагуза", "lon": 18.1, "lat": 42.65, "r": "M", "p": [[3, 2.8], [6, 1.8]], "c": [[2, 0.8], [5, 0.8], [7, 0.8], [12, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "IT"}, {"n": "Константинополь", "lon": 29, "lat": 41, "r": "M", "p": [[2, 1.8], [9, 1.8]], "c": [[0, 1.15], [7, 0.8], [5, 0.8], [12, 0.8], [4, 0.8], [1, 0.8]], "ice": [], "inland": false, "w0": 60, "nat": "OT"}, {"n": "Смирна", "lon": 27.14, "lat": 38.42, "r": "M", "p": [[14, 2.8], [9, 2.8]], "c": [[5, 0.8], [7, 0.8], [0, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Кафа", "lon": 35.4, "lat": 45.0, "r": "M", "p": [[1, 2.8], [2, 2.8], [3, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [12, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Мазаган", "lon": -8.5, "lat": 33.3, "r": "A", "p": [[2, 1.8], [3, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Алжир", "lon": 3, "lat": 36.8, "r": "A", "p": [[2, 1.8]], "c": [[5, 0.8], [7, 0.8], [4, 0.8], [8, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Тунис", "lon": 10.2, "lat": 36.8, "r": "A", "p": [[2, 1.8], [3, 1.8]], "c": [[5, 0.8], [7, 0.8], [4, 0.8], [0, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Александрия", "lon": 29.9, "lat": 31.2, "r": "A", "p": [[2, 2.8], [9, 1.8], [10, 1.8], [12, 1.8]], "c": [[4, 0.8], [7, 0.8], [5, 0.8], [17, 0.8], [0, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Сен-Луи", "lon": -16.5, "lat": 16.0, "r": "A", "p": [[15, 1.8], [16, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR", "from": [1659, 1], "off": true}, {"n": "Эльмина", "lon": -1.35, "lat": 5.1, "r": "A", "p": [[16, 2.8], [15, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [9, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "NL"}, {"n": "Луанда", "lon": 13.2, "lat": -8.8, "r": "A", "p": [[15, 1.8], [4, 1.8]], "c": [[6, 0.8], [5, 0.8], [7, 0.8], [9, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Кейптаун", "lon": 18.4, "lat": -33.9, "r": "A", "p": [[1, 1.8], [3, 1.8], [2, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [9, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "NL", "from": [1652, 4], "off": true}, {"n": "Софала", "lon": 34.8, "lat": -19.8, "r": "A", "p": [[16, 2.8], [15, 1.8]], "c": [[9, 0.8], [7, 0.8], [13, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Мозамбик", "lon": 40.7, "lat": -15.0, "r": "A", "p": [[15, 1.8], [16, 1.8]], "c": [[9, 0.8], [5, 0.8], [7, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Момбаса", "lon": 39.7, "lat": -4, "r": "A", "p": [[15, 2.8], [2, 1.8]], "c": [[9, 0.8], [13, 0.8], [7, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Массауа", "lon": 39.4, "lat": 15.6, "r": "A", "p": [[15, 1.8], [10, 1.8]], "c": [[5, 0.8], [7, 0.8], [9, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Бейрут", "lon": 35.5, "lat": 33.9, "r": "W", "p": [[14, 2.8], [9, 1.8], [6, 1.8]], "c": [[5, 0.8], [7, 0.8], [0, 0.8], [17, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Басра", "lon": 47.8, "lat": 30.5, "r": "W", "p": [[2, 1.8], [9, 1.8]], "c": [[4, 0.8], [7, 0.8], [5, 0.8], [12, 0.8], [13, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Бендер-Аббас", "lon": 56.27, "lat": 27.18, "r": "W", "p": [[14, 2.8], [3, 1.8]], "c": [[5, 0.8], [7, 0.8], [12, 0.8], [13, 0.8], [11, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "AR"}, {"n": "Маскат", "lon": 58.6, "lat": 23.6, "r": "W", "p": [[1, 1.8], [2, 1.8]], "c": [[9, 0.8], [14, 0.8], [11, 0.8], [7, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "AR"}, {"n": "Аден", "lon": 45, "lat": 12.8, "r": "W", "p": [[10, 1.8], [3, 1.8]], "c": [[9, 0.8], [5, 0.8], [7, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "AR"}, {"n": "Мокка", "lon": 43.25, "lat": 13.3, "r": "W", "p": [[10, 2.8]], "c": [[9, 0.8], [5, 0.8], [7, 0.8], [12, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "AR"}, {"n": "Сурат", "lon": 72.8, "lat": 21.2, "r": "I", "p": [[9, 2.8], [14, 1.8]], "c": [[17, 1.15], [16, 0.8], [7, 0.8], [4, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "IN"}, {"n": "Гоа", "lon": 73.85, "lat": 15.5, "r": "I", "p": [[12, 1.8], [9, 1.8]], "c": [[17, 0.8], [6, 0.8], [7, 0.8], [5, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "PT"}, {"n": "Кочин", "lon": 76.25, "lat": 9.97, "r": "I", "p": [[12, 2.8], [4, 1.8]], "c": [[17, 0.8], [5, 0.8], [7, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Каликут", "lon": 75.77, "lat": 11.25, "r": "I", "p": [[12, 2.8], [9, 1.8]], "c": [[17, 0.8], [6, 0.8], [7, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "IN"}, {"n": "Коломбо", "lon": 79.9, "lat": 6.9, "r": "I", "p": [[12, 2.8], [15, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [17, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Хугли", "lon": 88.1, "lat": 22.95, "r": "I", "p": [[9, 2.8], [14, 1.8], [2, 2.8]], "c": [[17, 0.8], [7, 0.8], [5, 0.8], [6, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "IN"}, {"n": "Аютия", "lon": 100.6, "lat": 14.4, "r": "I", "p": [[2, 2.8], [4, 1.8], [15, 1.8], [12, 1.8]], "c": [[9, 0.8], [7, 0.8], [13, 0.8], [17, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "SEA"}, {"n": "Малакка", "lon": 102.2, "lat": 2.2, "r": "I", "p": [[12, 1.8], [4, 1.8]], "c": [[9, 0.8], [13, 0.8], [14, 0.8], [17, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Бантам", "lon": 106.15, "lat": -6.03, "r": "I", "p": [[12, 2.8]], "c": [[9, 0.8], [17, 0.8], [7, 0.8], [13, 0.8], [5, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "SEA"}, {"n": "Батавия", "lon": 106.8, "lat": -6.2, "r": "I", "p": [[12, 2.8], [2, 1.8]], "c": [[9, 0.8], [17, 0.8], [5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "NL"}, {"n": "Амбон", "lon": 128.2, "lat": -3.7, "r": "I", "p": [[12, 2.8]], "c": [[9, 0.8], [7, 0.8], [5, 0.8], [17, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "NL"}, {"n": "Манила", "lon": 121, "lat": 14.6, "r": "I", "p": [[17, 1.8], [2, 1.8], [4, 1.8]], "c": [[14, 1.15], [13, 1.15], [11, 0.8], [12, 0.8], [15, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES"}, {"n": "Нагасаки", "lon": 129.9, "lat": 32.7, "r": "C", "p": [[17, 2.8], [7, 1.8]], "c": [[14, 1.15], [12, 0.8], [9, 0.8], [13, 0.8], [15, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "JP"}, {"n": "Форт Зеландия", "lon": 120.16, "lat": 23.0, "r": "C", "p": [[0, 1.8], [2, 1.8]], "c": [[14, 0.8], [7, 0.8], [17, 0.8], [5, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "NL"}, {"n": "Макао", "lon": 113.5, "lat": 22.2, "r": "C", "p": [[14, 1.8], [13, 1.8], [11, 1.8]], "c": [[17, 1.15], [12, 0.8], [5, 0.8], [6, 0.8], [15, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "PT"}, {"n": "Гуанчжоу", "lon": 113.3, "lat": 23.1, "r": "C", "p": [[14, 2.8], [13, 2.8], [11, 2.8]], "c": [[17, 1.15], [12, 0.8], [9, 0.8], [15, 0.8], [16, 0.8]], "ice": [], "inland": false, "w0": 50, "nat": "CN"}, {"n": "Сямэнь", "lon": 118.1, "lat": 24.5, "r": "C", "p": [[11, 2.8], [13, 1.8], [14, 1.8]], "c": [[17, 0.8], [12, 0.8], [15, 0.8], [9, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "CN"}, {"n": "Нинбо", "lon": 121.5, "lat": 29.9, "r": "C", "p": [[14, 2.8], [11, 1.8], [13, 1.8]], "c": [[17, 1.15], [12, 0.8], [0, 0.8], [4, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "CN"}, {"n": "Килия", "lon": 29.25, "lat": 45.2, "r": "M", "p": [[2, 1.8], [1, 1.8], [3, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [12, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "OT"}, {"n": "Холмогоры", "lon": 41.1, "lat": 64.2, "r": "N", "p": [[0, 1.8], [4, 1.8], [1, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 28, "nat": "RU"}, {"n": "Великий Устюг", "lon": 46.3, "lat": 60.8, "r": "N", "p": [[0, 2.8], [7, 1.8]], "c": [[3, 0.8], [5, 0.8], [6, 0.8], [2, 0.8]], "ice": [], "inland": true, "w0": 25, "nat": "RU"}, {"n": "Вологда", "lon": 39.9, "lat": 59.2, "r": "N", "p": [[4, 1.8], [0, 1.8], [2, 1.8]], "c": [[3, 0.8], [5, 0.8], [6, 0.8], [12, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "RU"}, {"n": "Ярославль", "lon": 39.9, "lat": 57.6, "r": "N", "p": [[2, 1.8], [0, 1.8], [4, 1.8]], "c": [[3, 0.8], [5, 0.8], [6, 0.8], [14, 0.8], [12, 0.8]], "ice": [], "inland": true, "w0": 35, "nat": "RU"}, {"n": "Москва", "lon": 37.6, "lat": 55.75, "r": "N", "p": [[2, 1.8], [0, 1.8], [4, 1.8]], "c": [[12, 1.15], [14, 1.15], [5, 0.8], [6, 0.8], [7, 0.8], [11, 0.8]], "ice": [], "inland": true, "w0": 60, "nat": "RU"}, {"n": "Нижний Новгород", "lon": 44.0, "lat": 56.3, "r": "N", "p": [[2, 1.8], [3, 2.8], [1, 1.8]], "c": [[5, 0.8], [6, 0.8], [12, 0.8], [14, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 35, "nat": "RU"}, {"n": "Казань", "lon": 49.1, "lat": 55.8, "r": "N", "p": [[0, 1.8], [2, 1.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [14, 0.8], [12, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "RU"}, {"n": "Астрахань", "lon": 48.0, "lat": 46.35, "r": "N", "p": [[1, 2.8], [3, 2.8], [14, 1.8]], "c": [[5, 0.8], [4, 0.8], [7, 0.8], [2, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "RU"}, {"n": "Кёльн", "lon": 6.96, "lat": 50.94, "r": "E", "p": [[6, 1.8], [5, 1.8], [7, 1.8]], "c": [[0, 0.8], [12, 0.8], [14, 0.8], [1, 0.8], [11, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "HA"}, {"n": "Франкфурт", "lon": 8.68, "lat": 50.11, "r": "E", "p": [[6, 1.8], [5, 1.8]], "c": [[0, 0.8], [12, 0.8], [14, 0.8], [10, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "HA"}, {"n": "Магдебург", "lon": 11.63, "lat": 52.12, "r": "B", "p": [[2, 2.8], [7, 1.8]], "c": [[6, 0.8], [12, 0.8], [3, 0.8], [1, 0.8], [5, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "HA"}, {"n": "Прага", "lon": 14.42, "lat": 50.09, "r": "E", "p": [[7, 1.8], [2, 1.8]], "c": [[12, 0.8], [14, 0.8], [6, 0.8], [1, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 40, "nat": "HA"}, {"n": "Торунь", "lon": 18.6, "lat": 53.0, "r": "B", "p": [[2, 2.8], [4, 1.8]], "c": [[5, 0.8], [6, 0.8], [3, 0.8], [12, 0.8]], "ice": [], "inland": true, "w0": 28, "nat": "HA"}, {"n": "Варшава", "lon": 21.0, "lat": 52.2, "r": "B", "p": [[2, 2.8], [4, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [12, 0.8], [14, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 35, "nat": "HA"}, {"n": "Краков", "lon": 19.9, "lat": 50.06, "r": "B", "p": [[3, 2.8], [7, 1.8]], "c": [[6, 0.8], [12, 0.8], [14, 0.8], [5, 0.8], [1, 0.8]], "ice": [], "inland": true, "w0": 35, "nat": "HA"}, {"n": "Полоцк", "lon": 28.8, "lat": 55.5, "r": "B", "p": [[4, 1.8], [0, 1.8], [2, 1.8]], "c": [[3, 0.8], [5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 22, "nat": "RU"}, {"n": "Белград", "lon": 20.46, "lat": 44.8, "r": "M", "p": [[2, 1.8], [6, 1.8], [9, 1.8]], "c": [[5, 0.8], [7, 0.8], [12, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 25, "nat": "OT"}, {"n": "Вена", "lon": 16.37, "lat": 48.2, "r": "E", "p": [[6, 1.8], [7, 1.8]], "c": [[12, 0.8], [14, 0.8], [0, 0.8], [10, 0.8], [1, 0.8]], "ice": [], "inland": true, "w0": 50, "nat": "HA"}, {"n": "Каир", "lon": 31.25, "lat": 30.05, "r": "A", "p": [[9, 1.8], [2, 2.8], [10, 1.8]], "c": [[4, 0.8], [7, 0.8], [5, 0.8], [0, 0.8], [17, 0.8]], "ice": [], "inland": true, "w0": 50, "nat": "OT"}, {"n": "Асуан", "lon": 32.9, "lat": 24.1, "r": "A", "p": [[15, 1.8], [16, 2.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [9, 0.8]], "ice": [], "inland": true, "w0": 18, "nat": "OT"}, {"n": "Багдад", "lon": 44.4, "lat": 33.3, "r": "W", "p": [[14, 1.8], [9, 1.8], [2, 1.8]], "c": [[7, 0.8], [5, 0.8], [4, 0.8], [12, 0.8], [13, 0.8], [11, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "OT"}, {"n": "Алеппо", "lon": 37.16, "lat": 36.2, "r": "W", "p": [[14, 2.8], [9, 1.8]], "c": [[5, 0.8], [7, 0.8], [0, 0.8], [12, 0.8], [4, 0.8]], "ice": [], "inland": true, "w0": 40, "nat": "OT"}, {"n": "Патна", "lon": 85.1, "lat": 25.6, "r": "I", "p": [[2, 1.8], [9, 1.8], [14, 1.8]], "c": [[17, 1.15], [7, 0.8], [5, 0.8], [6, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "IN"}, {"n": "Дакка", "lon": 90.4, "lat": 23.7, "r": "I", "p": [[9, 2.8], [14, 1.8], [2, 1.8]], "c": [[17, 1.15], [7, 0.8], [5, 0.8], [3, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "IN"}, {"n": "Ханчжоу", "lon": 120.16, "lat": 30.25, "r": "C", "p": [[14, 2.8], [11, 1.8]], "c": [[17, 1.15], [12, 0.8], [0, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 50, "nat": "CN"}, {"n": "Нанкин", "lon": 118.8, "lat": 32.05, "r": "C", "p": [[14, 1.8], [9, 1.8], [13, 1.8]], "c": [[17, 1.15], [12, 0.8], [0, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 55, "nat": "CN"}, {"n": "Пекин", "lon": 116.4, "lat": 39.9, "r": "C", "p": [[14, 1.8], [13, 1.8]], "c": [[17, 1.15], [0, 1.15], [12, 0.8], [15, 0.8], [16, 0.8]], "ice": [], "inland": true, "w0": 65, "nat": "CN"}, {"n": "Якутск", "lon": 129.73, "lat": 62.03, "r": "N", "p": [[0, 2.8], [15, 1.8]], "c": [[2, 0.8], [7, 0.8], [5, 0.8], [3, 0.8], [6, 0.8]], "ice": [], "inland": true, "w0": 15, "nat": "RU"}, {"n": "Квебек", "lon": -71.2, "lat": 46.8, "r": "Z", "p": [[0, 2.8], [1, 1.8], [4, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [18, 0.8], [3, 0.8]], "ice": [12, 1, 2, 3, 4], "inland": false, "w0": 25, "nat": "FR"}, {"n": "Бостон", "lon": -71.06, "lat": 42.36, "r": "Z", "p": [[1, 2.8], [4, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [18, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "EN"}, {"n": "Новый Амстердам", "lon": -74.0, "lat": 40.7, "r": "Z", "p": [[0, 2.8], [19, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8], [18, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "NL"}, {"n": "Джеймстаун", "lon": -76.7, "lat": 37.2, "r": "Z", "p": [[19, 2.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN"}, {"n": "Бриджтаун", "lon": -59.6, "lat": 13.1, "r": "Z", "p": [[18, 2.8], [19, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [1, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "EN"}, {"n": "Гавана", "lon": -82.35, "lat": 23.15, "r": "Z", "p": [[19, 2.8], [18, 1.8], [17, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [2, 0.8], [1, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "ES"}, {"n": "Санто-Доминго", "lon": -69.9, "lat": 18.47, "r": "Z", "p": [[18, 1.8], [19, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "ES"}, {"n": "Веракрус", "lon": -96.13, "lat": 19.2, "r": "Z", "p": [[17, 2.8], [18, 1.8]], "c": [[5, 1.15], [7, 0.8], [6, 0.8], [14, 0.8], [13, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "ES"}, {"n": "Картахена", "lon": -75.55, "lat": 10.4, "r": "Z", "p": [[16, 1.8], [17, 2.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "ES"}, {"n": "Портобело", "lon": -79.65, "lat": 9.55, "r": "Z", "p": [[17, 2.8], [16, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "ES"}, {"n": "Панама", "lon": -79.5, "lat": 8.95, "r": "Z", "p": [[17, 2.8], [16, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [14, 0.8], [13, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "ES"}, {"n": "Акапулько", "lon": -99.9, "lat": 16.85, "r": "Z", "p": [[17, 1.8]], "c": [[14, 1.15], [13, 1.15], [12, 0.8], [9, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "ES"}, {"n": "Кальяо", "lon": -77.15, "lat": -12.05, "r": "Z", "p": [[17, 2.8], [16, 1.8], [18, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [14, 0.8]], "ice": [], "inland": false, "w0": 45, "nat": "ES"}, {"n": "Баия", "lon": -38.5, "lat": -13.0, "r": "Z", "p": [[18, 2.8], [19, 1.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8], [1, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "PT"}, {"n": "Ресифи", "lon": -34.88, "lat": -8.05, "r": "Z", "p": [[18, 2.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8], [1, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "NL"}, {"n": "Рио-де-Жанейро", "lon": -43.2, "lat": -22.9, "r": "Z", "p": [[18, 1.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [3, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "PT"}, {"n": "Буэнос-Айрес", "lon": -58.4, "lat": -34.6, "r": "Z", "p": [[0, 1.8], [17, 1.8], [3, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [18, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES"}, {"n": "Арика", "lon": -70.3, "lat": -18.5, "r": "Z", "p": [[17, 2.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES"}, {"n": "Вальпараисо", "lon": -71.6, "lat": -33.0, "r": "Z", "p": [[2, 2.8], [6, 1.8], [1, 1.8]], "c": [[5, 0.8], [7, 0.8], [17, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES"}, {"n": "Мехико", "lon": -99.13, "lat": 19.43, "r": "Z", "p": [[17, 2.8], [2, 1.8], [18, 1.8]], "c": [[5, 1.15], [6, 0.8], [7, 0.8], [14, 0.8], [12, 0.8]], "ice": [], "inland": true, "w0": 60, "nat": "ES"}, {"n": "Потоси", "lon": -65.75, "lat": -19.58, "r": "Z", "p": [[17, 2.8]], "c": [[6, 0.8], [5, 0.8], [7, 0.8], [18, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "ES"}, {"n": "Тортуга", "lon": -72.8, "lat": 20.05, "r": "Z", "p": [[17, 2.8], [14, 1.8], [12, 1.8], [15, 1.8], [16, 1.8], [18, 1.8]], "c": [[20, 1.15], [21, 1.15], [22, 1.15], [6, 1.15], [5, 1.15], [7, 1.15], [2, 1.15], [19, 1.15]], "ice": [], "inland": false, "w0": 15, "nat": "PI", "pirate": true}, {"n": "Сале", "lon": -6.8, "lat": 34.05, "r": "A", "p": [[14, 1.8], [17, 1.8], [15, 1.8], [16, 1.8], [13, 1.8]], "c": [[21, 1.15], [22, 1.15], [4, 1.15], [7, 1.15], [5, 1.15], [2, 1.15], [20, 1.15]], "ice": [], "inland": false, "w0": 15, "nat": "PI", "pirate": true}, {"n": "Санкт-Петербург", "lon": 30.25, "lat": 59.93, "r": "B", "p": [[4, 2.8], [0, 1.8], [2, 1.8]], "c": [[6, 0.8], [5, 0.8], [7, 0.8], [18, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "RU", "off": true, "from": [1703, 1]}, {"n": "Калькутта", "lon": 88.35, "lat": 22.55, "r": "I", "p": [[9, 2.8], [14, 1.8], [12, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [17, 0.8]], "ice": [], "inland": false, "w0": 40, "nat": "EN", "off": true, "from": [1690, 1]}, {"n": "Филадельфия", "lon": -75.1, "lat": 39.6, "r": "Z", "p": [[2, 2.8], [4, 1.8], [7, 1.8]], "c": [[5, 0.8], [6, 0.8], [18, 0.8], [19, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "EN", "off": true, "from": [1682, 1]}, {"n": "Чарльстон", "lon": -79.9, "lat": 32.75, "r": "Z", "p": [[19, 1.8], [2, 2.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "off": true, "from": [1670, 1]}, {"n": "Новый Орлеан", "lon": -90.1, "lat": 29.95, "r": "Z", "p": [[18, 2.8], [19, 1.8], [0, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "FR", "off": true, "from": [1718, 1]}, {"n": "Монтевидео", "lon": -56.2, "lat": -34.9, "r": "Z", "p": [[0, 2.8], [3, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES", "off": true, "from": [1726, 1]}, {"n": "Саванна", "lon": -81.0, "lat": 32.0, "r": "Z", "p": [[9, 2.8], [4, 1.8], [19, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "off": true, "from": [1733, 1]}, {"n": "Галифакс", "lon": -63.57, "lat": 44.65, "r": "Z", "p": [[1, 2.8], [4, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [18, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "off": true, "from": [1749, 1]}, {"n": "Сан-Франциско", "lon": -122.4, "lat": 37.8, "r": "Z", "p": [[0, 1.8], [2, 1.8], [16, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "ES", "off": true, "from": [1776, 1]}, {"n": "Севастополь", "lon": 33.5, "lat": 44.6, "r": "M", "p": [[2, 2.8], [1, 1.8], [3, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [21, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "RU", "off": true, "from": [1783, 1]}, {"n": "Сидней", "lon": 151.2, "lat": -33.85, "r": "I", "p": [[4, 1.8], [0, 1.8], [16, 1.8]], "c": [[5, 0.8], [7, 0.8], [6, 0.8], [20, 1.15]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "off": true, "from": [1788, 1]}, {"n": "Одесса", "lon": 30.75, "lat": 46.45, "r": "M", "p": [[2, 2.8], [3, 1.8]], "c": [[5, 0.8], [6, 0.8], [7, 0.8], [18, 0.8], [19, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "RU", "off": true, "from": [1794, 1]}, {"n": "Сингапур", "lon": 103.85, "lat": 1.28, "r": "I", "p": [[12, 1.8], [14, 1.8], [13, 1.8]], "c": [[5, 0.8], [7, 0.8], [20, 0.8], [6, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "SEA", "off": true, "from": [1819, 1]}, {"n": "Гонконг", "lon": 114.17, "lat": 22.28, "r": "C", "p": [[14, 1.8], [11, 2.8], [13, 2.8]], "c": [[5, 0.8], [7, 0.8], [20, 0.8], [17, 0.8]], "ice": [], "inland": false, "w0": 35, "nat": "CN", "off": true, "from": [1841, 1]}, {"n": "Шанхай", "lon": 121.5, "lat": 31.2, "r": "C", "p": [[14, 2.8], [11, 2.8], [13, 1.8]], "c": [[5, 0.8], [7, 0.8], [17, 0.8], [20, 0.8]], "ice": [], "inland": false, "w0": 45, "nat": "CN", "off": true, "from": [1843, 1]}, {"n": "Дакар", "lon": -17.4, "lat": 14.7, "r": "A", "p": [[16, 1.8], [15, 1.8], [2, 1.8]], "c": [[5, 0.8], [7, 0.8], [20, 0.8], [6, 0.8], [21, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR", "off": true, "from": [1857, 1]}, {"n": "Владивосток", "lon": 131.9, "lat": 43.1, "r": "C", "p": [[1, 1.8], [0, 1.8], [4, 1.8]], "c": [[5, 0.8], [7, 0.8], [2, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "RU", "off": true, "from": [1860, 1]}, {"n": "Ванкувер", "lon": -123.1, "lat": 49.3, "r": "Z", "p": [[4, 2.8], [1, 1.8], [0, 1.8]], "c": [[5, 0.8], [7, 0.8], [18, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "off": true, "from": [1886, 1]}, {"n": "Нюрнберг", "lon": 11.1, "lat": 49.45, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "HA"}, {"n": "Лейпциг", "lon": 12.4, "lat": 51.3, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 28, "nat": "HA"}, {"n": "Буда", "lon": 19.04, "lat": 47.5, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "OT"}, {"n": "Базель", "lon": 7.59, "lat": 47.56, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "HA"}, {"n": "Львов", "lon": 24.03, "lat": 49.84, "r": "B", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 25, "nat": "HA"}, {"n": "Дамаск", "lon": 36.3, "lat": 33.5, "r": "W", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 40, "nat": "OT"}, {"n": "Исфахан", "lon": 51.7, "lat": 32.65, "r": "W", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "AR"}, {"n": "Бухара", "lon": 64.4, "lat": 39.77, "r": "W", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 30, "nat": "AR"}, {"n": "Агра", "lon": 78.0, "lat": 27.18, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "IN"}, {"n": "Дели", "lon": 77.2, "lat": 28.6, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 45, "nat": "IN"}, {"n": "Сиань", "lon": 108.9, "lat": 34.3, "r": "C", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 40, "nat": "CN"}, {"n": "Тимбукту", "lon": -3.0, "lat": 16.77, "r": "A", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 25, "nat": "AR"}, {"n": "Гондар", "lon": 37.47, "lat": 12.6, "r": "A", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 22, "nat": "AR"}, {"n": "Мадрас", "lon": 80.28, "lat": 13.08, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 28, "nat": "EN"}, {"n": "Бомбей", "lon": 72.83, "lat": 18.93, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "PT"}, {"n": "Пондишери", "lon": 79.83, "lat": 11.93, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 22, "nat": "FR", "from": [1674, 1], "off": true}, {"n": "Порт-Ройал", "lon": -76.84, "lat": 17.94, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "EN", "from": [1655, 5], "off": true}, {"n": "Монреаль", "lon": -73.55, "lat": 45.5, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 25, "nat": "FR", "from": [1642, 5], "off": true}, {"n": "Виллемстад", "lon": -68.93, "lat": 12.1, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 22, "nat": "NL"}, {"n": "Кайенна", "lon": -52.33, "lat": 4.93, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 15, "nat": "FR", "from": [1643, 1], "off": true}, {"n": "Порт-Луи", "lon": 57.5, "lat": -20.16, "r": "A", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 18, "nat": "FR", "from": [1721, 1], "off": true}, {"n": "Новоархангельск", "lon": -135.33, "lat": 57.05, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 15, "nat": "RU", "from": [1799, 1], "off": true}, {"n": "Форт Росс", "lon": -123.25, "lat": 38.51, "r": "Z", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 12, "nat": "RU", "from": [1812, 1], "off": true}, {"n": "Мельбурн", "lon": 144.96, "lat": -37.81, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 20, "nat": "EN", "from": [1835, 1], "off": true}, {"n": "Аделаида", "lon": 138.6, "lat": -34.93, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 18, "nat": "EN", "from": [1836, 1], "off": true}, {"n": "Окленд", "lon": 174.76, "lat": -36.85, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 18, "nat": "EN", "from": [1840, 1], "off": true}, {"n": "Сайгон", "lon": 106.7, "lat": 10.78, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR", "from": [1859, 1], "off": true}, {"n": "Дурбан", "lon": 31.03, "lat": -29.86, "r": "A", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 20, "nat": "EN", "from": [1824, 1], "off": true}, {"n": "Лагос", "lon": 3.39, "lat": 6.45, "r": "A", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 20, "nat": "EN", "from": [1861, 1], "off": true}, {"n": "Рангун", "lon": 96.16, "lat": 16.8, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 22, "nat": "SEA", "from": [1755, 1], "off": true}, {"n": "Бангкок", "lon": 100.5, "lat": 13.75, "r": "I", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "SEA", "from": [1782, 1], "off": true}, {"n": "Эдинбург", "lon": -3.18, "lat": 55.98, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "EN"}, {"n": "Дублин", "lon": -6.26, "lat": 53.35, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 30, "nat": "EN"}, {"n": "Ла-Рошель", "lon": -1.15, "lat": 46.16, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": false, "w0": 25, "nat": "FR"}, {"n": "Париж", "lon": 2.35, "lat": 48.86, "r": "E", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 70, "nat": "FR"}, {"n": "Аламут", "lon": 50.58, "lat": 36.44, "r": "W", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 20, "nat": "AS"}, {"n": "Масиаф", "lon": 36.34, "lat": 35.07, "r": "W", "p": [], "c": [[5, 0.8], [6, 0.8], [7, 0.8]], "ice": [], "inland": true, "w0": 20, "nat": "AS"}];
const SEA=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].inland),SEAN=SEA.filter(i=>!PORTS[i].pirate);
const LAND=[[[-9, 37], [-9, 43], [-2, 43.5], [-1.5, 46], [-4.5, 48.3], [2, 51], [5, 53.5], [8.5, 54], [8.5, 57], [10.5, 57.7], [11, 56], [12.5, 55.5], [14, 54.2], [20, 54.5], [21, 57], [24, 57.5], [24, 59.4], [23, 60], [21.5, 61], [21.5, 63.5], [25, 65.5], [25.5, 66.5], [28, 69], [30, 70], [33, 69.5], [41, 67.5], [44, 66], [44, 68.5], [54, 68.5], [60, 69.5], [68, 69], [70, 73], [80, 73], [87, 75], [100, 77], [113, 74], [130, 71.5], [150, 71], [170, 70], [180, 68.5], [180, 65], [172, 61], [163, 59.5], [160, 54], [156.5, 51], [156, 57], [150, 59.5], [142, 59], [137, 54], [141, 52], [140, 48], [135, 43], [130, 42.5], [129.5, 40], [127.5, 39.5], [129, 35.2], [126.5, 34.5], [126, 37.5], [125, 39.5], [121.5, 39], [122, 40.7], [118, 39], [119, 37.3], [122.5, 37], [120, 35.5], [121.9, 31.5], [122, 29.5], [120.5, 26], [117, 23.3], [113, 22], [110, 21], [108, 21.5], [106.5, 20.5], [109, 15], [109, 11.5], [105, 8.6], [103, 10.5], [100.5, 13], [99.2, 10], [100.4, 6.5], [103.5, 1.4], [101, 2.5], [98.5, 8], [98.5, 16], [97, 16.5], [94.5, 16], [94, 19], [92, 22], [90, 21.8], [87, 21.2], [86.5, 20], [80.2, 15.8], [80, 13], [79.8, 10], [77.5, 8.1], [76, 10.5], [73.5, 16], [72.8, 19], [72.5, 21.5], [70, 21], [68.5, 23.5], [66.5, 25.3], [62, 25.2], [57, 25.8], [56.5, 27], [52, 28], [50, 30], [48, 30], [50, 26.5], [51.5, 24.5], [54, 24], [56, 26], [56.5, 24.5], [59.8, 22.5], [58.5, 20.5], [55, 17], [52, 16], [45, 12.7], [43.3, 12.7], [42.8, 15], [39, 21.5], [37, 25.5], [35, 28], [34.8, 29.5], [34.3, 31.2], [35, 33], [36, 36], [32, 36.2], [27.5, 36.8], [26.5, 39.5], [26.2, 40.2], [29, 41], [31, 41.2], [36, 41.7], [41.5, 41.5], [41.7, 43], [37.5, 45], [33, 46], [30.7, 46.4], [29.7, 45.3], [28.6, 44], [28, 42], [26.5, 41], [24, 40.8], [23, 40], [24, 38], [22.5, 36.5], [21.5, 37], [19.5, 40], [19.5, 42], [15.5, 44], [13.7, 45.5], [12.3, 45.3], [12.5, 44], [16, 41.9], [18.5, 40.2], [16.5, 38.5], [15.7, 38], [15.7, 40], [12.5, 41.7], [10.5, 43], [8.8, 44.4], [6, 43], [3.2, 43.3], [3, 42], [0.5, 40.5], [-0.5, 38.5], [-2, 36.8], [-5.3, 36], [-6.3, 36.8]], [[5, 58], [5, 62], [14, 68], [20, 70], [28, 71], [31, 70], [30, 67], [25, 65.5], [22, 64], [17, 61], [19, 59.5], [16, 56.5], [12.5, 56], [11, 59], [8, 58]], [[-5.9, 35.8], [-9.8, 31], [-9.8, 29], [-13, 27.5], [-17, 21], [-16.5, 16], [-17.5, 14.7], [-15, 11], [-13, 8.5], [-7.5, 4.4], [-4, 5.2], [1, 5.8], [4.5, 6.3], [8.5, 4.5], [9.5, 3.5], [9.5, 0], [12, -5], [13.5, -12], [11.8, -17], [14.5, -22.5], [15.2, -27], [18, -32.5], [18.5, -34.3], [20, -34.8], [25.5, -34], [32.5, -28.5], [35.5, -24], [35.5, -20], [40.5, -15], [40.5, -10.5], [39.2, -5], [41.5, -1.7], [44, 1.5], [48, 5], [51.2, 11.8], [48, 11.2], [43.2, 11.7], [43.3, 12.7], [41, 16], [38.5, 18.2], [37.2, 21], [35.5, 24.3], [34, 27], [32.6, 29.9], [34.3, 31.2], [32, 31.1], [29.9, 31.2], [25, 31.7], [20, 32.2], [20, 30.5], [15, 32], [11.5, 33], [10.2, 34.3], [11, 37.2], [9.8, 37.3], [3, 36.8], [-2, 35.2]], [[-5, 50], [1.5, 51], [1.7, 52.8], [0, 53.5], [-2, 56], [-2, 57.6], [-3.5, 58.6], [-5, 58.5], [-6, 56.5], [-4.5, 55], [-3, 54.8], [-3, 53.3], [-4.8, 52.5], [-5.2, 51.7], [-3, 51.3]], [[-10, 52], [-6, 52], [-6, 54.5], [-8, 55.2], [-10, 54]], [[130.9, 34], [135, 34.5], [137, 34.6], [140, 35], [141, 38], [142, 40], [141, 41.3], [139.8, 39.8], [137, 37], [135.5, 35.7], [132, 35.5]], [[140, 41.5], [141.5, 42.5], [145.5, 43.3], [143, 44.5], [141.5, 45.4], [140, 43]], [[130, 33.5], [131.8, 33.5], [131.5, 31.4], [130.2, 31.2], [129.8, 32.7]], [[51.5, 71.5], [57, 70.7], [58, 75.5], [68, 77], [60, 76.2], [55, 74]], [[95.3, 5.5], [98.5, 4], [104, -1], [106, -5.8], [104, -5.8], [100, -1.5], [96, 3]], [[105.2, -6.5], [108, -6.5], [114.5, -7.8], [114.4, -8.6], [106, -7.4]], [[109, 1.5], [111, 1.8], [115, 5], [119, 5.2], [117, 1], [116.5, -3], [114.5, -4], [111.5, -3], [109, -1]], [[120.5, 18.5], [122.3, 18.3], [122, 14], [124, 13], [121, 13.5], [120, 15]], [[44, -25], [47, -25], [50, -15.5], [49.5, -12], [47, -15], [44, -20]], [[79.8, 9.8], [81.8, 7.5], [81.2, 6], [80, 6], [79.8, 8]], [[120.2, 23], [121.5, 25.2], [121.9, 24.5], [120.9, 22]], [[142, 46], [143.5, 49], [143, 54], [142, 53], [142, 49]], [[12.5, 38], [15.6, 38.2], [15.1, 36.7]], [[8.2, 41], [9.7, 41], [9.6, 39], [8.5, 39]], [[8.6, 42.9], [9.5, 42.8], [9.4, 41.4]], [[23.6, 35.3], [26.3, 35.2], [26, 35], [23.7, 35.1]], [[32.3, 35], [34.6, 35.6], [33, 34.6]], [[108.7, 19.2], [111, 19.9], [110.5, 18.3], [109, 18.3]], [[119.5, -5.5], [120.5, 1], [125, 1.5], [121, -1], [122.5, -5]], [[131, -1], [141, -2.5], [150, -10], [142, -9], [135, -4]], [[115, -34], [114, -22], [122, -17], [130, -12], [136, -12], [142, -11], [146, -19], [153, -27], [151, -34], [145, -38], [138, -35], [131, -31.5], [124, -33.5], [118, -35]], [[-19, 63.5], [-14, 64.2], [-14, 65.8], [-18, 66.4], [-20, 65.5]], [[127.9, -3.5], [128.4, -3.5], [128.4, -3.9], [127.9, -3.9]], [[128, -3.0], [130.5, -3.0], [130, -3.5], [128.4, -3.4]], [[119, -5.5], [120, -5.5], [120, -3.5], [119, -3.5]], [[-168, 65.5], [-165, 68.5], [-156, 71.3], [-141, 69.7], [-128, 70.2], [-115, 68.5], [-100, 68], [-95, 71.5], [-88, 68.5], [-82, 69.7], [-80, 64], [-77, 62.5], [-70, 61.5], [-64, 60], [-61.5, 56.5], [-57, 53.5], [-56, 51.5], [-60, 50.2], [-66, 50.2], [-64, 48.7], [-65, 47.5], [-61, 45.7], [-66, 44.5], [-70, 43.5], [-70.5, 41.8], [-74, 40.5], [-75.8, 38.8], [-76, 37], [-75.5, 35.3], [-78, 33.8], [-80.8, 32], [-81.4, 30.4], [-80, 27], [-80.3, 25.2], [-81.2, 25.2], [-82.8, 27.8], [-84, 29.9], [-86, 30.3], [-89.5, 30.2], [-89.5, 29], [-92, 29.5], [-94.5, 29.6], [-97.2, 27.8], [-97.6, 25.5], [-97.8, 22], [-97.2, 20], [-96.1, 19], [-94.5, 18.2], [-92, 18.6], [-90.5, 19.9], [-90.3, 21], [-87, 21.5], [-87.5, 18.5], [-88.2, 15.8], [-84, 15.8], [-83.2, 14.5], [-83.7, 11], [-82.5, 9.5], [-79.5, 9.5], [-77.4, 8.7], [-75.5, 10.7], [-71.5, 11.8], [-71.5, 10.5], [-69, 12], [-64, 10.7], [-61, 10.5], [-60.5, 8.5], [-57, 6], [-54, 5.7], [-51.5, 4.5], [-50, 1.5], [-50, 0], [-47, -0.8], [-44, -2.5], [-41, -2.8], [-38.5, -3.7], [-35.2, -5.5], [-34.8, -8], [-35.5, -9.8], [-37.5, -12.2], [-38.8, -13], [-39, -16], [-39.6, -18], [-40, -20.5], [-41.8, -22.5], [-44, -23], [-46.5, -24], [-48.5, -26], [-48.7, -28.5], [-50, -31], [-52, -33], [-54, -34.8], [-56.5, -34.9], [-58.3, -34.1], [-57.2, -36.3], [-57.5, -38], [-62.2, -39], [-62.3, -40.7], [-65, -41], [-64.3, -42.7], [-65.6, -44.5], [-67.5, -46.3], [-66, -48], [-68.5, -50.2], [-69, -52.2], [-68.3, -53.5], [-66, -54.8], [-68.5, -55.2], [-72, -54.2], [-74, -52], [-75.3, -48], [-74, -44.5], [-73.7, -42], [-73.5, -38], [-72.3, -35], [-71.5, -32], [-71.4, -29.5], [-70.3, -26], [-70.2, -23], [-70.3, -19], [-71.5, -17.5], [-75.5, -15.3], [-76.3, -13.5], [-77.1, -12], [-79, -8.5], [-81.2, -6], [-81, -4.5], [-80, -2.8], [-80.8, -1], [-80, 1], [-78.8, 1.8], [-77.8, 3.5], [-77.2, 6], [-77.9, 7.2], [-80.4, 7.3], [-79.5, 8.9], [-80.4, 8.1], [-81.7, 8.2], [-83.2, 8.5], [-85.7, 10], [-86.8, 12], [-88.5, 13.2], [-91, 13.9], [-92.2, 14.5], [-94, 16], [-96.5, 15.7], [-99, 16.7], [-101.5, 17.8], [-105, 19.5], [-105.6, 22], [-106.5, 23.5], [-108, 25.3], [-110.5, 27.6], [-112.8, 30], [-114.8, 31.8], [-114.5, 30.5], [-112.9, 28.8], [-111, 26], [-110, 23.2], [-109.5, 23], [-111.5, 24.7], [-113, 26.8], [-114.8, 28], [-115.5, 29.8], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.5, 37.5], [-124, 40.3], [-124.4, 43], [-124, 46.2], [-124.7, 48.4], [-123, 49], [-127, 50.7], [-130, 54], [-132, 56.5], [-136.5, 58.3], [-140, 59.8], [-146, 60.8], [-150, 59.5], [-152, 57.5], [-156, 56.2], [-162, 55], [-164.8, 54.5], [-160, 58.5], [-162, 60], [-165.5, 62], [-164, 64.5]], [[-84.9, 21.9], [-82, 23.1], [-80, 23], [-77.5, 21.3], [-74.2, 20.2], [-75, 19.9], [-77.7, 19.9], [-80, 21.5], [-83.5, 22.2]], [[-74.4, 18.4], [-72.5, 19.9], [-70, 19.7], [-68.4, 18.6], [-70.5, 18.2], [-72.5, 18.1]], [[-78.3, 18.4], [-76.3, 18.2], [-76.8, 17.8], [-78, 18]], [[-67.2, 18.5], [-65.7, 18.4], [-65.8, 18], [-67.2, 18]], [[-59.3, 47.6], [-52.7, 46.7], [-52.7, 47.5], [-55.5, 51.4], [-56.8, 51.6], [-58.5, 49.5]], [[-59.8, 13.4], [-59.3, 13.4], [-59.3, 12.9], [-59.8, 12.9]], [[-52, 60], [-43, 59.8], [-40, 65], [-22, 70], [-20, 76], [-24, 80], [-45, 80], [-57, 75], [-68, 76], [-55, 68], [-50, 64]], [[-125, 71], [-60, 71.6], [-62, 80], [-125, 80]], [[-171, 66], [-168, 66.2], [-166, 80], [-171, 80]]], WATER=[[[47, 45], [50, 46.5], [53, 45], [53, 41], [54, 38], [51, 36.8], [49, 38.5], [49, 41], [47.5, 43]], [[33.5, 66.5], [36, 64.5], [40, 64.1], [41.8, 64.6], [44, 66], [41, 67.5], [35, 67]]], LINES=[[[[25, 40], [27.5, 40.3], [29, 41], [30.5, 41.8]], 10], [[[32.5, 29.6], [32.3, 31.4]], 8], [[[-8, 36.1], [-5.5, 36], [-3.5, 36]], 13], [[[9, 58.3], [11.3, 56.8], [12.7, 55.7], [13.5, 54.8]], 8], [[[22, 59.7], [29, 59.9], [30.2, 59.9]], 8], [[[56, 27.5], [56.3, 26]], 9], [[[42.5, 14], [43.5, 12.5], [45, 12]], 10], [[[97, 5.8], [100, 3], [103.8, 1.2]], 8]];
const SHIPDB={"EN": [{"n": "Пинас", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 60, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f4efe0", "hull": "#6b4a2a", "hull2": "#3a2410", "flag": "#d22", "mark": "#d22"}}, {"n": "Барк", "look": 1, "tier": 1, "cap": 60, "hull": 100, "speed": 75, "guns": 7, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f4efe0", "hull": "#6b4a2a", "hull2": "#3a2410", "flag": "#d22", "mark": "#d22"}}, {"n": "Ост-индиец", "look": 2, "tier": 2, "cap": 132, "hull": 160, "speed": 70, "guns": 12, "crew": 20, "price": 8050, "river": false, "col": {"sail": "#f4efe0", "hull": "#6b4a2a", "hull2": "#3a2410", "flag": "#d22", "mark": "#d22"}}, {"n": "Королевский галеон", "look": 3, "tier": 3, "cap": 180, "hull": 286, "speed": 85, "guns": 22, "crew": 35, "price": 21600, "river": false, "col": {"sail": "#f4efe0", "hull": "#6b4a2a", "hull2": "#3a2410", "flag": "#d22", "mark": "#d22"}}], "NL": [{"n": "Йол", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 63, "guns": 2, "crew": 6, "price": 540, "river": true, "col": {"sail": "#f1ead2", "hull": "#8a5a2b", "hull2": "#4a2c12", "flag": "#e87a1c", "mark": "#e87a1c"}}, {"n": "Флейт", "look": 1, "tier": 1, "cap": 84, "hull": 100, "speed": 75, "guns": 4, "crew": 8, "price": 2250, "river": true, "col": {"sail": "#f1ead2", "hull": "#8a5a2b", "hull2": "#4a2c12", "flag": "#e87a1c", "mark": "#e87a1c"}}, {"n": "Пинас ВОК", "look": 2, "tier": 2, "cap": 132, "hull": 160, "speed": 70, "guns": 8, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f1ead2", "hull": "#8a5a2b", "hull2": "#4a2c12", "flag": "#e87a1c", "mark": "#e87a1c"}}, {"n": "Ретурншип", "look": 3, "tier": 3, "cap": 234, "hull": 260, "speed": 85, "guns": 18, "crew": 35, "price": 21600, "river": false, "col": {"sail": "#f1ead2", "hull": "#8a5a2b", "hull2": "#4a2c12", "flag": "#e87a1c", "mark": "#e87a1c"}}], "ES": [{"n": "Патаче", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 60, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f6efd8", "hull": "#7a4a22", "hull2": "#3e2410", "flag": "#c8a020", "mark": "#c8a020"}}, {"n": "Каравелла", "look": 1, "tier": 1, "cap": 60, "hull": 100, "speed": 75, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f6efd8", "hull": "#7a4a22", "hull2": "#3e2410", "flag": "#c8a020", "mark": "#c8a020"}}, {"n": "Нао", "look": 2, "tier": 2, "cap": 121, "hull": 160, "speed": 70, "guns": 10, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f6efd8", "hull": "#7a4a22", "hull2": "#3e2410", "flag": "#c8a020", "mark": "#c8a020"}}, {"n": "Манильский галеон", "look": 3, "tier": 3, "cap": 198, "hull": 260, "speed": 81, "guns": 20, "crew": 35, "price": 21600, "river": false, "col": {"sail": "#f6efd8", "hull": "#7a4a22", "hull2": "#3e2410", "flag": "#c8a020", "mark": "#c8a020"}}], "PT": [{"n": "Каравела-латина", "look": 1, "tier": 0, "cap": 30, "hull": 60, "speed": 66, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f8f3e2", "hull": "#7d4d27", "hull2": "#40240f", "flag": "#c33", "mark": "#c33"}}, {"n": "Каравелла", "look": 1, "tier": 1, "cap": 60, "hull": 100, "speed": 79, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f8f3e2", "hull": "#7d4d27", "hull2": "#40240f", "flag": "#c33", "mark": "#c33"}}, {"n": "Каррака", "look": 2, "tier": 2, "cap": 138, "hull": 160, "speed": 66, "guns": 9, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f8f3e2", "hull": "#7d4d27", "hull2": "#40240f", "flag": "#c33", "mark": "#c33"}}, {"n": "Нау да Индия", "look": 3, "tier": 3, "cap": 234, "hull": 260, "speed": 81, "guns": 18, "crew": 35, "price": 21600, "river": false, "col": {"sail": "#f8f3e2", "hull": "#7d4d27", "hull2": "#40240f", "flag": "#c33", "mark": "#c33"}}], "FR": [{"n": "Бригантина", "look": 0, "tier": 0, "cap": 27, "hull": 60, "speed": 66, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f7f4ea", "hull": "#6e4a2e", "hull2": "#38220f", "flag": "#3a5fc8", "mark": "#3a5fc8"}}, {"n": "Барк", "look": 1, "tier": 1, "cap": 60, "hull": 100, "speed": 75, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f7f4ea", "hull": "#6e4a2e", "hull2": "#38220f", "flag": "#3a5fc8", "mark": "#3a5fc8"}}, {"n": "Фрегат", "look": 2, "tier": 2, "cap": 94, "hull": 160, "speed": 77, "guns": 13, "crew": 20, "price": 7700, "river": false, "col": {"sail": "#f7f4ea", "hull": "#6e4a2e", "hull2": "#38220f", "flag": "#3a5fc8", "mark": "#3a5fc8"}}, {"n": "Линейный корабль", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 85, "guns": 23, "crew": 35, "price": 23400, "river": false, "col": {"sail": "#f7f4ea", "hull": "#6e4a2e", "hull2": "#38220f", "flag": "#3a5fc8", "mark": "#3a5fc8"}}], "RU": [{"n": "Струг", "look": 7, "tier": 0, "cap": 33, "hull": 60, "speed": 54, "guns": 2, "crew": 6, "price": 420, "river": true, "col": {"sail": "#efe0b8", "hull": "#8a6a3a", "hull2": "#4a3418", "flag": "#d33", "mark": "#d33"}}, {"n": "Лодья", "look": 7, "tier": 1, "cap": 72, "hull": 100, "speed": 68, "guns": 6, "crew": 12, "price": 2000, "river": true, "col": {"sail": "#efe0b8", "hull": "#8a6a3a", "hull2": "#4a3418", "flag": "#d33", "mark": "#d33"}}, {"n": "Кочь", "look": 7, "tier": 2, "cap": 110, "hull": 192, "speed": 60, "guns": 7, "crew": 20, "price": 6300, "river": true, "col": {"sail": "#efe0b8", "hull": "#8a6a3a", "hull2": "#4a3418", "flag": "#d33", "mark": "#d33"}}, {"n": "Корабль «Фредерик»", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 76, "guns": 18, "crew": 35, "price": 19800, "river": false, "col": {"sail": "#efe0b8", "hull": "#8a6a3a", "hull2": "#4a3418", "flag": "#d33", "mark": "#d33"}}], "SE": [{"n": "Йола", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 60, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#eee6cc", "hull": "#4f4a3a", "hull2": "#26220f", "flag": "#2a6fd0", "mark": "#2a6fd0"}}, {"n": "Флейт", "look": 1, "tier": 1, "cap": 72, "hull": 100, "speed": 75, "guns": 5, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#eee6cc", "hull": "#4f4a3a", "hull2": "#26220f", "flag": "#2a6fd0", "mark": "#2a6fd0"}}, {"n": "Галеон", "look": 2, "tier": 2, "cap": 110, "hull": 160, "speed": 70, "guns": 11, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#eee6cc", "hull": "#4f4a3a", "hull2": "#26220f", "flag": "#2a6fd0", "mark": "#2a6fd0"}}, {"n": "Васа", "look": 3, "tier": 3, "cap": 180, "hull": 286, "speed": 72, "guns": 25, "crew": 35, "price": 23400, "river": false, "col": {"sail": "#eee6cc", "hull": "#4f4a3a", "hull2": "#26220f", "flag": "#2a6fd0", "mark": "#2a6fd0"}}], "DK": [{"n": "Йол", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 60, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f2e8d0", "hull": "#6a3b2a", "hull2": "#341a10", "flag": "#d22", "mark": "#d22"}}, {"n": "Хольк", "look": 1, "tier": 1, "cap": 72, "hull": 100, "speed": 75, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f2e8d0", "hull": "#6a3b2a", "hull2": "#341a10", "flag": "#d22", "mark": "#d22"}}, {"n": "Галеон", "look": 2, "tier": 2, "cap": 110, "hull": 160, "speed": 70, "guns": 10, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f2e8d0", "hull": "#6a3b2a", "hull2": "#341a10", "flag": "#d22", "mark": "#d22"}}, {"n": "Линейный корабль", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 85, "guns": 22, "crew": 35, "price": 21600, "river": false, "col": {"sail": "#f2e8d0", "hull": "#6a3b2a", "hull2": "#341a10", "flag": "#d22", "mark": "#d22"}}], "HA": [{"n": "Когг", "look": 0, "tier": 0, "cap": 34, "hull": 60, "speed": 54, "guns": 2, "crew": 6, "price": 480, "river": true, "col": {"sail": "#ece2c4", "hull": "#5d4a35", "hull2": "#2c2012", "flag": "#c9c9c9", "mark": "#c9c9c9"}}, {"n": "Хольк", "look": 1, "tier": 1, "cap": 78, "hull": 100, "speed": 68, "guns": 4, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#ece2c4", "hull": "#5d4a35", "hull2": "#2c2012", "flag": "#c9c9c9", "mark": "#c9c9c9"}}, {"n": "Флейт", "look": 2, "tier": 2, "cap": 143, "hull": 160, "speed": 70, "guns": 7, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#ece2c4", "hull": "#5d4a35", "hull2": "#2c2012", "flag": "#c9c9c9", "mark": "#c9c9c9"}}, {"n": "Большой флейт", "look": 3, "tier": 3, "cap": 243, "hull": 260, "speed": 85, "guns": 16, "crew": 35, "price": 18000, "river": false, "col": {"sail": "#ece2c4", "hull": "#5d4a35", "hull2": "#2c2012", "flag": "#c9c9c9", "mark": "#c9c9c9"}}], "IT": [{"n": "Бригантина", "look": 0, "tier": 0, "cap": 30, "hull": 60, "speed": 66, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f5eddc", "hull": "#7b5230", "hull2": "#3f2812", "flag": "#2fa05a", "mark": "#2fa05a"}}, {"n": "Галера", "look": 6, "tier": 1, "cap": 48, "hull": 100, "speed": 90, "guns": 7, "crew": 17, "price": 2500, "river": true, "col": {"sail": "#f5eddc", "hull": "#7b5230", "hull2": "#3f2812", "flag": "#2fa05a", "mark": "#2fa05a"}}, {"n": "Нао", "look": 2, "tier": 2, "cap": 110, "hull": 160, "speed": 70, "guns": 10, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f5eddc", "hull": "#7b5230", "hull2": "#3f2812", "flag": "#2fa05a", "mark": "#2fa05a"}}, {"n": "Галеас", "look": 3, "tier": 3, "cap": 162, "hull": 260, "speed": 76, "guns": 25, "crew": 46, "price": 19800, "river": false, "col": {"sail": "#f5eddc", "hull": "#7b5230", "hull2": "#3f2812", "flag": "#2fa05a", "mark": "#2fa05a"}}], "OT": [{"n": "Кайык", "look": 6, "tier": 0, "cap": 27, "hull": 60, "speed": 66, "guns": 2, "crew": 6, "price": 480, "river": true, "col": {"sail": "#f3e7c4", "hull": "#6b3a22", "hull2": "#341a0c", "flag": "#e03030", "mark": "#e03030"}}, {"n": "Кадырга", "look": 6, "tier": 1, "cap": 54, "hull": 100, "speed": 86, "guns": 5, "crew": 17, "price": 2500, "river": true, "col": {"sail": "#f3e7c4", "hull": "#6b3a22", "hull2": "#341a0c", "flag": "#e03030", "mark": "#e03030"}}, {"n": "Барса", "look": 2, "tier": 2, "cap": 110, "hull": 160, "speed": 70, "guns": 10, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f3e7c4", "hull": "#6b3a22", "hull2": "#341a0c", "flag": "#e03030", "mark": "#e03030"}}, {"n": "Султанский галеон", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 85, "guns": 22, "crew": 35, "price": 19800, "river": false, "col": {"sail": "#f3e7c4", "hull": "#6b3a22", "hull2": "#341a0c", "flag": "#e03030", "mark": "#e03030"}}], "AR": [{"n": "Самбук", "look": 5, "tier": 0, "cap": 30, "hull": 60, "speed": 66, "guns": 2, "crew": 6, "price": 480, "river": true, "col": {"sail": "#f0e2b8", "hull": "#8b6a3a", "hull2": "#47301a", "flag": "#2a9a5a", "mark": "#2a9a5a"}}, {"n": "Бум", "look": 5, "tier": 1, "cap": 66, "hull": 100, "speed": 75, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f0e2b8", "hull": "#8b6a3a", "hull2": "#47301a", "flag": "#2a9a5a", "mark": "#2a9a5a"}}, {"n": "Баггала", "look": 2, "tier": 2, "cap": 132, "hull": 160, "speed": 66, "guns": 6, "crew": 20, "price": 6300, "river": false, "col": {"sail": "#f0e2b8", "hull": "#8b6a3a", "hull2": "#47301a", "flag": "#2a9a5a", "mark": "#2a9a5a"}}, {"n": "Гхураб", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 85, "guns": 16, "crew": 35, "price": 18000, "river": false, "col": {"sail": "#f0e2b8", "hull": "#8b6a3a", "hull2": "#47301a", "flag": "#2a9a5a", "mark": "#2a9a5a"}}], "IN": [{"n": "Мачуа", "look": 5, "tier": 0, "cap": 33, "hull": 60, "speed": 60, "guns": 2, "crew": 6, "price": 480, "river": true, "col": {"sail": "#e8c98a", "hull": "#7a4a28", "hull2": "#3c2210", "flag": "#e8a020", "mark": "#e8a020"}}, {"n": "Патамар", "look": 5, "tier": 1, "cap": 72, "hull": 100, "speed": 71, "guns": 6, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#e8c98a", "hull": "#7a4a28", "hull2": "#3c2210", "flag": "#e8a020", "mark": "#e8a020"}}, {"n": "Ганджа", "look": 2, "tier": 2, "cap": 132, "hull": 160, "speed": 70, "guns": 8, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#e8c98a", "hull": "#7a4a28", "hull2": "#3c2210", "flag": "#e8a020", "mark": "#e8a020"}}, {"n": "Багла", "look": 3, "tier": 3, "cap": 216, "hull": 260, "speed": 85, "guns": 16, "crew": 35, "price": 18000, "river": false, "col": {"sail": "#e8c98a", "hull": "#7a4a28", "hull2": "#3c2210", "flag": "#e8a020", "mark": "#e8a020"}}], "SEA": [{"n": "Прау", "look": 5, "tier": 0, "cap": 30, "hull": 60, "speed": 69, "guns": 2, "crew": 6, "price": 450, "river": true, "col": {"sail": "#d8b070", "hull": "#7a5a30", "hull2": "#3a2a14", "flag": "#d03a3a", "mark": "#d03a3a"}}, {"n": "Кора-кора", "look": 5, "tier": 1, "cap": 60, "hull": 100, "speed": 82, "guns": 5, "crew": 16, "price": 2500, "river": true, "col": {"sail": "#d8b070", "hull": "#7a5a30", "hull2": "#3a2a14", "flag": "#d03a3a", "mark": "#d03a3a"}}, {"n": "Джонка", "look": 4, "tier": 2, "cap": 132, "hull": 160, "speed": 70, "guns": 7, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#d8b070", "hull": "#7a5a30", "hull2": "#3a2a14", "flag": "#d03a3a", "mark": "#d03a3a"}}, {"n": "Большая джонка", "look": 4, "tier": 3, "cap": 216, "hull": 260, "speed": 85, "guns": 14, "crew": 35, "price": 18000, "river": false, "col": {"sail": "#d8b070", "hull": "#7a5a30", "hull2": "#3a2a14", "flag": "#d03a3a", "mark": "#d03a3a"}}], "CN": [{"n": "Сампан", "look": 4, "tier": 0, "cap": 30, "hull": 60, "speed": 57, "guns": 2, "crew": 6, "price": 420, "river": true, "col": {"sail": "#c8553a", "hull": "#6e3a22", "hull2": "#341a0e", "flag": "#f2c230", "mark": "#f2c230"}}, {"n": "Малая джонка", "look": 4, "tier": 1, "cap": 72, "hull": 100, "speed": 75, "guns": 4, "crew": 12, "price": 2250, "river": true, "col": {"sail": "#c8553a", "hull": "#6e3a22", "hull2": "#341a0e", "flag": "#f2c230", "mark": "#f2c230"}}, {"n": "Фучуань", "look": 4, "tier": 2, "cap": 143, "hull": 160, "speed": 63, "guns": 6, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#c8553a", "hull": "#6e3a22", "hull2": "#341a0e", "flag": "#f2c230", "mark": "#f2c230"}}, {"n": "Морская джонка", "look": 4, "tier": 3, "cap": 252, "hull": 260, "speed": 72, "guns": 16, "crew": 35, "price": 19800, "river": false, "col": {"sail": "#c8553a", "hull": "#6e3a22", "hull2": "#341a0e", "flag": "#f2c230", "mark": "#f2c230"}}], "JP": [{"n": "Кобунэ", "look": 5, "tier": 0, "cap": 30, "hull": 60, "speed": 63, "guns": 2, "crew": 6, "price": 600, "river": true, "col": {"sail": "#f2ead6", "hull": "#5a3d28", "hull2": "#2c1c10", "flag": "#d22", "mark": "#d22"}}, {"n": "Сэкибунэ", "look": 4, "tier": 1, "cap": 60, "hull": 100, "speed": 75, "guns": 5, "crew": 12, "price": 2500, "river": true, "col": {"sail": "#f2ead6", "hull": "#5a3d28", "hull2": "#2c1c10", "flag": "#d22", "mark": "#d22"}}, {"n": "Сюинсэн", "look": 2, "tier": 2, "cap": 110, "hull": 160, "speed": 74, "guns": 10, "crew": 20, "price": 7000, "river": false, "col": {"sail": "#f2ead6", "hull": "#5a3d28", "hull2": "#2c1c10", "flag": "#d22", "mark": "#d22"}}, {"n": "Атакэбунэ", "look": 3, "tier": 3, "cap": 180, "hull": 260, "speed": 76, "guns": 23, "crew": 35, "price": 18000, "river": false, "col": {"sail": "#f2ead6", "hull": "#5a3d28", "hull2": "#2c1c10", "flag": "#d22", "mark": "#d22"}}], "PI": [{"n": "Пиратский шлюп", "look": 0, "tier": 0, "cap": 25, "hull": 55, "speed": 68, "guns": 3, "crew": 8, "price": 500, "river": true, "col": {"sail": "#222222", "hull": "#2a2a2a", "hull2": "#0a0a0a", "flag": "#111111", "mark": "#c22"}}, {"n": "Корсарский бриг", "look": 1, "tier": 1, "cap": 45, "hull": 90, "speed": 80, "guns": 8, "crew": 16, "price": 2400, "river": true, "col": {"sail": "#222222", "hull": "#2a2a2a", "hull2": "#0a0a0a", "flag": "#111111", "mark": "#c22"}}, {"n": "Пиратский фрегат", "look": 2, "tier": 2, "cap": 80, "hull": 150, "speed": 76, "guns": 14, "crew": 26, "price": 7000, "river": false, "col": {"sail": "#222222", "hull": "#2a2a2a", "hull2": "#0a0a0a", "flag": "#111111", "mark": "#c22"}}, {"n": "Флагман корсаров", "look": 3, "tier": 3, "cap": 140, "hull": 240, "speed": 82, "guns": 24, "crew": 45, "price": 17000, "river": false, "col": {"sail": "#222222", "hull": "#2a2a2a", "hull2": "#0a0a0a", "flag": "#111111", "mark": "#c22"}}]},NATN={"AS": "Братство Ассасинов","EN": "Англия", "NL": "Голландия", "ES": "Испания", "PT": "Португалия", "FR": "Франция", "RU": "Россия", "SE": "Швеция", "DK": "Дания и Норвегия", "HA": "Ганза и Империя", "IT": "Итальянские республики", "OT": "Османская империя", "AR": "Арабские и персидские порты", "IN": "Индия", "SEA": "Малайский мир", "CN": "Китай", "JP": "Япония", "PI": "Пираты", "US": "США", "BR": "Бразилия", "LA": "Латинская Америка"};
Object.entries(SHIPDB).forEach(([nn,l])=>l.forEach(s=>{s.price=Math.round(s.price*[3.75,4.2,3.3,2.7][s.tier]/10)*10;s.col.nat=nn}));
const EXTRA_C={"Лондон": [[18, 1.15], [19, 1.15], [20, 1.15]], "Амстердам": [[18, 1.15], [19, 0.8], [20, 0.8]], "Лиссабон": [[18, 0.8], [21, 0.8], [22, 0.8], [20, 0.8]], "Бордо": [[18, 0.8], [19, 0.8], [20, 0.8]], "Гамбург": [[18, 0.8], [19, 0.8], [20, 0.8]], "Копенгаген": [[18, 0.8], [19, 0.8], [20, 0.8]], "Стокгольм": [[19, 0.8], [20, 0.8]], "Марсель": [[18, 0.8], [21, 0.8], [22, 0.8]], "Венеция": [[18, 0.8]], "Ревель": [[19, 0.8], [21, 0.8], [22, 0.8], [20, 0.8]], "Рига": [[19, 0.8], [21, 0.8], [22, 0.8], [20, 0.8]], "Москва": [[18, 0.8], [19, 0.8], [20, 0.8]], "Константинополь": [[19, 0.8], [18, 0.8]], "Александрия": [[18, 0.8]], "Севилья": [[18, 0.8], [19, 0.8], [21, 0.8], [22, 0.8]], "Данциг": [[18, 0.8], [21, 0.8], [22, 0.8], [20, 0.8]], "Кёнигсберг": [[19, 0.8]], "Гавана": [[21, 0.8], [22, 0.8]], "Картахена": [[21, 0.8], [22, 0.8]], "Веракрус": [[21, 0.8], [22, 0.8]], "Портобело": [[21, 0.8], [22, 0.8]], "Панама": [[21, 0.8], [22, 0.8]], "Акапулько": [[21, 0.8], [22, 0.8]], "Кальяо": [[21, 0.8], [22, 0.8]], "Баия": [[21, 0.8], [22, 0.8]], "Ресифи": [[21, 0.8], [22, 0.8]], "Буэнос-Айрес": [[21, 0.8], [22, 0.8]], "Батавия": [[21, 0.8], [22, 0.8]], "Бантам": [[21, 0.8], [22, 0.8]], "Малакка": [[21, 0.8], [22, 0.8]], "Гоа": [[21, 0.8], [22, 0.8]], "Кочин": [[21, 0.8], [22, 0.8]], "Каликут": [[21, 0.8], [22, 0.8]], "Коломбо": [[21, 0.8], [22, 0.8]], "Момбаса": [[21, 0.8], [22, 0.8]], "Мозамбик": [[21, 0.8], [22, 0.8]], "Софала": [[21, 0.8], [22, 0.8]], "Луанда": [[21, 0.8], [22, 0.8], [20, 1.15]], "Эльмина": [[21, 0.8], [22, 0.8], [20, 1.15]], "Кейптаун": [[21, 0.8], [22, 0.8], [20, 0.8]], "Манила": [[21, 0.8], [22, 0.8]], "Маскат": [[21, 0.8], [22, 0.8]], "Бендер-Аббас": [[21, 0.8], [22, 0.8]], "Мокка": [[21, 0.8], [22, 0.8]], "Аден": [[21, 0.8], [22, 0.8]], "Алжир": [[21, 0.8], [22, 0.8]], "Тунис": [[21, 0.8], [22, 0.8]], "Бейрут": [[21, 0.8], [22, 0.8]], "Смирна": [[21, 0.8], [22, 0.8]], "Кафа": [[21, 0.8], [22, 0.8]], "Нарва": [[21, 0.8], [22, 0.8], [20, 0.8]], "Архангельск": [[21, 0.8], [22, 0.8], [20, 0.8]], "Берген": [[20, 0.8]], "Сен-Луи": [[20, 0.8]], "Квебек": [[20, 0.8]], "Бостон": [[20, 1.15]], "Новый Амстердам": [[20, 0.8]], "Джеймстаун": [[20, 0.8]]},EXTRA_P={"Лондон": [[21, 1.8]], "Амстердам": [[21, 2.8], [22, 2.8]], "Стокгольм": [[21, 2.8], [22, 1.8]], "Гамбург": [[21, 1.8]], "Константинополь": [[21, 1.8]], "Нагасаки": [[21, 1.8]], "Сурат": [[21, 1.8]], "Генуя": [[21, 1.8]], "Венеция": [[21, 1.8]], "Москва": [[21, 1.8]], "Хугли": [[22, 2.8]], "Патна": [[22, 2.8]], "Гуанчжоу": [[22, 1.8]], "Нинбо": [[22, 1.8]], "Бриджтаун": [[20, 2.8]], "Гавана": [[20, 2.8]], "Санто-Доминго": [[20, 1.8]], "Баия": [[20, 2.8]], "Ресифи": [[20, 1.8]]};PORTS.forEach(p=>{(EXTRA_C[p.n]||[]).forEach(a=>p.c.push(a));(EXTRA_P[p.n]||[]).forEach(a=>p.p.push(a))});
const BORDERS=[[1640, 9999, [[-8.9, 42.1], [-6.8, 41.9], [-6.9, 40], [-7.3, 39], [-7.4, 37.2]]], [1640, 1658, [[-1.8, 43.4], [0.7, 42.8], [2.2, 42.9], [3.0, 42.9]]], [1659, 9999, [[-1.8, 43.4], [0.7, 42.8], [3.1, 42.4]]], [1640, 1678, [[2.6, 51.0], [2.6, 50.4], [3.9, 50.0], [5.2, 49.55], [5.6, 48.8], [5.8, 47.9], [5.9, 46.8], [6.0, 46.25], [5.9, 45.6], [6.8, 44.9], [7.2, 43.8]]], [1679, 1765, [[2.6, 51.0], [3.3, 50.4], [4.1, 50.0], [5.2, 49.5], [5.4, 48.7], [6.5, 48.1], [7.1, 47.9], [7.6, 47.6], [6.1, 46.4], [5.9, 45.6], [6.8, 44.9], [7.2, 43.8]]], [1766, 1859, [[3.1, 51.3], [4.2, 50.1], [6.2, 49.5], [7.7, 48.9], [7.6, 47.6], [6.1, 46.4], [5.9, 45.6], [6.8, 44.9], [7.2, 43.8]]], [1860, 1870, [[3.1, 51.3], [4.2, 50.1], [6.2, 49.5], [7.7, 48.9], [7.6, 47.6], [6.1, 46.4], [7, 45.9], [6.9, 44.2], [7.5, 43.8]]], [1871, 1918, [[3.1, 51.3], [4.2, 50.1], [5.9, 49.5], [6.2, 49.0], [6.8, 48.4], [7.0, 47.5], [6.1, 46.4], [7.0, 45.9], [6.9, 44.2], [7.5, 43.8]]], [1919, 9999, [[3.1, 51.3], [4.2, 50.1], [6.2, 49.5], [7.7, 48.9], [7.6, 47.6], [6.1, 46.4], [7, 45.9], [6.9, 44.2], [7.5, 43.8]]], [1640, 1794, [[3.5, 51.4], [5.1, 51.3], [6, 50.7]]], [1831, 9999, [[3.5, 51.4], [5.1, 51.3], [6, 50.7]]], [1640, 1863, [[9.0, 53.9], [10.3, 53.7], [10.9, 53.9]]], [1864, 1919, [[8.6, 55.5], [9.6, 55.5]]], [1920, 9999, [[8.7, 54.9], [11, 54.1]]], [1640, 1657, [[11.3, 57.9], [12.2, 59.2], [12.7, 61], [14.6, 63.3], [15, 65], [17, 67.5], [19.5, 68.4]]], [1658, 9999, [[12.2, 59.2], [12.7, 61], [12, 63], [13.5, 65], [17, 67.5], [19.5, 68.4]]], [1640, 1794, [[16.0, 53.5], [16.0, 52.3], [16.6, 51.6], [17.3, 51.0], [18.5, 50.4], [19.5, 49.6], [20.8, 49.3], [22.5, 49.0], [24.0, 48.2]]], [1795, 1917, [[21.2, 55.0], [22.8, 54.4], [21.4, 53.6], [20.5, 52.7], [19.4, 52.0], [18.7, 51.2], [19.2, 50.4], [20.2, 50.1]]], [1795, 1917, [[18.9, 50.2], [19.9, 49.9], [21.7, 49.4], [22.5, 49.0], [24.0, 48.2]]], [1795, 1917, [[21.5, 50.5], [23.5, 50.4], [25.5, 50.0], [26.5, 48.3]]], [1918, 1938, [[14.3, 54.0], [15.8, 52.8], [16.6, 51.6], [17.7, 50.4], [18.8, 49.9], [19.9, 49.4], [22.5, 49.0], [24.0, 48.2]]], [1939, 1944, [[23.0, 54.4], [22.7, 52.0], [23.6, 50.8], [24.0, 49.5], [23.0, 48.5]]], [1945, 9999, [[14.2, 53.9], [14.9, 52], [15.3, 50.6], [16.4, 50.1], [17.7, 49.2], [19.9, 49.2], [22.5, 49], [24, 48.2]]], [1640, 1698, [[15.5, 45.2], [16.5, 45.9], [17.5, 46.5], [18.9, 47.4], [20.2, 47.9], [21.3, 48.4], [22.0, 48.0], [22.8, 47.6], [23.5, 47.2]]], [1699, 1717, [[15.8, 45.0], [16.5, 45.25], [18.5, 45.1], [19.7, 45.3], [20.5, 45.7], [22.0, 46.0], [23.5, 46.2]]], [1718, 1738, [[16.2, 45.2], [18.7, 44.9], [20.5, 44.0], [22.0, 44.0], [23.0, 44.5], [24.5, 45.0], [26.0, 45.5], [26.5, 46.0]]], [1739, 1917, [[16.0, 45.2], [18.0, 45.0], [20.4, 44.8], [22.5, 44.7], [24.0, 45.3], [25.5, 45.6]]], [1918, 9999, [[16.9, 48.6], [17.3, 47.5], [16.1, 46.6], [18.3, 45.7], [19.7, 45.1], [21.5, 45.2], [22.7, 44.7], [24.7, 45.7], [25.8, 47.8]]], [1640, 1653, [[31, 69.8], [30.5, 66.5], [30.6, 63.5], [31.0, 61.0], [29.5, 59.9], [28.2, 59.0], [28.2, 57.5], [30.7, 56.5], [33.5, 55.5], [34.3, 53.5], [35.5, 52.0], [36.5, 50.5], [37.5, 49.5]]], [1654, 1720, [[31, 69.8], [30.5, 66.5], [30.6, 63.5], [31.0, 61.0], [29.5, 59.9], [28.2, 59.1], [27.6, 57.5], [28.8, 56.5], [29.5, 55.5], [30.5, 54.5], [31.2, 52.5], [31.0, 51.0], [30.5, 50.4], [31.5, 49.5]]], [1721, 1772, [[31, 69.8], [29.8, 67.0], [29.5, 64.0], [29.0, 62.5], [28.5, 61.0], [27.0, 60.6]]], [1721, 1772, [[27.5, 57.0], [28.5, 56.0], [30.0, 55.0], [31.5, 53.8], [30.8, 51.5], [30.5, 50.2], [31.2, 49.3], [30.0, 47.8]]], [1773, 1795, [[31, 69.8], [29.8, 67.0], [29.5, 64.0], [29.0, 62.5], [28.5, 61.0], [27.0, 60.6]]], [1773, 1795, [[26.5, 56.6], [27.5, 55.8], [28.0, 54.5], [29.5, 53.0], [30.5, 51.5], [30.5, 50.0], [30.0, 47.8]]], [1796, 1814, [[31, 69.8], [29.8, 67.0], [29.5, 64.0], [28.5, 61.0], [27.0, 60.6]]], [1796, 1814, [[21.2, 55.0], [23.5, 53.8], [24.5, 52.0], [27.0, 50.5], [28.0, 49.0], [27.6, 48.0]]], [1815, 1917, [[20.0, 69.0], [24.0, 66.0], [25.5, 65.3]]], [1815, 1917, [[21.2, 55.0], [19.5, 54.4], [21.0, 53.5], [19.0, 52.6], [18.0, 51.5], [18.8, 50.2], [21.0, 50.0], [23.5, 50.4], [26.0, 49.5], [26.6, 48.3], [27.5, 47.0]]], [1918, 1938, [[28.8, 70.0], [30.0, 67.5], [31.5, 65.0], [31.0, 63.0], [30.0, 61.5], [29.0, 60.7], [28.2, 60.3]]], [1918, 1939, [[28.0, 59.5], [27.4, 57.8], [28.0, 56.0], [26.8, 55.2], [27.0, 54.0], [26.8, 52.5], [27.5, 51.2], [26.7, 49.0], [26.5, 48.3], [28.0, 46.5]]], [1940, 1991, [[22.8, 54.4], [23.6, 53.9], [23.6, 52.0], [24.1, 50.5], [23.0, 49.2], [22.2, 48.4], [26.6, 48.3], [28.0, 46.0], [29.6, 45.5]]], [1939, 1944, [[28.8, 70.0], [30.0, 67.5], [31.5, 65.0], [31.0, 63.0], [30.0, 61.5], [29.0, 60.7], [28.2, 60.3]]], [1945, 9999, [[28.2, 59.4], [29, 60.5], [29.8, 62.5], [30, 65], [29.5, 68.5], [31, 69.8]]], [1992, 9999, [[24.3, 57.5], [26, 56], [27.6, 55.2], [28.8, 56.2], [31.2, 55.6], [33, 53], [34.2, 52], [34.2, 50.2], [32.5, 48.5], [30.2, 48], [26.5, 48.3]]], [1640, 1783, [[37.5, 50.2], [39.8, 48.6], [42, 46.5], [44, 45.0], [46.5, 43.8], [47.5, 43.0]]], [1784, 1800, [[34.5, 50.3], [36.8, 47.8], [38.8, 45.5], [40.5, 44.5], [44.5, 43.5], [47.5, 42.5]]], [1801, 1991, [[41.4, 41.5], [43.3, 41.3], [44.6, 39.7], [46.2, 38.9]]], [1992, 9999, [[34.2, 50.2], [37, 48], [39, 47.2], [42, 43], [46, 41.5], [48, 42]]], [1640, 9999, [[44, 41], [44, 38], [45.4, 36.5], [46.2, 34], [47.7, 31.5], [48, 30]]], [1640, 9999, [[54, 38], [61, 36.5], [62, 32], [63, 29.5], [61.5, 25.3]]], [1640, 1946, [[61.0, 36.5], [66, 37.3], [71.5, 37.0], [74.5, 37.0], [76, 35.5], [79, 34.5], [80.2, 30.5], [88.8, 28], [92, 26.8], [92.4, 22]]], [1947, 9999, [[61, 36.5], [66.5, 37.5], [72, 36.8], [76, 35.6], [79.5, 35.5], [80.8, 30.3], [88, 27.5], [92, 28], [92.5, 25], [92.4, 22]]], [1640, 9999, [[97.5, 24], [98.5, 21], [100.2, 20.4], [102, 22.5], [106.5, 22.8], [108, 21.6]]], [1921, 9999, [[98, 38], [104, 41.5], [111, 42], [118, 41.8], [120.5, 40.7], [123, 40.8], [126, 42], [130, 42.5]]], [1640, 1859, [[88.0, 49.0], [98, 50.5], [106, 50.3], [116.5, 50.2], [119.2, 53.3], [126.5, 54.4], [134.5, 55.1]]], [1860, 9999, [[88, 49.5], [98, 50.3], [107, 50.3], [116, 50], [116, 53.4], [121, 53.3], [127.5, 50.3], [131, 48]]], [1640, 9999, [[124.5, 40], [128.2, 41.7]]], [1640, 9999, [[-1.8, 35.1], [-1.7, 32.5], [-3.5, 30.5], [-8.7, 28.7]]], [1640, 9999, [[8.6, 36.9], [8.3, 34.2], [9.5, 30.2]]], [1640, 9999, [[25, 31.7], [25, 22]]], [1640, 1821, [[-50, 0], [-52, -8], [-57.5, -16], [-58, -22], [-55, -26], [-53.5, -30.5], [-53.4, -33.7]]], [1822, 9999, [[-60, 5], [-70, 2], [-73, -4], [-70, -10], [-65, -10], [-58, -16], [-58, -22], [-54, -25], [-53.4, -33.7]]], [1640, 1820, [[-81.5, 30.7], [-83, 30.6]]], [1640, 1782, [[-68.5, 45.3], [-71, 46.5], [-73.5, 45.2]]], [1783, 9999, [[-67.3, 45.2], [-70.8, 45.4], [-71.5, 45], [-74.5, 45]]], [1640, 9999, [[-73.7, 42.2], [-75.5, 41.6]]], [1640, 1802, [[-94.0, 29.7], [-94.0, 33.5]]], [1803, 1835, [[-93.9, 29.7], [-94, 33.5], [-100, 34.5], [-106, 41], [-124, 42]]], [1836, 1847, [[-97.4, 26], [-98.5, 30], [-100, 33], [-103, 37]]], [1848, 9999, [[-97.1, 25.9], [-99.5, 27.5], [-101.4, 29.8], [-104.5, 29.6], [-106.5, 31.8], [-111, 31.3], [-114.8, 32.5]]], [1846, 9999, [[-123.3, 49.0], [-95.2, 49.0]]], [1640, 9999, [[-52, 4.5], [-55.2, 2.3], [-60.5, 5]]], [1640, 9999, [[-72.5, 12], [-72, 7], [-67.5, 6.3], [-64, 6]]], [1640, 9999, [[-69, -22], [-67.5, -27], [-69, -33], [-71.5, -40]]], [1920, 9999, [[36.0, 36.5], [38.0, 36.8], [41, 37.1], [42.3, 37.3]]], [1920, 9999, [[39, 32], [42, 29.2], [46.5, 29.1]]], [1920, 9999, [[38.8, 33.4], [40.7, 34.4], [42.3, 37.3]]], [1949, 1989, [[10.9, 53.95], [10.8, 53.2], [10.5, 52.6], [10.9, 52.0], [10.6, 51.5], [10.1, 50.9], [10.2, 50.4], [11.9, 50.3]]]];
const bordersNow=()=>{const y=(typeof S!=="undefined"&&S)?dateOf(S.day).y:1640;return BORDERS.filter(b=>y>=b[0]&&y<=b[1]).map(b=>b[2])};
const CLBL=[["Россия", 52, 60, 2], ["Швеция", 16.5, 62.5, 2], ["Польша", 20, 52, 2], ["Священная Римская империя", 10, 49.5, 2], ["Франция", 2, 46.5, 2], ["Испания", -4, 40, 2], ["Португалия", -8.2, 39.5, 3], ["Османская империя", 36, 38, 1.6], ["Персия", 54, 32, 1.6], ["Империя Великих Моголов", 76, 25, 1.6], ["Китай", 110, 33, 1.6], ["Сиам", 101, 16, 3], ["Япония", 138, 37, 2], ["Новая Испания", -102, 23, 1.6], ["Новая Франция", -75, 50, 2], ["Новая Англия", -76, 41, 3], ["Бразилия", -52, -10, 1.6], ["Перу", -74, -10, 2], ["Новая Гранада", -73, 5, 2.4], ["Ла-Плата", -63, -33, 2.4]];
const ZONES=[
{n:"Северная Атлантика: зимние штормы",lon:-10,lat:50,rx:12,ry:7,m:[10,11,12,1,2,3],p:.05},
{n:"Бискайский залив",lon:-6,lat:45,rx:5,ry:4,m:[9,10,11,12,1,2,3],p:.04},
{n:"Мыс Бурь (Доброй Надежды)",lon:18,lat:-35,rx:12,ry:5,m:[4,5,6,7,8,9],p:.06},
{n:"Юго-западный муссон",lon:65,lat:13,rx:14,ry:8,m:[6,7,8,9],p:.05},
{n:"Циклоны Бенгальского залива",lon:88,lat:14,rx:8,ry:6,m:[4,5,10,11],p:.05},
{n:"Тайфуны Южно-Китайского моря",lon:118,lat:18,rx:12,ry:8,m:[7,8,9,10],p:.06},
{n:"Осенние шторма Балтики",lon:19,lat:58,rx:7,ry:3.5,m:[9,10,11,12],p:.035},
{n:"Северное море: зимние шторма",lon:3,lat:56,rx:6,ry:4,m:[10,11,12,1,2,3],p:.04},
{n:"Охотское море: осень и зима",lon:150,lat:55,rx:12,ry:6,m:[9,10,11,12,1,2,3,4],p:.05},
{n:"Мистраль",lon:6,lat:42,rx:5,ry:3,m:[11,12,1,2,3],p:.03},
{n:"Баренцево море: зима",lon:45,lat:71,rx:14,ry:4,m:[10,11,12,1,2,3,4],p:.05},
{n:"Циклоны Мозамбикского пролива",lon:42,lat:-18,rx:6,ry:6,m:[1,2,3],p:.05},
{n:"Ураганы Карибского моря",lon:-75,lat:18,rx:14,ry:8,m:[6,7,8,9,10],p:.06},
{n:"Мыс Горн",lon:-68,lat:-56,rx:10,ry:3,m:[1,2,3,4,5,6,7,8,9,10,11,12],p:.08},
{n:"Ньюфаундлендские шторма",lon:-48,lat:46,rx:12,ry:6,m:[10,11,12,1,2,3],p:.04}];
const PZ=[{n:"Берберийские корсары",lon:5,lat:36,rx:9,ry:3,p:.03},{n:"Малаккский пролив",lon:102,lat:3,rx:6,ry:3,p:.035},{n:"Китайские пираты",lon:113,lat:20,rx:9,ry:5,p:.03},{n:"Сомалийские пираты",lon:50,lat:10,rx:8,ry:5,p:.03},{n:"Карибские корсары",lon:-75,lat:18,rx:14,ry:7,p:.03}];
let S,SAIL=null,T=0,HOVER=-1,ECON=[],EV=[],LANDPATH=null,OV=[];const EDGE_DATA=[["Архангельск", "Холмогоры", "river", []], ["Холмогоры", "Великий Устюг", "river", [[43.5, 62.5]]], ["Великий Устюг", "Вологда", "river", [[42.5, 60.2]]], ["Вологда", "Ярославль", "road", []], ["Ярославль", "Москва", "road", [[38.5, 56.5]]], ["Астрахань", "Казань", "river", [[46.5, 50.5], [49.5, 54]]], ["Казань", "Нижний Новгород", "river", [[47, 56.0]]], ["Нижний Новгород", "Ярославль", "river", [[41.5, 57.4]]], ["Амстердам", "Кёльн", "river", [[5.8, 51.9], [6.5, 51.5]]], ["Кёльн", "Франкфурт", "river", [[7.5, 50.5]]], ["Гамбург", "Магдебург", "river", [[10.5, 53.2]]], ["Магдебург", "Прага", "river", [[12.5, 51.5], [14, 50.5]]], ["Данциг", "Торунь", "river", []], ["Торунь", "Варшава", "river", []], ["Варшава", "Краков", "river", [[20.5, 51]]], ["Рига", "Полоцк", "river", [[26, 56.5]]], ["Килия", "Белград", "river", [[26, 44], [22, 44.5]]], ["Белград", "Вена", "river", [[19, 46], [17.5, 47.7]]], ["Александрия", "Каир", "river", []], ["Каир", "Асуан", "river", [[32, 27]]], ["Басра", "Багдад", "river", [[46.5, 31.8]]], ["Багдад", "Алеппо", "road", [[41, 34.5]]], ["Алеппо", "Бейрут", "road", [[36, 35.2]]], ["Хугли", "Патна", "river", [[87.5, 24]]], ["Хугли", "Дакка", "river", [[89, 23]]], ["Нинбо", "Ханчжоу", "river", []], ["Ханчжоу", "Нанкин", "river", [[120, 31]]], ["Нанкин", "Пекин", "road", [[117, 35]]], ["Охотск", "Якутск", "road", [[136, 61]]], ["Веракрус", "Мехико", "road", [[-97.5, 19.1]]], ["Мехико", "Акапулько", "road", [[-100.4, 18.5]]], ["Портобело", "Панама", "road", [[-79.9, 9.3]]], ["Арика", "Потоси", "road", [[-68.5, -19]]], ["Франкфурт", "Нюрнберг", "road", [[9.9, 49.8]]], ["Нюрнберг", "Лейпциг", "road", [[11.6, 50.5]]], ["Магдебург", "Лейпциг", "road", [[12.0, 51.9]]], ["Лейпциг", "Прага", "road", [[13.6, 50.9]]], ["Вена", "Буда", "river", [[18.0, 47.9]]], ["Буда", "Белград", "river", [[19.0, 46.3]]], ["Франкфурт", "Базель", "road", [[8.2, 49.0]]], ["Краков", "Львов", "road", [[22.5, 50.1]]], ["Бейрут", "Дамаск", "road", [[35.9, 33.7]]], ["Дамаск", "Алеппо", "road", [[37.0, 35.0]]], ["Багдад", "Исфахан", "road", [[48.0, 33.8]]], ["Бендер-Аббас", "Исфахан", "road", [[53.0, 29.8]]], ["Исфахан", "Бухара", "road", [[58.0, 36.5]]], ["Астрахань", "Бухара", "road", [[53.5, 43.0], [58.5, 41.5]]], ["Патна", "Агра", "river", [[83.0, 26.0], [80.0, 26.5]]], ["Агра", "Дели", "river", [[78.1, 27.9]]], ["Сурат", "Агра", "road", [[75.0, 23.0]]], ["Нанкин", "Сиань", "road", [[114.5, 33.5]]], ["Пекин", "Сиань", "road", [[111.5, 37.0]]], ["Сен-Луи", "Тимбукту", "road", [[-11.0, 16.2], [-7.5, 16.5]]], ["Массауа", "Гондар", "road", [[38.2, 14.0]]], ["Квебек", "Монреаль", "river", [[-72.2, 46.3]]], ["Париж", "Бордо", "road", [[0.5, 47.0]]], ["Париж", "Марсель", "road", [[3.5, 45.5]]], ["Париж", "Кёльн", "road", [[4.5, 49.8]]], ["Исфахан", "Аламут", "road", [[51.2, 34.6]]], ["Алеппо", "Масиаф", "road", [[36.7, 35.6]]]];
const LON0=-170,LAT1=80,LAT2=-57,MAPW=(180-LON0)*5,MAPH=(LAT1-LAT2)*5;
const X=(lo)=>(lo-LON0)*5, Y=(la)=>(LAT1-la)*5;
const lonOf=x=>x/5+LON0, latOf=y=>LAT1-y/5;
const px=p=>X(p.lon), py=p=>Y(p.lat);
function rnd(a,b){return a+Math.random()*(b-a)}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- КАЛЕНДАРЬ И ПОГОДА ---------- */
const MN=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const MLEN=[31,28,31,30,31,30,31,31,30,31,30,31];
let T0=90;
function dateOf(day){let d=day-1+T0;const y=1640+Math.floor(d/365);d%=365;let m=0;while(d>=MLEN[m]){d-=MLEN[m];m++}return{y,m:m+1,d:d+1}}
const dateStr=day=>{const t=dateOf(day);return `${t.d} ${MN[t.m-1]} ${t.y}`};
const seasonOf=m=>(m==12||m<=2)?0:m<=5?1:m<=8?2:3;
const SEAS=["Зима","Весна","Лето","Осень"],SEASICON=["❄","🌱","☀","🍂"];
const curMonth=()=>dateOf(S.day).m;
const portIced=(i,m)=>PORTS[i].ice.includes(m);
function inZone(z,lon,lat){return((lon-z.lon)/z.rx)**2+((lat-z.lat)/z.ry)**2<1}
function weatherAt(lon,lat,m,dx){let sp=1,storm=.008*[2.2,1,.8,1.5][seasonOf(m)],zone=null,tag="";
 ZONES.forEach(z=>{if(z.m.includes(m)&&inZone(z,lon,lat)){storm+=z.p;zone=z}});
 if(lon>40&&lon<105&&lat>-5&&lat<26){const sw=m>=5&&m<=9,ne=m>=11||m<=3;if(sw||ne){const fav=(dx>0)===sw;sp*=fav?1.3:.7;tag=fav?"попутный муссон":"встречный муссон"}}
 if(lat>60&&seasonOf(m)==0)sp*=.85;
 return{sp,storm,zone,tag}}
function rollWeather(lon,lat,dx){const m=curMonth(),w=weatherAt(lon,lat,m,dx);let sp=w.sp,label=["ясно","облачно","лёгкий бриз"][Math.floor(Math.random()*3)];const r=Math.random();
 if(r<.1){sp*=.35;label="штиль"}else if(r>.9){sp*=1.25;label="свежий ветер"}else if(r>.82&&(lat>45||seasonOf(m)==3)){sp*=.6;label="туман"}
 else if(seasonOf(m)==0&&lat>45&&Math.random()<.4)label="снегопад";else if(seasonOf(m)==3&&Math.random()<.35)label="дождь";
 if(w.tag)label+=", "+w.tag;if(w.zone&&Math.random()<.5)label="штормовое предупреждение";
 return{sp,storm:w.storm,label,zone:w.zone}}

/* ---------- ЭКОНОМИКА ---------- */
const SC=40,S0=100*SC;
const GEO={
fur:{m:["Архангельск","Кола","Пустозёрск","Мангазея","Охотск","Анадырск","Якутск","Великий Устюг","Холмогоры"],s:[]},
fish:{m:["Кола","Архангельск","Берген","Галифакс","Бостон","Квебек"],s:["Копенгаген","Амстердам","Охотск","Кафа","Астрахань","Лиссабон","Владивосток","Ванкувер","Вальпараисо","Кейптаун"]},
grain:{m:["Данциг","Ревель","Рига","Одесса","Севастополь","Кафа","Александрия","Каир","Магдебург","Торунь","Варшава","Хугли","Аютия","Филадельфия","Чарльстон","Вальпараисо","Львов","Буда"],s:["Нарва","Кёнигсберг","Константинополь","Килия","Неаполь","Мехико","Дакка","Патна","Москва","Ярославль","Казань","Вологда","Мазаган","Тунис","Прага","Батавия","Сан-Франциско"]},
salt:{m:["Лиссабон","Рагуза","Краков","Нижний Новгород","Астрахань","Бордо","Марсель","Кафа","Тунис","Монтевидео","Буэнос-Айрес","Мазаган","Львов"],s:["Кола","Килия","Одесса","Севастополь","Тимбукту"]},
wood:{m:["Архангельск","Рига","Нарва","Санкт-Петербург","Ванкувер","Берген","Данциг","Бостон","Джеймстаун","Баия","Рио-де-Жанейро","Аютия","Кочин","Холмогоры","Вологда"],s:["Стокгольм","Ревель","Кёнигсберг","Филадельфия","Чарльстон","Саванна","Галифакс","Квебек","Луанда","Манила","Малакка","Сидней","Полоцк","Торунь","Варшава","Владивосток","Казань"]},
cloth:{m:["Лондон","Амстердам","Генуя","Марсель","Кёльн","Франкфурт","Лейпциг"],s:["Гамбург","Венеция","Бордо","Нюрнберг","Вена","Прага"]},
wine:{m:["Бордо","Лиссабон","Севилья","Марсель","Неаполь","Рагуза","Венеция","Белград","Вена","Кёльн","Франкфурт","Вальпараисо","Бейрут","Буда"],s:["Генуя","Кейптаун","Прага","Нюрнберг","Базель"]},
iron:{m:["Стокгольм","Берген","Лондон","Кёльн","Прага","Краков","Вена","Магдебург","Великий Устюг","Нюрнберг","Филадельфия","Нагасаки","Дамаск"],s:["Данциг","Амстердам","Москва","Ярославль","Франкфурт","Лейпциг","Сидней"]},
amber:{m:["Кёнигсберг","Данциг"],s:["Рига","Копенгаген","Торунь"]},
cotton:{m:["Сурат","Хугли","Дакка","Калькутта","Патна","Каликут","Агра","Дели","Смирна","Саванна","Каир"],s:["Константинополь","Бейрут","Басра","Багдад","Алеппо","Нанкин","Новый Орлеан","Александрия"]},
coffee:{m:["Мокка","Аден","Массауа","Гондар","Батавия","Санто-Доминго","Рио-де-Жанейро","Бриджтаун"],s:["Александрия","Каир","Баия","Кочин","Гавана","Бантам"]},
tea:{m:["Гуанчжоу","Сямэнь","Нинбо","Ханчжоу","Шанхай","Гонконг","Макао"],s:["Калькутта","Нанкин","Сиань","Пекин"]},
spice:{m:["Бантам","Амбон","Батавия","Кочин","Каликут","Коломбо","Малакка","Гоа","Сингапур"],s:["Манила","Аютия","Момбаса"]},
porc:{m:["Гуанчжоу","Сямэнь","Нинбо","Макао","Нанкин","Пекин","Гонконг","Шанхай","Нагасаки"],s:["Ханчжоу","Сиань"]},
silk:{m:["Ханчжоу","Нинбо","Гуанчжоу","Нанкин","Шанхай","Смирна","Бейрут","Алеппо","Бендер-Аббас","Исфахан","Багдад"],s:["Венеция","Генуя","Неаполь","Хугли","Дакка","Калькутта","Бухара","Сиань","Дамаск","Сурат","Макао","Нагасаки","Пекин"]},
ivory:{m:["Сен-Луи","Дакар","Луанда","Момбаса","Мозамбик","Софала","Массауа","Асуан","Анадырск","Эльмина"],s:["Тимбукту","Гондар","Аютия","Коломбо","Охотск","Якутск","Каир","Тортуга","Сале"]},
gold:{m:["Эльмина","Софала","Мозамбик","Сен-Луи","Асуан","Дакар","Тимбукту","Сан-Франциско","Сидней","Картахена","Панама"],s:["Кальяо","Портобело","Тортуга","Сале","Каир","Севилья"]},
silver:{m:["Потоси","Арика","Кальяо","Веракрус","Мехико","Портобело","Панама","Нагасаки","Лейпциг","Прага","Стокгольм"],s:["Севилья","Акапулько","Манила","Гавана","Буэнос-Айрес","Тортуга","Сале","Исфахан"]},
sugar:{m:["Бриджтаун","Баия","Ресифи","Санто-Доминго","Гавана","Новый Орлеан","Рио-де-Жанейро","Батавия"],s:["Мехико","Веракрус","Кальяо","Бантам","Тортуга","Каир","Александрия","Хугли"]},
tobacco:{m:["Джеймстаун","Чарльстон","Гавана","Саванна","Баия","Санто-Доминго"],s:["Новый Амстердам","Филадельфия","Новый Орлеан","Константинополь","Манила","Каликут"]},
rum:{m:["Бриджтаун","Гавана","Санто-Доминго","Ресифи","Баия"],s:["Бостон","Новый Амстердам","Филадельфия","Тортуга","Новый Орлеан","Рио-де-Жанейро"]},
arms:{m:["Лондон","Амстердам","Стокгольм","Кёльн","Москва","Вена","Прага","Венеция","Нюрнберг","Нагасаки","Санкт-Петербург","Генуя","Константинополь","Дамаск","Ярославль"],s:[]},
powder:{m:["Лондон","Амстердам","Стокгольм","Москва","Венеция","Лиссабон","Нюрнберг","Санкт-Петербург","Кёльн","Константинополь","Казань","Архангельск"],s:[]},
cocoa:{m:["Веракрус","Картахена","Баия","Акапулько","Кальяо"],s:["Гавана","Санто-Доминго","Бриджтаун","Ресифи","Рио-де-Жанейро","Панама"]},
potato:{m:["Арика","Потоси","Кальяо","Данциг","Варшава","Магдебург","Торунь","Берген","Филадельфия"],s:["Рига","Прага","Вена","Кёнигсберг","Нарва","Москва","Полоцк","Лейпциг"]},
coal:{m:["Лондон","Кёльн","Магдебург","Прага","Краков","Филадельфия","Сидней","Нагасаки","Севастополь","Одесса","Лейпциг"],s:["Ванкувер","Сан-Франциско","Гамбург","Амстердам","Вена"]},
rubber:{m:["Сингапур","Малакка","Батавия","Бантам","Рио-де-Жанейро","Баия","Луанда"],s:["Ресифи","Аютия","Коломбо","Дакар","Мозамбик","Амбон"]},
steel:{m:["Лондон","Кёльн","Стокгольм","Филадельфия","Нагасаки","Москва","Прага","Вена","Магдебург","Лейпциг","Нюрнберг"],s:["Гамбург","Амстердам","Краков","Шанхай","Сидней"]},
oil:{m:["Астрахань","Басра","Маскат","Бендер-Аббас","Новый Орлеан","Батавия","Багдад","Исфахан"],s:["Филадельфия","Сан-Франциско","Нагасаки"]},
cars:{m:["Филадельфия","Лондон","Кёльн","Нагасаки","Франкфурт","Нюрнберг"],s:["Гамбург","Москва","Шанхай","Сидней","Сан-Франциско"]},
elec:{m:["Нагасаки","Сан-Франциско","Шанхай","Гонконг","Сингапур","Кёльн","Гамбург","Лондон"],s:["Франкфурт","Лейпциг","Нюрнберг","Москва","Филадельфия"]},
rye:{m:["Данциг","Рига","Ревель","Торунь","Варшава","Москва","Ярославль","Полоцк","Магдебург","Нарва","Львов"],s:["Кёнигсберг","Прага","Казань","Вологда","Нижний Новгород","Лейпциг","Стокгольм"]},
wheat:{m:["Одесса","Севастополь","Кафа","Килия","Константинополь","Александрия","Каир","Филадельфия","Чарльстон","Буэнос-Айрес","Вальпараисо","Сан-Франциско","Буда","Белград"],s:["Неаполь","Монтевидео","Сидней","Мазаган","Тунис","Алжир","Багдад"]},
millet:{m:["Астрахань","Нижний Новгород","Казань","Пекин","Нанкин","Ханчжоу","Сиань","Каир","Дели"],s:["Москва","Ярославль","Полоцк","Асуан","Тимбукту","Софала"]},
rice:{m:["Аютия","Дакка","Хугли","Патна","Ханчжоу","Нинбо","Нанкин","Манила","Батавия","Малакка","Каликут","Чарльстон","Багдад","Басра","Бантам"],s:["Сурат","Гоа","Кочин","Коломбо","Шанхай","Гонконг","Сямэнь","Гуанчжоу","Нагасаки","Агра","Сингапур"]},
maize:{m:["Мехико","Веракрус","Филадельфия","Чарльстон","Новый Орлеан","Монтевидео","Буэнос-Айрес","Килия","Белград","Саванна","Потоси"],s:["Вальпараисо","Акапулько","Панама","Лиссабон","Мазаган","Каир","Софала","Мозамбик"]},
wool:{m:["Лондон","Эдинбург","Дублин","Сидней","Аделаида","Мельбурн","Буэнос-Айрес","Монтевидео","Кейптаун","Мазаган","Севилья","Окленд"],s:["Бордо","Амстердам","Гамбург","Дели","Бухара","Исфахан","Дамаск"]},
beer:{m:["Гамбург","Амстердам","Лондон","Прага","Нюрнберг","Лейпциг","Данциг","Кёльн","Копенгаген","Филадельфия","Базель","Дублин"],s:["Стокгольм","Вена","Москва","Рига","Бостон","Сидней","Мельбурн","Эдинбург"]},
vodka:{m:["Москва","Нижний Новгород","Ярославль","Казань","Варшава","Краков","Львов","Санкт-Петербург","Полоцк","Данциг","Архангельск"],s:["Рига","Ревель","Кёнигсберг","Стокгольм","Копенгаген","Нарва","Торунь"]},
whisky:{m:["Эдинбург","Дублин"],s:["Лондон","Бостон","Филадельфия","Галифакс","Сидней","Монреаль"]},
cognac:{m:["Ла-Рошель","Бордо"],s:["Марсель","Лиссабон","Амстердам","Лондон","Квебек","Париж"]},
champ:{m:["Париж"],s:["Бордо","Марсель","Лондон","Амстердам","Вена","Москва","Санкт-Петербург","Венеция"]},
porto:{m:["Лиссабон","Севилья"],s:["Лондон","Бордо","Амстердам","Мазаган","Бостон","Рио-де-Жанейро"]},
glass:{m:["Венеция","Генуя","Прага","Нюрнберг","Лондон","Амстердам","Кёльн","Каир","Александрия","Нанкин","Нагасаки"],s:["Лейпциг","Вена","Бордо","Москва","Бейрут","Дамаск","Гамбург","Филадельфия"]},
sand:{m:["Лондон","Амстердам","Венеция","Гамбург","Данциг","Каир","Александрия","Сидней","Чарльстон","Бейрут","Нанкин"],s:["Рига","Бордо","Ярославль","Мельбурн","Филадельфия"]},
clay:{m:["Амстердам","Гамбург","Лондон","Москва","Прага","Кёльн","Нанкин","Нинбо","Нагасаки","Багдад"],s:["Данциг","Ярославль","Казань","Краков","Пекин","Шанхай"]},
ore:{m:["Стокгольм","Берген","Прага","Краков","Кёльн","Великий Устюг","Нюрнберг","Лондон","Филадельфия","Нагасаки","Дамаск"],s:["Магдебург","Вена","Москва","Сидней","Сан-Франциско"]},
copper:{m:["Стокгольм","Лондон","Вальпараисо","Арика","Нагасаки","Дамаск","Потоси","Сидней","Аделаида"],s:["Берген","Краков","Прага","Лейпциг","Исфахан","Кейптаун","Бухара"]},
saltpeter:{m:["Хугли","Патна","Дакка","Агра","Дели","Арика","Потоси","Каир"],s:["Лондон","Амстердам","Москва","Лиссабон","Багдад"]},
bauxite:{m:["Марсель","Сидней","Кайенна","Бангкок","Рио-де-Жанейро","Буда","Порт-Ройал"],s:["Москва","Кёльн","Нагасаки"]},
ammo:{m:["Лондон","Кёльн","Нюрнберг","Стокгольм","Москва","Филадельфия","Нагасаки","Вена","Прага"],s:["Амстердам","Гамбург","Санкт-Петербург","Шанхай"]},
armor:{m:["Лондон","Кёльн","Москва","Филадельфия","Нагасаки","Нюрнберг"],s:["Прага","Вена","Шанхай"]},
warplane:{m:["Лондон","Филадельфия","Москва","Нагасаки","Кёльн","Сан-Франциско"],s:["Нюрнберг","Шанхай","Сидней"]},
stone:{m:["Рагуза","Нюрнберг","Вена","Кёльн","Генуя","Венеция","Белград","Дамаск","Исфахан","Москва","Прага","Краков","Стокгольм","Лондон","Бордо","Кафа","Константинополь","Агра","Нанкин"],s:["Амстердам","Лиссабон","Севилья","Марсель","Неаполь","Каир","Александрия","Бейрут","Ярославль","Великий Устюг"]},
paper:{m:["Нюрнберг","Лейпциг","Амстердам","Венеция","Бордо","Нанкин","Ханчжоу","Пекин","Сиань","Кёльн","Базель","Генуя"],s:["Лондон","Марсель","Москва","Гамбург","Дели","Каир","Стокгольм","Вена"]},
medic:{m:["Лондон","Амстердам","Кёльн","Вена","Венеция","Лейпциг","Нюрнберг","Базель","Марсель","Санкт-Петербург","Филадельфия","Нагасаки","Шанхай"],s:["Гамбург","Москва","Бордо","Стокгольм","Сидней","Сан-Франциско"]},
horse:{m:["Москва","Казань","Астрахань","Варшава","Львов","Вена","Буда","Исфахан","Бухара","Дамаск","Алеппо","Мазаган","Тунис","Алжир","Буэнос-Айрес","Монтевидео","Мехико","Дели","Агра","Лейпциг"],s:["Нижний Новгород","Ярославль","Белград","Прага","Краков","Торунь","Кафа","Сале","Аделаида","Мельбурн"]},
alum:{m:["Ванкувер","Новый Орлеан","Филадельфия","Лондон","Кёльн","Москва","Нагасаки","Сидней","Дели"],s:["Шанхай","Гамбург","Монтевидео","Франкфурт"]}};
GEO.rubber.m.push("Рангун","Бангкок","Сайгон","Кайенна","Лагос");GEO.rubber.s.push("Порт-Ройал","Мадрас","Коломбо");GEO.sugar.m.push("Порт-Ройал","Кайенна","Порт-Луи");GEO.rum.m.push("Порт-Ройал");GEO.cotton.m.push("Мадрас","Бомбей","Пондишери");GEO.spice.s.push("Бомбей","Сайгон");GEO.wood.m.push("Рангун","Бангкок","Новоархангельск","Окленд");GEO.rice.m.push("Рангун","Бангкок","Сайгон");GEO.gold.m.push("Мельбурн");GEO.fur.m.push("Новоархангельск");GEO.wheat.m.push("Аделаида","Мельбурн");GEO.coal.s.push("Дурбан");GEO.coffee.s.push("Порт-Луи","Лагос");GEO.fish.m.push("Форт Росс");
const STAPLE=[G.fish,G.grain,G.salt,G.rye,G.wheat,G.millet,G.rice,G.maize,G.potato];
function qTarget(i,j){const n=PORTS[i].n,k=Object.keys(G).find(x=>G[x]==j),g=GEO[k]||{m:[],s:[]},wf=1+(PORTS[i].wealth||0)/200;
 if(j==G.arms||j==G.powder)return g.m.includes(n)?rnd(30,45):rnd(8,14)*wf;
 if(g.m.includes(n))return rnd(38,50);
 if(g.s.includes(n))return rnd(22,32);
 return STAPLE.includes(j)?rnd(12,22)*wf:rnd(3,12)*wf}
const QS=S0/25,UNITS=()=>40/vol();
const QPT=[[.75,3.6],[1.5,3.2],[3,2.7],[5,2.3],[10,1.75],[15,1.45],[25,1],[35,.82],[45,.68],[60,.58]];
function curveQ(Q){if(Q<=QPT[0][0])return QPT[0][1];for(let a=1;a<QPT.length;a++){if(Q<=QPT[a][0]){const x0=Math.log(QPT[a-1][0]),x1=Math.log(QPT[a][0]),t=(Math.log(Q)-x0)/(x1-x0);return QPT[a-1][1]+(QPT[a][1]-QPT[a-1][1])*t}}return QPT[QPT.length-1][1]}
const qOf=k=>k.s/UNITS();


function mkMarket(i,j){const t=qTarget(i,j)*QS;return{off:!goodOn(j),s:Math.min(t*rnd(.85,1.15),200*SC),t,prod:0,cons:0,mp:1,mc:1,noise:rnd(.95,1.05),prev:0}}
function padData(){const n=GOODS.length,pad=a=>{while(a.length<n)a.push(0)};pad(S.cargo);pad(S.paid);goodsSync(false);
 for(let i=0;i<PORTS.length;i++){if(!ECON[i])ECON[i]=[];for(let j=ECON[i].length;j<n;j++){ECON[i][j]=mkMarket(i,j);ECON[i][j].prev=priceOf(i,j)}}
 for(const k in S.offices){const o=S.offices[k];while(o.stock.length<n)o.stock.push({q:0,cost:0,target:0})}
 if(S.co)S.co.ships.forEach(sh=>{while(sh.cargo.length<n)sh.cargo.push({q:0,cost:0,expect:0})});
 S.caravans.forEach(cv=>{while(cv.cargo.length<n)cv.cargo.push({q:0,cost:0});if(cv.ret)while(cv.ret.length<n)cv.ret.push({q:0,cost:0})});
 (S.prizes||[]).forEach(p=>pad(p.cargo))}
function setupEcon(){EV=[];ECON=PORTS.map((p,i)=>GOODS.map((g,j)=>mkMarket(i,j)));ECON.forEach((e,i)=>e.forEach((k,j)=>k.prev=priceOf(i,j)));}
const priceCurve=r=>r<.8?Math.pow(1.25,.22)*Math.pow(.8/r,.5):r>1.25?Math.pow(.8,.22)*Math.pow(1.25/r,.5):Math.pow(1/r,.22);
function priceOf(i,j){const k=ECON[i][j],b=GOODS[j][1],r=Math.max(.12,k.s/S0),wm=(WARGOODS.includes(j)&&atWar(PORTS[i].nat))?1.8:1;return Math.min(b*3.8*wm,Math.max(b*.3,b*curveQ(Math.max(.75,k.s/QS))*k.noise*wm))}
function seasonProd(j,m){switch(j){case G.grain:return(m>=8&&m<=10)?2.2:.8;case G.rye:case G.wheat:return(m>=7&&m<=9)?2.2:.8;case G.millet:case G.maize:return(m>=9&&m<=10)?2.2:.8;case G.rice:return(m>=9&&m<=11)?2:.8;case G.fur:return(m>=11||m<=3)?1.7:.6;case G.fish:return(m>=5&&m<=9)?1.5:.8;case G.wine:return(m==9||m==10)?2.2:.8;case G.coffee:return(m>=10||m<=2)?1.6:.7;case G.cotton:return(m>=10)?1.8:.8;case G.salt:return(m>=5&&m<=9)?1.5:.7;case G.amber:return(m>=9&&m<=11)?1.5:1;case G.sugar:return(m>=1&&m<=5)?1.6:.8;case G.tobacco:return(m>=8&&m<=10)?1.8:.8;default:return 1}}
function seasonCons(j,m){const w=seasonOf(m)==0;switch(j){case G.cloth:return w?1.3:1;case G.fur:return w?1.5:.7;case G.grain:return w?1.2:1;case G.wine:return(m==12)?1.5:1;default:return 1}}
function applyEv(e,f){if(e.kind=="info")return;(e.j<0?GOODS.map((_,x)=>x):[e.j]).forEach(j=>{const k=ECON[e.i][j];if(e.kind=="prod")k.mp*=f;else k.mc*=f})}
function addEv(i,j,kind,mult,days,text,silent){const e={i,j,kind,mult,until:S.day+days,text};EV.push(e);applyEv(e,mult);if(!silent)log("📰 "+text,"news")}
function spawnEvent(){const i=Math.floor(Math.random()*PORTS.length),n=PORTS[i].n,t=Math.floor(Math.random()*7),rj=rndGood;
 if(t==0)addEv(i,G.grain,"prod",2.5,40,`Богатый урожай в порту ${n}: хлеб дешевеет.`);
 else if(t==1){addEv(i,G.grain,"cons",3,40,`Неурожай и голод в ${n}: хлеб дорожает.`);addEv(i,G.grain,"prod",.3,40,"",1)}
 else if(t==2){addEv(i,G.iron,"cons",3,50,`Вокруг ${n} идёт война: растёт спрос на железо и лес.`);addEv(i,G.wood,"cons",2,50,"",1)}
 else if(t==3){addEv(i,-1,"prod",.4,45,`Чума в ${n}: торговля замирает.`);addEv(i,-1,"cons",.6,45,"",1)}
 else if(t==4){const pl=PORTS[i].p,j=pl.length?pl[Math.floor(Math.random()*pl.length)][0]:rj();ECON[i][j].s+=150*SC;EV.push({i,j,kind:"info",mult:1,until:S.day+25,text:`Прибыл большой караван: ${GOODS[j][0]} дешевеет.`});log(`📰 В ${n} пришёл большой караван: ${GOODS[j][0]} дешевеет.`,"news")}
 else if(t==5){const j=rj();ECON[i][j].s*=.25;EV.push({i,j,kind:"info",mult:1,until:S.day+25,text:`Пожар на складах: ${GOODS[j][0]} дорожает.`});log(`📰 Пожар на складах ${n}: ${GOODS[j][0]} дорожает.`,"news")}
 else{const j=[G.silk,G.porc,G.tea,G.coffee,G.spice][Math.floor(Math.random()*5)];addEv(i,j,"cons",2.2,30,`В ${n} вошёл в моду товар «${GOODS[j][0]}»: спрос растёт.`)}}

function marketShock(){const act=[];for(let i=0;i<PORTS.length;i++)if(!PORTS[i].off&&!PORTS[i].pirate)act.push(i);if(!act.length)return;const i=act[Math.floor(Math.random()*act.length)],j=rndGood(),k=ECON[i][j];if(!k||k.off)return;const glut=Math.random()<.5;
 if(glut){k.s=Math.max(k.s,QS*rnd(36,50));EV.push({i,j,kind:"info",mult:1,until:S.day+40,text:`Избыток товара «${GOODS[j][0]}» на складах порта ${PORTS[i].n}: цена упала.`})}
 else{k.s=Math.min(k.s,QS*rnd(.9,3.5));EV.push({i,j,kind:"info",mult:1,until:S.day+40,text:`Дефицит товара «${GOODS[j][0]}» в порту ${PORTS[i].n}: цена выросла.`})}}
function econTick(){const m=curMonth();
 for(let i=0;i<PORTS.length;i++)for(let j=0;j<GOODS.length;j++){const k=ECON[i][j],wf=1+PORTS[i].wealth/150;let d=0;if(k.off){k.s=3*SC;k.prev=priceOf(i,j);continue}
  if(k.t==null)k.t=qTarget(i,j)*QS;const tg=k.t*Math.pow(k.mp/k.mc,.6)*Math.pow(seasonProd(j,m)/seasonCons(j,m),.4);
  k.s+=(tg-k.s)*.02+rnd(-1,1)*.035*tg;k.s=Math.min(200*SC,Math.max(3*SC,k.s));
  k.noise+=(1-k.noise)*.08+rnd(-.015,.015);k.noise=Math.min(1.15,Math.max(.88,k.noise));
  if(S.day%5==0)k.prev=priceOf(i,j)}
 EV=EV.filter(e=>{if(S.day>=e.until){applyEv(e,1/e.mult);return false}return true});
 if(Math.random()<.09)spawnEvent();if(Math.random()<.1)marketShock();}

/* ---------- КОМПАНИИ, МЭРИЯ, ГУБЕРНАТОР ---------- */
const homeNat=()=>{if(S&&S.state)return"YOU";if(S&&S.reign)return S.reign.nat;const s=S&&S.ship;return s&&!s.none?(s.natc||(s.col&&s.col.nat)||null):null};
const hallK=()=>{const e=ERAS[(S&&S.era)||0];return e&&e.m?Math.max(1,e.m[5]):1};
function cityState(){S.cd=S.cd||{};S.pw=S.pw||[];S.stk=S.stk||{};S.cidx=S.cidx||{};S.army=S.army||{inf:0,cav:0,art:0};S.navy=S.navy||0}
const cdOf=i=>{cityState();return S.cd[i]||(S.cd[i]={done:{},inv:0,don:0,cool:0})};
const COMP=[
{id:"voc",n:"Голландская Ост-Индская компания",nat:"NL",hq:"Амстердам",y0:1602,y1:1799,rate:12},
{id:"eic",n:"Британская Ост-Индская компания",nat:"EN",hq:"Лондон",y0:1600,y1:1874,rate:10},
{id:"wic",n:"Голландская Вест-Индская компания",nat:"NL",hq:"Амстердам",y0:1621,y1:1791,rate:9},
{id:"deic",n:"Датская Ост-Индская компания",nat:"DK",hq:"Копенгаген",y0:1616,y1:1807,rate:8},
{id:"feic",n:"Французская Ост-Индская компания",nat:"FR",hq:"Бордо",y0:1664,y1:1794,rate:8},
{id:"hbc",n:"Компания Гудзонова залива",nat:"EN",hq:"Лондон",y0:1670,y1:1870,rate:7},
{id:"lev",n:"Левантийская компания",nat:"EN",hq:"Лондон",y0:1581,y1:1825,rate:6},
{id:"seic",n:"Шведская Ост-Индская компания",nat:"SE",hq:"Стокгольм",y0:1731,y1:1813,rate:9},
{id:"rac",n:"Российско-Американская компания",nat:"RU",hq:"Санкт-Петербург",y0:1799,y1:1867,rate:9}];
const PROJ=[
{id:"school",c:"edu",n:"Школа",cost:2500,g:[[G.paper,40]],wg:.12,ap:3},
{id:"gym",c:"edu",n:"Гимназия и библиотека",cost:6500,g:[[G.paper,100],[G.stone,60]],req:"school",wg:.18,ap:3},
{id:"univ",c:"edu",n:"Университет",cost:17000,g:[[G.paper,250],[G.stone,200]],req:"gym",y:1700,wg:.3,ap:4},
{id:"infirm",c:"med",n:"Лазарет",cost:2500,g:[[G.stone,30],[G.medic,10]],wg:.12,ap:3},
{id:"hosp",c:"med",n:"Городская больница",cost:9000,g:[[G.stone,100],[G.medic,60]],req:"infirm",y:1700,wg:.2,ap:4},
{id:"clinic",c:"med",n:"Клиника и санитарная служба",cost:30000,g:[[G.stone,200],[G.medic,200],[G.steel,50]],req:"hosp",y:1850,wg:.3,ap:4},
{id:"alms",c:"soc",n:"Богадельня и приют",cost:2000,g:[[G.grain,60]],wg:.08,ap:5},
{id:"fair",c:"soc",n:"Крытый рынок и ярмарка",cost:4500,g:[[G.wood,80],[G.stone,40]],wg:.2,ap:2,tx:.1},
{id:"baths",c:"soc",n:"Бани и колодцы",cost:8000,g:[[G.stone,150],[G.iron,40]],req:"fair",wg:.15,ap:4},
{id:"housing",c:"soc",n:"Жилые кварталы",cost:22000,g:[[G.stone,300],[G.wood,150]],req:"baths",y:1780,wg:.3,ap:3,tx:.1},
{id:"roads",c:"inf",n:"Мощёные дороги и мосты",cost:5000,g:[[G.stone,100],[G.wood,60]],wg:.2,ap:1,tx:.1},
{id:"harbor",c:"inf",n:"Порт и городская верфь",cost:9000,g:[[G.wood,150],[G.iron,50]],req:"roads",wg:.3,ap:1,tx:.15},
{id:"power",c:"inf",n:"Электростанция",cost:60000,g:[[G.coal,300],[G.steel,100]],y:1900,wg:.5,ap:2,tx:.2},
{id:"aero",c:"inf",n:"Авиастроительный завод",cost:120000,g:[[G.alum,200],[G.steel,200],[G.oil,100]],y:1920,wg:.6,ap:1,tx:.25,income:4000},
{id:"rail",c:"inf",n:"Железная дорога",rail:true,y:1830,wg:.4,ap:1},
{id:"barracks",c:"mil",n:"Казармы и арсенал",cost:6000,g:[[G.stone,100],[G.wood,60],[G.arms,30]],wg:0,ap:0},
{id:"fort",c:"mil",n:"Крепость и бастионы",cost:12000,g:[[G.stone,300],[G.iron,100],[G.arms,40]],req:"barracks",wg:.05,ap:1},
{id:"prison",c:"mil",n:"Тюрьма и каторжные работы",cost:7000,g:[[G.stone,150],[G.iron,60]],wg:0,ap:1},
{id:"parks",c:"soc",n:"Городские парки и скверы",cost:5000,g:[[G.wood,60],[G.stone,30]],y:1750,wg:.12,ap:4},
{id:"water",c:"inf",n:"Городской водопровод",cost:12000,g:[[G.stone,200],[G.iron,80]],req:"baths",y:1800,wg:.2,ap:3,tx:.05},
{id:"sewer",c:"inf",n:"Канализация",cost:18000,g:[[G.stone,300],[G.iron,100]],req:"water",y:1850,wg:.25,ap:4,tx:.05},
{id:"heating",c:"inf",n:"Центральное отопление",cost:32000,g:[[G.coal,200],[G.steel,100]],req:"water",y:1890,wg:.22,ap:3,tx:.1}];
const PCAT={edu:"🎓 Образование",med:"🏥 Медицина",soc:"🤝 Социальные проекты",inf:"🏗 Инфраструктура и промышленность",mil:"⚔ Оборона"};
const gvol=()=>Math.max(1,Math.round(vol()*.6));
function projCost(pr,i){const K=hallK(),f=gvol();let gold=pr.cost,g=(pr.g||[]).filter(([j])=>goodOn(j)).map(([j,q])=>[j,q*f]);
 if(pr.rail){const tg=pr.tgt!=null?pr.tgt:null;const d=tg!=null?Math.hypot(px(PORTS[i])-px(PORTS[tg]),py(PORTS[i])-py(PORTS[tg])):60;gold=Math.round(d*120*railEra(curY())/100)*100;g=[[goodOn(G.steel)?G.steel:G.iron,150]].map(([j,q])=>[j,q*f])}
 return{gold:pr.rail?gold:Math.round(gold*K/10)*10,g}}
const hasProj=(i,id)=>!!cdOf(i).done[id];
const mayorHere=i=>S.mayor&&S.mayor.port==i;
function payGold(x,i){let fromT=0;if(mayorHere(i)){fromT=Math.min(S.mayor.treasury,x);S.mayor.treasury-=fromT}const rest=x-fromT;if(S.gold<rest&&!SET.god){S.mayor&&(S.mayor.treasury+=fromT);return false}if(!SET.god)S.gold-=rest;return true}
function poolGold(i){return S.gold+(mayorHere(i)?S.mayor.treasury:0)}
function buildProj(id,tgt){cityState();const i=S.port,pr=Object.assign({},PROJ.find(x=>x.id==id)),c=cdOf(i);if(!pr)return;if(pr.rail)pr.tgt=tgt;
 if(c.done[id]&&!pr.rail){log("Уже построено.","bad");return}if(pr.req&&!c.done[pr.req]){log("Сначала нужно построить предыдущий проект.","bad");return}
 const o=S.offices[i],cost=projCost(pr,i);if(cost.g.length&&!o){log("Для проекта нужны товары: купите склад в этом городе.","bad");return}
 if(!cost.g.every(([j,q])=>o.stock[j].q>=q)){log("Не хватает товаров на складе города.","bad");return}
 if(!payGold(cost.gold,i)){log("Не хватает золота.","bad");return}
 cost.g.forEach(([j,q])=>{const st=o.stock[j];st.q-=q;if(!st.q)st.target=0});
 if(pr.rail){const R=(railState(),S.rail);R.lines.push({id:++R.id,nat:PORTS[i].nat,a:i,b:tgt,cost:cost.gold,invest:cost.gold,rate:30,since:S.day,total:0});log(`🚂 Построена железная дорога ${PORTS[i].n} — ${PORTS[tgt].n}: вы получаете 30% доходов.`,"good")}
 else{c.done[id]=true;log(`🏗 ${PORTS[i].n}: построено — ${pr.n}.`,"good")}
 c.inv+=cost.gold;PORTS[i].wealth=Math.min(99,PORTS[i].wealth+1.5);sfx.coin();render()}
function giveUI(i){const o=S.offices[i];if(!o)return `<div class="hint">Чтобы передавать городу материалы, нужен ваш склад в этом городе.</div>`;
 const opts=o.stock.map((st,j)=>st.q>=1&&goodOn(j)?`<option value="${j}">${GOODS[j][0]} (${Math.floor(st.q)})</option>`:"").join("");
 if(!opts)return `<div class="srow">🎁 Передать городу материалы: на складе пусто.</div>`;
 return `<div class="srow">🎁 Передать городу со склада: <select id="giveGood">${opts}</select> <select id="giveQty"><option value="10">10</option><option value="50">50</option><option value="100">100</option><option value="500">500</option><option value="all">всё</option></select> <button onclick="giveGoods()">Передать</button></div>`}
function giveGoods(){cityState();const i=S.port,o=S.offices[i];if(!o)return;const gs=document.getElementById("giveGood"),qs=document.getElementById("giveQty");if(!gs||!qs)return;
 const j=+gs.value,st=o.stock[j];if(!st||st.q<1){log("На складе нет этого товара.","bad");return}
 const n=Math.min(Math.floor(st.q),qs.value=="all"?Infinity:+qs.value);if(!(n>0))return;
 const val=Math.round(n*priceOf(i,j)),c=cdOf(i);st.q-=n;if(!st.q)st.target=0;c.don+=val;c.inv+=val;PORTS[i].wealth=Math.min(99,PORTS[i].wealth+val/(4000*hallK()));
 log(`🎁 Городу ${PORTS[i].n} передано со склада: ${GOODS[j][0]} ×${n} (на ${val} золота).`,"good");try{sfx.coin()}catch(e){}render()}
function donate(x){cityState();const i=S.port,c=cdOf(i),a=Math.round(x*hallK());if(!payGold(a,i)){log("Не хватает золота.","bad");return}c.don+=a;c.inv+=a;PORTS[i].wealth=Math.min(99,PORTS[i].wealth+a/(4000*hallK()));log(`🤝 Вы пожертвовали городу ${PORTS[i].n} ${a} золота.`,"good");render()}
function setTax(v){if(S.mayor){S.mayor.tax=v;render()}}
function runMayor(lv){cityState();const i=S.port,c=cdOf(i),K=hallK(),cost=Math.round([1500,4000,9000][lv]*K);
 if(S.mayor){log("Вы уже мэр.","bad");return}if(!S.offices[i]||!S.co){log("Чтобы баллотироваться, нужны ваше представительство (компания) и склад в этом городе.","bad");return}
 
 if(S.day<(c.cool||0)){log("Вы недавно проиграли здесь выборы: подождите до "+dateStr(c.cool)+".","bad");return}
 if(S.gold<cost&&!SET.god){log("Не хватает золота на предвыборную кампанию.","bad");return}if(!SET.god)S.gold-=cost;
 const ch=Math.max(.05,Math.min(.92,.22+Math.min(.35,c.inv/(9000*K))+[.05,.12,.2][lv]+(S.offices[i].mgr?.04:0)+(homeNat()==PORTS[i].nat?.08:-.1)+(hT()=="trader"?.04:0)+(PORTS[i].pirate?(pNat()=="PI"?.2:.05):0)));
 if(Math.random()<ch){S.mayor={port:i,since:S.day,treasury:0,tax:1,term:S.day+4*365,appr:55};log(`🏛 Вас избрали мэром города ${PORTS[i].n}! Теперь вы управляете городом и компанией, а торговля на корабле отходит на второй план.`,"good")}
 else{c.cool=S.day+365;log(`🏛 Вы проиграли выборы в ${PORTS[i].n} (шанс был ${Math.round(ch*100)}%). Деньги на кампанию потеряны.`,"bad")}
 render()}
function resignMayor(){if(!S.mayor)return;log(`🏛 Вы ушли в отставку с поста мэра ${PORTS[S.mayor.port].n}.`);S.mayor=null;S.gov=null;render()}
function govOK(){if(!S.mayor||S.gov||!S.co)return"";const m=S.mayor,p=PORTS[m.port],c=cdOf(m.port),n=Object.keys(c.done).length;
 if(S.day-m.since<730)return"Нужно пробыть мэром не менее 2 лет.";if(p.wealth<55)return"Процветание города должно быть не ниже 55.";if(n<5)return"В городе должно быть построено не менее 5 проектов.";return""}
function runGov(){const bad=govOK();if(bad){log(bad,"bad");return}const cost=Math.round(6000*hallK());if(S.gold<cost&&!SET.god){log("Не хватает золота на назначение.","bad");return}if(!SET.god)S.gold-=cost;
 if(Math.random()<.85){S.gov={reg:PORTS[S.mayor.port].r,since:S.day};log(`👑 Вас назначили губернатором региона «${REG[S.gov.reg].n}»! Стройте флот, нанимайте армию и расширяйте владения.`,"good")}else log("👑 Назначение сорвано придворными интригами. Деньги потеряны.","bad");render()}
const ownCities=()=>Object.keys((S&&S.own)||{}).map(Number).filter(i=>!PORTS[i].off);
const armyPow=()=>{const a=S.army;return Math.round(a.inf/100*10+a.cav/100*22+a.art/100*30)};
const navyPow=()=>S.navy*25;
const domPct=()=>{const n=navyPow();return Math.round(100*n/(n+120))};
const garrison=i=>{const p=PORTS[i];let g=30+p.wealth*1.2;if(["RU","EN","FR","ES","OT","CN","NL"].includes(p.nat))g+=35;if(hasProj(i,"fort"))g+=30;if(atWar(p.nat))g*=1.15;return Math.round(g)};
function hire(t){cityState();if(!S.gov||!S.mayor)return;const i=S.mayor.port,o=S.offices[i],K=hallK(),f=gvol();
 if(!hasProj(i,"barracks")){log("Нужны казармы в столице: проект в мэрии.","bad");return}
 const R={inf:{gold:3000,g:[[G.arms,100],[G.powder,50]]},cav:{gold:6500,g:(curY()>=1916&&goodOn(G.armor)?[[G.armor,40],[G.ammo,60]]:[[G.horse,100],[G.arms,100]])},art:{gold:9000,g:[[G.arms,50],[G.iron,100],[G.powder,100]]}}[t],need=R.g.map(([j,q])=>[j,q*f]);
 if(!need.every(([j,q])=>o&&o.stock[j].q>=q)){log("В складе столицы не хватает товаров для набора.","bad");return}
 const gold=Math.round(R.gold*K);if(!payGold(gold,i)){log("Не хватает золота.","bad");return}
 need.forEach(([j,q])=>{o.stock[j].q-=q});S.army[t]+=100;log(`⚔ Набрано 100 ${({inf:"пехоты",cav:"кавалерии",art:"артиллеристов"})[t]}.`,"good");render()}
function fleetNeeds(){const e=(S.era||0),f=gvol();return(e<3?[[G.wood,300],[G.iron,120],[G.arms,60],[G.powder,60]]:e<5?[[G.steel,250],[G.coal,200],[G.arms,100],[G.powder,100]]:[[G.steel,400],[G.oil,300],[G.alum,100],[G.elec,50]]).map(([j,q])=>[j,q*f])}
function buildFleet(){cityState();if(!S.gov||!S.mayor)return;const i=S.mayor.port,o=S.offices[i];if(!hasProj(i,"harbor")){log("Нужна городская верфь в столице: проект «Порт и городская верфь».","bad");return}
 const need=fleetNeeds().filter(([j])=>goodOn(j));if(!need.every(([j,q])=>o&&o.stock[j].q>=q)){log("В складе столицы не хватает товаров для постройки эскадры.","bad");return}
 const gold=Math.round(12000*hallK());if(!payGold(gold,i)){log("Не хватает золота.","bad");return}need.forEach(([j,q])=>{o.stock[j].q-=q});S.navy++;log(`⚓ Построена военная эскадра (всего ${S.navy}). Господство на море: ${domPct()}%.`,"good");render()}
function attackCity(i){cityState();if(!S.gov)return;const p=PORTS[i],A=armyPow(),G0=garrison(i);if(!warOn(p.nat)){log("Сначала объявите войну этой стране: захватывать города можно только во время войны.","bad");return}if(A<G0*.5){log("Армия слишком слаба для штурма.","bad");return}if(!S.pw.includes(p.nat))S.pw.push(p.nat);let ch=.5+(A-G0)/(1.3*G0);if(!p.inland)ch+=Math.min(.15,navyPow()/G0*.1);ch=Math.max(.05,Math.min(.95,ch+formAtk()));
 const a=S.army;if(Math.random()<ch){const lost=.25+Math.random()*.15;a.inf=Math.round(a.inf*(1-lost));a.cav=Math.round(a.cav*(1-lost));a.art=Math.round(a.art*(1-lost));const loot=Math.round((p.wealth*40+500)*hallK());S.mayor.treasury+=loot;const old=p.nat;p.nat=homeNat()||old;S.own=S.own||{};S.own[i]=p.nat;checkAnnex();
  log(`⚔ Город ${p.n} взят штурмом! Он теперь под вашим флагом (${NATN[p.nat]}). Добыча: ${loot}. Страна «${NATN[old]}» объявила вам войну.`,"good")}
 else{const lost=.55+Math.random()*.15;a.inf=Math.round(a.inf*(1-lost));a.cav=Math.round(a.cav*(1-lost));a.art=Math.round(a.art*(1-lost));log(`⚔ Штурм ${p.n} провалился (шанс был ${Math.round(ch*100)}%): армия потеряла большую часть людей.`,"bad")}render()}
function blockade(i){if(!S.gov||S.navy<2){log("Для блокады нужны минимум 2 эскадры.","bad");return}const p=PORTS[i];if(!warOn(p.nat)){log("Блокада возможна только во время войны.","bad");return}if(!S.pw.includes(p.nat))S.pw.push(p.nat);p.wealth=Math.max(5,p.wealth-6);const loot=Math.round(p.wealth*15*hallK());S.mayor.treasury+=loot;log(`⚓ Ваш флот блокировал порт ${p.n}: процветание упало, добыча ${loot}.`,"good");render()}
function makePeace(n){const c=Math.round(5000*hallK());if(S.gold<c&&!SET.god){log("Не хватает золота на выкуп мира.","bad");return}if(!SET.god)S.gold-=c;S.pw=S.pw.filter(x=>x!=n);log(`🕊 Заключён мир со страной «${NATN[n]}».`,"good");render()}
function buyStock(id,n){cityState();const c=COMP.find(x=>x.id==id),p=Math.round(100*hallK()*(S.cidx[id]||1));const cost=p*n;if(S.gold<cost&&!SET.god){log("Не хватает золота.","bad");return}if(!SET.god)S.gold-=cost;S.stk[id]=(S.stk[id]||0)+n;log(`📈 Куплено акций «${c.n}»: ${n}.`,"good");render()}
function sellStock(id){cityState();const c=COMP.find(x=>x.id==id),n=S.stk[id]||0;if(!n)return;const g=Math.round(n*100*hallK()*(S.cidx[id]||1)*.97);S.gold+=g;S.stk[id]=0;log(`📈 Акции «${c.n}» проданы за ${g}.`,"good");render()}
function cityTick(){const t=dateOf(S.day);if(t.d!=1)return;cityState();const K=hallK();bizTick();checkAnnex();asnTick();aiTick();lawTick();prisonTick();checkPath();let ownInc=0;ownCities().forEach(i=>{ownInc+=Math.round((PORTS[i].wealth*5+60)*K*(S.state?1.3:1)*formInc()*taxOf(i)*(S.gov?(S.gov.tax||1)*(1+govDevInc()):1))});if(S.gov&&S.gov.dev)PORTS.forEach((p,i)=>{if(p.r==S.gov.reg&&!p.off&&!p.pirate){let g=0;GDEV.forEach(d=>{g+=d.wg*(S.gov.dev[d.id]||0)});p.wealth=Math.min(99,p.wealth+g*(isOwn(i)?1:.5))}});if(ownInc){if(S.mayor)S.mayor.treasury+=ownInc;else if(S.co)S.co.gold+=ownInc;else S.gold+=ownInc}
 for(const k in S.cd){const c=S.cd[k],p=PORTS[k];let wg=0,inc=0;PROJ.forEach(pr=>{if(c.done[pr.id]){wg+=pr.wg||0;inc+=pr.income||0}});wg+=Math.min(.3,(c.don||0)/(60000*K)*.1);const tx1=taxOf(+k)*(isOwn(+k)&&S.gov?(S.gov.tax||1):1),hi=tx1>1.2;p.wealth=Math.min(99,p.wealth+wg*(hi?.6:(tx1<1?1.3:1))+((isOwn(+k)||(S.mayor&&S.mayor.port==+k))?((formOf()?formOf().wg:0)+lawEff().wg):0));if(inc)S.gold+=Math.round(inc*K*.3)}
 if(S.mayor){const m=S.mayor,p=PORTS[m.port],c=cdOf(m.port);let tx=0,ap=40;PROJ.forEach(pr=>{if(c.done[pr.id]){tx+=pr.tx||0;ap+=pr.ap||0}});ap+=Math.min(15,(c.don||0)/(3000*K));ap-=(m.tax-1)*30;ap+=(formOf()?formOf().ap||0:0)+lawEff().ap;
  const inc=Math.round((p.wealth*9+120)*K*(1+tx)*m.tax*formInc()*(S.gov?1+domPct()/150:1)),sal=Math.round(inc*.08);m.treasury+=inc;S.gold+=sal;m.last={inc,sal};m.appr=Math.round(Math.max(0,Math.min(100,ap)));
  if(S.gov){const own=ownInc;const a=S.army,up=Math.round((a.inf/100*150+a.cav/100*400+a.art/100*600+S.navy*500)*K*formUp());m.treasury-=up;m.last.own=own;m.last.up=up;
   if(m.treasury<-30000*K){a.inf=Math.round(a.inf*.85);a.cav=Math.round(a.cav*.85);a.art=Math.round(a.art*.85);log("⚔ Казне нечем платить армии: солдаты разбегаются.","bad")}}
  if(S.day>=m.term){if(Math.random()*100<m.appr+10){m.term=S.day+4*365;log(`🏛 Вас переизбрали мэром города ${p.n}.`,"good")}else{log(`🏛 Вы проиграли перевыборы в ${p.n}: полномочия мэра и губернатора окончены.`,"bad");S.mayor=null;S.gov=null}}}
 const y=t.y;COMP.forEach(c=>{const n=S.stk[c.id]||0;if(y>=c.y0&&y<=c.y1){S.cidx[c.id]=Math.max(.4,Math.min(3,(S.cidx[c.id]||1)*(1+rnd(-.025,.03))));if(n){const d=Math.round(n*100*K*S.cidx[c.id]*c.rate/1200*rnd(.6,1.4)*(atWar(c.nat)?.6:1));S.gold+=d;if(t.m%6==0)log(`📈 Дивиденды «${c.n}»: ${d} за месяц.`,"good")}}
  else if(n&&y>c.y1){const g=Math.round(n*100*K*(S.cidx[c.id]||1)*.8);S.gold+=g;S.stk[c.id]=0;log(`📈 «${c.n}» прекратила существование: выплачено за акции ${g}.`,"hist")}})}
function tabHall(){cityState();const i=S.port,p=PORTS[i],c=cdOf(i),K=hallK(),off=S.offices[i],my=mayorHere(i),y=curY();
 let h=`<h3>🏛 Мэрия: ${p.n}</h3><div class="info">${NATN[p.nat]} · процветание ${stars(p.wealth)} (${Math.round(p.wealth)}) · вложено в город: ${Math.round(c.inv)} · пожертвовано: ${Math.round(c.don||0)}</div>`;
 if(isOwn(i))h+=`<div class="debt" style="border-color:#6c6">🏰 Город принадлежит вам: налоги идут в ${S.mayor?"городскую казну":"казну компании"}.</div>`+(my?"":taxRow(i));else if(off&&off.mgr!=null&&S.co){const mm=S.managers.find(x=>x.id===off.mgr);h+=`<div class="srow">Управляющий ${mm?mm.name:""} может стать мэром: город перейдёт под вашу власть. <button onclick="appointMgrMayor()">Назначить мэром (${Math.round(8000*K)})</button></div>`}
 if(S.mayor){const m=S.mayor,mp=PORTS[m.port];h+=`<div class="debt" style="border-color:#6c6">🏛 Вы мэр города ${mp.n}. Торговля на корабле недоступна: вы развиваете город и управляете компанией. Казна города: <b>${Math.round(m.treasury)}</b> · поддержка горожан: ${m.appr}% · выборы: ${dateStr(m.term)}${m.last?` · за месяц: налоги ${m.last.inc}, жалованье ${m.last.sal}`:""}</div>`;
  if(my)h+=taxRow(i)+`<div class="srow"><button onclick="resignMayor()">Уйти в отставку</button></div>`;h+=`<div class="hint">Вы больше не плаваете: управляйте компанией (одной на всю игру) и городами. Нажимайте на города на карте: там можно строить склады, открывать представительства компании, вести проекты и производство. Город с вашим складом на карте отмечен флагом компании.</div>`}
 else{h+=`<h3>Выборы мэра</h3>`;if(!off||!S.co)h+=`<div class="hint">Баллотироваться можно только в городе, где у вас есть представительство (компания) и склад.</div>`;else h+=`<div class="hint">Шанс зависит от ваших вложений в город, кампании, происхождения и репутации. Проигрыш — деньги пропадают, повтор через год.</div><div>`+[0,1,2].map(l=>`<button onclick="runMayor(${l})">${["Скромная","Обычная","Роскошная"][l]} кампания (${Math.round([1500,4000,9000][l]*K)})</button>`).join("")+`</div>`}
 if(S.mayor&&!S.gov){const b=govOK();h+=`<h3>👑 Губернаторство</h3><div class="hint">Губернатор региона строит свои эскадры, нанимает армию, захватывает земли и господствует на море.</div>`+(b?`<div class="bad">${b}</div>`:`<button class="go" onclick="runGov()">Просить назначения (${Math.round(6000*K)})</button>`)}
 h+=`<h3>Городские проекты</h3><div class="hint">Деньги идут из ${my?"казны города и ваших средств":"ваших средств"}, товары берутся со склада этого города.${off?"":" У вас здесь нет склада — проекты, требующие товаров, недоступны."}</div><div class="srow">Пожертвовать: <button onclick="donate(500)">${Math.round(500*K)}</button><button onclick="donate(2000)">${Math.round(2000*K)}</button><button onclick="donate(10000)">${Math.round(10000*K)}</button></div>${giveUI(i)}`;
 Object.keys(PCAT).forEach(cat=>{const list=PROJ.filter(x=>x.c==cat&&(!x.y||y>=x.y));if(!list.length)return;h+=`<h4>${PCAT[cat]}</h4><table><tr><th>Проект</th><th>Стоимость</th><th>Товары</th><th>Эффект</th><th></th></tr>`;
  list.forEach(pr=>{const done=c.done[pr.id],ok=!pr.req||c.done[pr.req];
   if(pr.rail){const near=PORTS.map((q,k)=>k).filter(k=>k!=i&&!PORTS[k].off&&PORTS[k].nat==p.nat&&!(railState(),S.rail).lines.some(l=>(l.a==i&&l.b==k)||(l.a==k&&l.b==i))).map(k=>[k,Math.hypot(px(p)-px(PORTS[k]),py(p)-py(PORTS[k]))]).filter(a=>a[1]>=35&&a[1]<=170).sort((a,b)=>a[1]-b[1]).slice(0,4);
    h+=`<tr><td>${pr.n}</td><td colspan="3">Своя ветка в свою страну; вы получаете 30% доходов с перевозок.</td><td>${near.length?near.map(([k])=>{const cc=projCost(Object.assign({},pr,{tgt:k}),i);return `<button onclick="buildProj('rail',${k})">${PORTS[k].n} (${cc.gold})</button>`}).join(""):"нет направлений"}</td></tr>`;return}
   const cc=projCost(pr,i),gt=cc.g.map(([j,q])=>`${GOODS[j][0]} ${q}${off?` (${off.stock[j].q})`:""}`).join(", ")||"—";
   h+=`<tr><td>${pr.n}${pr.req?` <small>(после: ${PROJ.find(x=>x.id==pr.req).n})</small>`:""}</td><td>${cc.gold}</td><td>${gt}</td><td>рост +${(pr.wg||0).toFixed(2)}/мес${pr.tx?`, налоги +${Math.round(pr.tx*100)}%`:""}${pr.income?", доход от самолётов":""}</td><td>${done?"✔ построено":ok?`<button onclick="buildProj('${pr.id}')">Построить</button>`:"—"}</td></tr>`});h+=`</table>`});
 const hq=COMP.filter(x=>x.hq==p.n&&y>=x.y0&&y<=x.y1);
 if(hq.length){h+=`<h3>📈 Торговые компании</h3><div class="hint">Акции приносят ежемесячные дивиденды; курс колеблется, во время войн доходы падают.</div><table><tr><th>Компания</th><th>Курс</th><th>У вас</th><th>Дивиденд</th><th></th></tr>`;
  hq.forEach(x=>{const pr=Math.round(100*K*(S.cidx[x.id]||1));h+=`<tr><td>${x.n}<br><small>${x.y0}–${x.y1}</small></td><td>${pr}</td><td>${S.stk[x.id]||0}</td><td>~${x.rate}% в год</td><td><button onclick="buyStock('${x.id}',1)">+1</button><button onclick="buyStock('${x.id}',10)">+10</button><button onclick="sellStock('${x.id}')">продать всё</button></td></tr>`});h+=`</table>`}
 return h}
function tabGov(){cityState();if(!S.gov||!S.mayor)return`<div class="info">Вы не губернатор.</div>`;const m=S.mayor,cap=PORTS[m.port],K=hallK(),f=gvol(),o=S.offices[m.port],reg=REG[S.gov.reg].n;
 let h=`<h3>👑 Губернатор региона «${reg}»</h3><div class="info">Столица: ${cap.n} · казна: <b>${Math.round(m.treasury)}</b>${m.last&&m.last.own!=null?` · в месяц: владения +${m.last.own}, содержание −${m.last.up}`:""}</div>`;
 const a=S.army;h+=`<h4>⚔ Армия (сила ${armyPow()})</h4><div>Пехота ${a.inf} · кавалерия ${a.cav} · артиллерия ${a.art}</div>`+["inf","cav","art"].map(t=>{const R={inf:["пехоты",3000,[[G.arms,100],[G.powder,50]]],cav:["кавалерии",6500,(curY()>=1916&&goodOn(G.armor)?[[G.armor,40],[G.ammo,60]]:[[G.horse,100],[G.arms,100]])],art:["артиллеристов",9000,[[G.arms,50],[G.iron,100],[G.powder,100]]]}[t];return `<button onclick="hire('${t}')">Нанять 100 ${R[0]} (${Math.round(R[1]*K)}; ${R[2].map(([j,q])=>GOODS[j][0]+" "+q*f).join(", ")})</button>`}).join("<br>")+(hasProj(m.port,"barracks")?"":`<div class="bad">Нужны казармы в столице.</div>`);
 h+=`<h4>⚓ Флот (эскадр: ${S.navy}, господство на море: ${domPct()}%)</h4><button onclick="buildFleet()">Построить эскадру (${Math.round(12000*K)}; ${fleetNeeds().filter(([j])=>goodOn(j)).map(([j,q])=>GOODS[j][0]+" "+q).join(", ")})</button>`+(hasProj(m.port,"harbor")?"":`<div class="bad">Нужна городская верфь в столице.</div>`)+`<div class="hint">Господство на море повышает налоги региона и позволяет блокировать порты врага.</div>`;
 if(S.pw.length)h+=`<h4>Вы воюете</h4>`+S.pw.map(n=>`<div>${NATN[n]} <button onclick="makePeace('${n}')">Выкупить мир (${Math.round(5000*K)})</button></div>`).join("");
 h+=`<h4>💰 Налоги региона</h4><div class="srow">Региональные налоги (все ваши города): <button class="${(S.gov.tax||1)<1?"on":""}" onclick="setGovTax(.7)">низкие</button><button class="${(S.gov.tax||1)==1?"on":""}" onclick="setGovTax(1)">обычные</button><button class="${(S.gov.tax||1)>1?"on":""}" onclick="setGovTax(1.4)">высокие</button></div><h4>🌍 Развитие региона</h4><div class="hint">Программы повышают процветание всех городов региона (ваших полностью, чужих вполовину) и ваши налоги.</div><table><tr><th>Программа</th><th>Уровень</th><th></th></tr>`+GDEV.map(d=>{const l=(S.gov.dev&&S.gov.dev[d.id])||0;return `<tr><td>${d.n}</td><td>${l}/5</td><td>${l<5?`<button onclick="govDev('${d.id}')">Развить (${Math.round(d.cost*K*(l+1))})</button>`:"макс."}</td></tr>`}).join("")+`</table>`;
 const own=ownCities();h+=`<h4>🏰 Ваши владения</h4><div>${own.length?own.map(i=>PORTS[i].n).join(", "):"пока нет"}</div>`;
 const tg=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&!isOwn(i)&&PORTS[i].nat!=homeNat()).map(i=>[i,Math.hypot(px(PORTS[i])-px(cap),py(PORTS[i])-py(cap))]).filter(a=>a[1]<=260||PORTS[a[0]].r==S.gov.reg).sort((a,b)=>a[1]-b[1]).slice(0,10);
 h+=`<h4>Земли для завоевания</h4><table><tr><th>Город</th><th>Страна</th><th>Гарнизон</th><th></th></tr>`+tg.map(([i])=>`<tr><td>${PORTS[i].n}</td><td>${NATN[PORTS[i].nat]}${warOn(PORTS[i].nat)?" ⚔":""}</td><td>${garrison(i)}</td><td>${warOn(PORTS[i].nat)?`<button onclick="attackCity(${i})">Штурм</button><button onclick="blockade(${i})">Блокада</button>`:`<button onclick="declareWar('${PORTS[i].nat}')">Объявить войну</button>`}</td></tr>`).join("")+`</table>`;
 if(S.reign&&!S.state)h+=`<h4>👑 ${NATN[S.reign.nat]||S.reign.nat}: ${rnm(titleOf())} ${S.hero.name}</h4>${stateBlock()}`;else if(S.state)h+=`<h4>🏴 Государство «${S.state.name}»</h4><div class="hint">Вы правите независимым государством: налоги владений +30%, ваш флаг признан в портах.</div>${stateBlock()}`;
 else h+=`<h4>🏴 Независимость</h4><div class="hint">Объявите независимость и создайте своё государство. Нужны: армия силой от 40 и хотя бы одна эскадра. Прежняя держава объявит вам войну. Стоимость ${Math.round(20000*K)}.</div><div>Название: <input id="stname" type="text" value="Республика ${cap.n}" style="width:200px"></div><div>Строй: <select id="stform">${STFORMS.filter(f=>!f.y||curY()>=f.y).map(f=>`<option value="${f.id}">${rnm(f.n)} — ${rnm(f.t[0])}</option>`).join("")}</select></div><div>Флаг: ${STFL.map((f,k)=>`<button onclick="declareIndependence(${k})" style="padding:2px"><span style="display:inline-block;width:44px;height:28px;background:${f[3]==1?`linear-gradient(90deg,${f[0]} 33%,${f[1]} 33% 66%,${f[2]} 66%)`:f[3]==2?`linear-gradient(90deg,${f[0]} 30%,${f[1]} 30% 42%,${f[0]} 42%)`:`linear-gradient(180deg,${f[0]} 33%,${f[1]} 33% 66%,${f[2]} 66%)`}"></span></button>`).join("")}</div>`;
 return h}

/* ---------- ПРОИЗВОДСТВО, ГОСУДАРСТВО ---------- */
const isOwn=i=>!!(S&&S.own&&S.own[i]);
function ownSync(){if(!S||!S.own)return;for(const k in S.own)if(PORTS[k])PORTS[k].nat=S.own[k]}
{const a0=applyNats;applyNats=function(){a0();ownSync()}}
const STFL=[["#c8102e","#ffffff","#1f3f8f",0],["#1f7a3a","#ffffff","#c8102e",1],["#111111","#e8c33a","#c8102e",0],["#1f3f8f","#f2c230","#1f3f8f",2],["#ffffff","#c8102e","#ffffff",1],["#e87a1c","#ffffff","#1f7a3a",0]];
function stateApply(){if(!S||!S.state)return;NATN.YOU=S.state.name;if(!SHIPDB.YOU){const m=SHIPDB[S.state.mother]||SHIPDB.EN;SHIPDB.YOU=JSON.parse(JSON.stringify(m)).map(d=>{d.col.nat="YOU";return d});SHIPDB0.YOU=JSON.parse(JSON.stringify(SHIPDB0[S.state.mother]||SHIPDB0.EN)).map(d=>{d.col.nat="YOU";return d})}}
const FLAGL=()=>FLAGN.concat(S&&S.state?["YOU"]:[]);
function declareIndependence(f){cityState();if(!S.gov||!S.mayor||S.state)return;const el=document.getElementById("stname"),nm=((el&&el.value)||"").trim()||("Республика "+PORTS[S.mayor.port].n),K=hallK(),cost=Math.round(20000*K),cap=S.mayor.port;
 if(armyPow()<40||S.navy<1){log("Для независимости нужны: армия силой от 40 и хотя бы одна эскадра.","bad");return}
 if(S.mayor.treasury<cost&&S.gold<cost&&!SET.god){log("Не хватает денег на провозглашение независимости.","bad");return}if(!SET.god){const t=Math.min(S.mayor.treasury,cost);S.mayor.treasury-=t;S.gold-=cost-t}
 const mother=PORTS[cap].nat;const fe=document.getElementById("stform");S.state={name:nm.slice(0,40),fl:STFL[f]||STFL[0],mother,since:S.day,form:(fe&&fe.value)||"kingdom",cap:cap};S.own=S.own||{};S.own[cap]="YOU";ownCities().forEach(i=>{S.own[i]="YOU"});ownSync();stateApply();
 delete FLAGU.YOU;if(S.ship&&!S.ship.none){S.ship.natc="YOU";S.ship.col=Object.assign({},S.ship.col,{nat:"YOU"})}
 if(mother&&mother!="PI"&&!S.pw.includes(mother))S.pw.push(mother);
 log(`🏴 Провозглашено государство «${S.state.name}»! Столица — ${PORTS[cap].n}. Страна «${NATN[mother]||mother}» объявила вам войну.`,"good");render()}
function appointMgrMayor(){const i=S.port,o=S.offices[i];if(!o||o.mgr==null||!S.co){log("Нужны компания, склад и назначенный управляющий.","bad");return}if(isOwn(i)){log("Город уже принадлежит вам.","bad");return}if(PORTS[i].inland&&0)return;
 const cost=Math.round(8000*hallK());if(S.gold<cost&&!SET.god){log("Не хватает золота на подкуп совета и назначение.","bad");return}if(!SET.god)S.gold-=cost;S.own=S.own||{};S.own[i]=PORTS[i].nat;const m=S.managers.find(x=>x.id===o.mgr);
 log(`🏛 ${m?m.name:"Ваш управляющий"} назначен мэром города ${PORTS[i].n}. Город теперь принадлежит вам: налоги идут в казну компании.`,"good");render()}
const BZW=[[G.wood,60],[G.stone,60]];
const BIZ=[
{id:"sugar",k:"pl",n:"Сахарная плантация",out:G.sugar,geo:"sugar",cost:6000,w:[[G.wood,60]],o:14},
{id:"tobacco",k:"pl",n:"Табачная плантация",out:G.tobacco,geo:"tobacco",cost:6000,w:[[G.wood,60]],o:14},
{id:"coffee",k:"pl",n:"Кофейная плантация",out:G.coffee,geo:"coffee",cost:7000,w:[[G.wood,60]],o:12},
{id:"tea",k:"pl",n:"Чайная плантация",out:G.tea,geo:"tea",cost:7000,w:[[G.wood,60]],o:12},
{id:"cocoa",k:"pl",n:"Плантация какао",out:G.cocoa,geo:"cocoa",cost:6500,w:[[G.wood,60]],o:12},
{id:"cotton",k:"pl",n:"Хлопковая плантация (ситец)",out:G.cotton,geo:"cotton",cost:6000,w:[[G.wood,60]],o:14},
{id:"rice",k:"pl",n:"Рисовая плантация",out:G.rice,geo:"rice",cost:4500,w:[[G.wood,40]],o:20},
{id:"spice",k:"pl",n:"Плантация пряностей",out:G.spice,geo:"spice",cost:8000,w:[[G.wood,60]],o:10},
{id:"vine",k:"pl",n:"Виноградник",out:G.wine,geo:"wine",cost:6500,w:[[G.wood,60],[G.stone,40]],o:14},
{id:"rubber",k:"pl",n:"Каучуковая плантация",out:G.rubber,geo:"rubber",cost:9000,w:[[G.wood,60]],o:12},
{id:"wheat",k:"pl",n:"Зерновая ферма",out:G.grain,geo:"grain",cost:4000,w:[[G.wood,40]],o:24},
{id:"horse",k:"fm",n:"Конный завод",out:G.horse,geo:"horse",cost:6000,w:[[G.wood,80]],o:10},
{id:"sheep",k:"fm",n:"Овцеферма (шерсть)",out:G.wool,geo:"wool",cost:5000,w:[[G.wood,60]],o:16},
{id:"furfarm",k:"fm",n:"Звероферма (меха)",out:G.fur,geo:"fur",cost:9000,w:[[G.wood,80],[G.iron,30]],o:8,y:1860},
{id:"mill",k:"fc",n:"Суконная мануфактура",i:[[G.wool,3]],out:G.cloth,q:2,cost:8000,w:BZW},
{id:"brew",k:"fc",n:"Пивоварня",i:[[G.grain,2]],out:G.beer,q:3,cost:6000,w:BZW},
{id:"vodka",k:"fc",n:"Винокурня (водка)",i:[[G.rye,2]],out:G.vodka,q:2,cost:7000,w:BZW},
{id:"whisky",k:"fc",n:"Виски-дистиллерия",i:[[G.grain,3],[G.wood,1]],out:G.whisky,q:2,cost:8000,w:BZW},
{id:"cognac",k:"fc",n:"Коньячный завод",i:[[G.wine,3],[G.glass,1]],out:G.cognac,q:2,cost:9000,w:BZW},
{id:"champ",k:"fc",n:"Погреба шампанского",i:[[G.wine,3],[G.glass,1]],out:G.champ,q:2,cost:10000,w:BZW,y:1700},
{id:"porto",k:"fc",n:"Погреба портвейна и хереса",i:[[G.wine,2]],out:G.porto,q:2,cost:8000,w:BZW},
{id:"rum",k:"fc",n:"Ромовый завод",i:[[G.sugar,2]],out:G.rum,q:2,cost:7000,w:BZW},
{id:"gun",k:"fc",n:"Оружейная мануфактура",i:[[G.iron,2],[G.copper,1]],out:G.arms,q:2,cost:10000,w:BZW},
{id:"pow",k:"fc",n:"Пороховой завод",i:[[G.saltpeter,1],[G.wood,1]],out:G.powder,q:2,cost:9000,w:BZW},
{id:"brick",k:"fc",n:"Кирпичный завод",i:[[G.clay,2],[G.wood,1]],out:G.stone,q:3,cost:5000,w:[[G.wood,60]]},
{id:"paper",k:"fc",n:"Бумажная фабрика",i:[[G.wood,2]],out:G.paper,q:2,cost:7000,w:BZW},
{id:"pharm",k:"fc",n:"Аптекарская мануфактура",i:[[G.spice,1],[G.salt,1],[G.glass,1]],out:G.medic,q:2,cost:8000,w:BZW,y:1700},
{id:"steel",k:"fc",n:"Сталелитейный завод",i:[[G.iron,2],[G.coal,1]],out:G.steel,q:2,cost:20000,w:BZW,y:1860},
{id:"alum",k:"fc",n:"Алюминиевый завод",i:[[G.bauxite,3],[G.coal,2]],out:G.alum,q:2,cost:30000,w:BZW,y:1910},
{id:"car",k:"fc",n:"Автомобильный завод",i:[[G.steel,2],[G.rubber,1],[G.glass,1]],out:G.cars,q:1,cost:40000,w:BZW,y:1910},
{id:"elec",k:"fc",n:"Завод электроники",i:[[G.alum,1],[G.glass,1],[G.copper,1]],out:G.elec,q:2,cost:60000,w:BZW,y:1960},
{id:"glass",k:"fc",n:"Стекольный завод",i:[[G.sand,3],[G.wood,1]],out:G.glass,q:2,cost:8000,w:BZW},
{id:"furnace",k:"fc",n:"Доменная печь",i:[[G.ore,2],[G.wood,1]],out:G.iron,q:2,cost:10000,w:BZW},
{id:"m_stone",k:"mn",n:"Каменный карьер",out:G.stone,geo:"stone",cost:5000,w:[[G.wood,60]],o:20},
{id:"m_clay",k:"mn",n:"Глиняный карьер",out:G.clay,geo:"clay",cost:4500,w:[[G.wood,40]],o:22},
{id:"m_sand",k:"mn",n:"Песчаный карьер",out:G.sand,geo:"sand",cost:4000,w:[[G.wood,40]],o:24},
{id:"m_ore",k:"mn",n:"Железный рудник",out:G.ore,geo:"ore",cost:7000,w:[[G.wood,80]],o:16},
{id:"m_cu",k:"mn",n:"Медный рудник",out:G.copper,geo:"copper",cost:8000,w:[[G.wood,80]],o:12},
{id:"m_salt",k:"mn",n:"Соляная копь",out:G.salt,geo:"salt",cost:6000,w:[[G.wood,60]],o:18},
{id:"m_coal",k:"mn",n:"Угольная шахта",out:G.coal,geo:"coal",cost:9000,w:[[G.wood,80]],o:16},
{id:"m_sp",k:"mn",n:"Селитряные разработки",out:G.saltpeter,geo:"saltpeter",cost:6500,w:[[G.wood,60]],o:12},
{id:"m_bx",k:"mn",n:"Бокситовый рудник",out:G.bauxite,geo:"bauxite",cost:14000,w:[[G.wood,80]],o:12},
{id:"m_gold",k:"mn",n:"Золотой прииск",out:G.gold,geo:"gold",cost:15000,w:[[G.wood,80],[G.iron,40]],o:4},
{id:"m_silver",k:"mn",n:"Серебряный рудник",out:G.silver,geo:"silver",cost:12000,w:[[G.wood,80],[G.iron,40]],o:6},
{id:"w_arms",k:"mil",n:"Военный завод (оружие)",i:[[G.iron,2],[G.copper,1]],out:G.arms,q:3,cost:12000,w:BZW},
{id:"w_pow",k:"mil",n:"Военный завод (порох)",i:[[G.saltpeter,1],[G.wood,1]],out:G.powder,q:3,cost:11000,w:BZW},
{id:"w_ammo",k:"mil",n:"Завод боеприпасов",i:[[G.iron,1],[G.saltpeter,1],[G.copper,1]],out:G.ammo,q:3,cost:20000,w:BZW,y:1850},
{id:"w_tank",k:"mil",n:"Танковый завод",i:[[G.steel,3],[G.rubber,1],[G.copper,1]],out:G.armor,q:1,cost:60000,w:BZW,y:1916},
{id:"w_air",k:"mil",n:"Авиационный завод (боевые самолёты)",i:[[G.alum,2],[G.steel,1],[G.oil,1]],out:G.warplane,q:1,cost:90000,w:BZW,y:1935}];
const BKIND={pl:"🌱 Плантации и фермы",fm:"🐎 Животноводство",mn:"⛏ Шахты и карьеры",fc:"🏭 Заводы и мануфактуры",mil:"🛡 Военные заводы"};
const bizList=i=>{S.biz=S.biz||{};return S.biz[i]||(S.biz[i]=[])};
function bizAllowed(b,i){const y=curY();if(b.y&&y<b.y)return false;if(!goodOn(b.out))return false;if(b.i&&!b.i.every(([j])=>goodOn(j)))return false;if(b.geo){const g=GEO[b.geo];if(!g)return false;const n=PORTS[i].n;if(!(g.m.includes(n)||g.s.includes(n)))return false}return true}
function bizCost(b,lvl){const K=hallK();return Math.round(b.cost*K*Math.pow(1.7,lvl)/10)*10}
function bizGoods(b){const f=gvol();return(b.w||[]).filter(([j])=>goodOn(j)).map(([j,q])=>[j,q*f])}
function buildBiz(id){const i=S.port,o=S.offices[i],b=BIZ.find(x=>x.id==id);if(!o||!b)return;if(!bizAllowed(b,i)){log("Здесь это построить нельзя.","bad");return}
 const L=bizList(i),e=L.find(x=>x.id==id);const lvl=e?e.lvl:0;if(lvl>=5){log("Достигнут максимальный уровень.","bad");return}
 const c=bizCost(b,lvl),g=lvl?[]:bizGoods(b);if(!g.every(([j,q])=>o.stock[j].q>=q)){log("Не хватает материалов на складе для строительства.","bad");return}
 if(S.gold<c&&!SET.god){log("Не хватает золота.","bad");return}if(!SET.god)S.gold-=c;g.forEach(([j,q])=>{o.stock[j].q-=q});
 if(e)e.lvl++;else L.push({id,lvl:1,last:""});log(`🏭 ${PORTS[i].n}: ${e?"улучшено":"построено"} — ${b.n} (уровень ${e?e.lvl:1}).`,"good");sfx.coin();render()}
function bizTick(){if(!S.biz)return;const K=hallK(),f=gvol();for(const k in S.biz){const i=+k,o=S.offices[i];if(!o||!S.biz[k].length)continue;
 S.biz[k].forEach(e=>{const b=BIZ.find(x=>x.id==e.id);if(!b)return;const wage=Math.round(250*e.lvl*K),pool=()=>S.co?S.co.gold:S.gold,pay=x=>{if(S.co)S.co.gold-=x;else S.gold-=x};
  if(pool()<wage&&!SET.god){e.last="нет денег на зарплату";return}pay(wage);
  if(!b.i){const bm=((formOf()&&formOf().biz)||1)*(1+lawEff().biz)*(hasProj(i,"prison")&&b.k=="mn"?1.2:1),q=Math.round(b.o*e.lvl*f*bm),got=storeOffice(i,b.out,q,GOODS[b.out][1]*.35,GOODS[b.out][1]*1.3);e.last=got<q?"склад переполнен":"ок";e.out=got;return}
  let runs=Math.round(6*e.lvl*f*((formOf()&&formOf().biz)||1)*(1+lawEff().biz));const k2=ECON[i];
  b.i.forEach(([j,q])=>{let need=q*runs-o.stock[j].q;while(need>0&&k2[j].s>8*SC&&S.biz&&(pool()>=priceOf(i,j)||SET.god)){const p=Math.round(priceOf(i,j));pay(p);k2[j].s-=UNITS();const x=storeOffice(i,j,1,p,p*1.2);if(!x)break;need--}});
  runs=Math.min(runs,...b.i.map(([j,q])=>Math.floor(o.stock[j].q/q)));if(runs<1){e.last="нет сырья";e.out=0;return}
  let cost=0;b.i.forEach(([j,q])=>{const st=o.stock[j];cost+=st.cost*q*runs;st.q-=q*runs;if(!st.q)st.target=0});const q=b.q*runs,got=storeOffice(i,b.out,q,(cost+wage)/q,GOODS[b.out][1]*1.3);e.last=got<q?"склад переполнен":"ок";e.out=got})}}
function tabBiz(){const i=S.port,o=S.offices[i];if(!o)return `<h3>🏭 Производство</h3><div class="hint">Производство строится там, где у вас есть склад.</div>`;const L=bizList(i),y=curY();
 let h=`<h3>🏭 Производство: ${PORTS[i].n}</h3><div class="hint">Продукция раз в месяц поступает на склад. Заводы сами закупают недостающее сырьё на рынке города (оплата из казны компании или вашего кошелька) и списывают его со склада. Плантации и фермы можно строить только там, где товар исторически производят. Содержание — зарплата каждый месяц.</div>`;
 if(L.length){h+=`<table><tr><th>Предприятие</th><th>Уровень</th><th>Выпуск</th><th>Состояние</th><th></th></tr>`+L.map(e=>{const b=BIZ.find(x=>x.id==e.id);return `<tr><td>${b.n}</td><td>${e.lvl}/5</td><td>${GOODS[b.out][0]} ${e.out||0}</td><td>${e.last||"—"}</td><td>${e.lvl<5?`<button onclick="buildBiz('${e.id}')">Улучшить (${bizCost(b,e.lvl)})</button>`:"макс."}</td></tr>`}).join("")+`</table>`}
 Object.keys(BKIND).forEach(k=>{const list=BIZ.filter(b=>b.k==k&&bizAllowed(b,i)&&!L.some(e=>e.id==b.id));if(!list.length)return;h+=`<h4>${BKIND[k]}</h4><table><tr><th>Что</th><th>Сырьё → продукция</th><th>Стоимость</th><th>Материалы</th><th></th></tr>`+list.map(b=>`<tr><td>${b.n}</td><td>${b.i?b.i.map(([j,q])=>GOODS[j][0]+" "+q).join(" + ")+" → ":""}${GOODS[b.out][0]}${b.q?" "+b.q:""}</td><td>${bizCost(b,0)}</td><td>${bizGoods(b).map(([j,q])=>GOODS[j][0]+" "+q+" ("+o.stock[j].q+")").join(", ")||"—"}</td><td><button onclick="buildBiz('${b.id}')">Построить</button></td></tr>`).join("")+`</table>`});
 return h}

const compFl=()=>{if(!S||!S.co)return STFL[0];if(!S.co.fl){let h=0;for(const ch of(S.co.name||"X"))h=(h*31+ch.charCodeAt(0))>>>0;S.co.fl=STFL[h%STFL.length].slice();S.co.fl[3]=(h>>3)%3}return S.co.fl};
const taxOf=i=>(S.mayor&&S.mayor.port==i)?S.mayor.tax:((S.cd&&S.cd[i]&&S.cd[i].tax)||1);
function setCityTax(i,v){if(S.mayor&&S.mayor.port==i)S.mayor.tax=v;else cdOf(i).tax=v;render()}
function setGovTax(v){if(S.gov){S.gov.tax=v;render()}}
const GDEV=[{id:"trade",n:"Торговые пути и порты региона",cost:20000,wg:.06,inc:.05},{id:"edu",n:"Школы и университеты региона",cost:16000,wg:.05,inc:.03},{id:"med",n:"Больницы и санитария региона",cost:16000,wg:.05,inc:.03},{id:"farm",n:"Сельское хозяйство и колонизация",cost:14000,wg:.04,inc:.06}];
const govDevInc=()=>{let s=0;if(S.gov&&S.gov.dev)GDEV.forEach(d=>{s+=d.inc*(S.gov.dev[d.id]||0)});return s};
function govDev(id){const d=GDEV.find(x=>x.id==id);if(!d||!S.gov||!S.mayor)return;S.gov.dev=S.gov.dev||{};const l=S.gov.dev[id]||0;if(l>=5){log("Программа уже на максимуме.","bad");return}const c=Math.round(d.cost*hallK()*(l+1));if(!payGold(c,S.mayor.port)){log("Не хватает денег.","bad");return}S.gov.dev[id]=l+1;log(`🌍 Региональная программа «${d.n}»: уровень ${l+1}.`,"good");render()}
function taxRow(i){const t=taxOf(i);return `<div class="srow">Налоги города: <button class="${t<1?"on":""}" onclick="setCityTax(${i},.7)">низкие</button><button class="${t==1?"on":""}" onclick="setCityTax(${i},1)">обычные</button><button class="${t>1?"on":""}" onclick="setCityTax(${i},1.4)">высокие</button> <span class="hint">низкие — быстрее рост, высокие — больше денег, меньше поддержки</span></div>`}

/* ---------- ИЗМЕНЕНИЕ ИСТОРИИ ---------- */
const NATCAP={EN:"Лондон",NL:"Амстердам",ES:"Севилья",PT:"Лиссабон",FR:"Бордо",RU:"Москва",SE:"Стокгольм",DK:"Копенгаген",HA:"Гамбург",IT:"Венеция",OT:"Константинополь",AR:"Маскат",IN:"Сурат",CN:"Пекин",JP:"Нагасаки",SEA:"Аютия"};
const altS=()=>{S.alt=S.alt||{gone:{},cancel:{},ended:{},ver:0};return S.alt};
const nowK=()=>{const t=dateOf(S.day);return t.y*12+t.m-1};
const infMul=()=>S.state?.6:S.gov?1:2.5;
function altWars(L){if(!S||!S.alt)return L;const a=S.alt,g=a.gone,e=a.ended,out=[];L.forEach(w=>{let x=w;const ed=e[w.id];if(ed)x=Object.assign({},x,{ek:Math.min(w.ek,ed.k)});
 if(w.a.some(n=>g[n])||w.b.some(n=>g[n])){const na=w.a.filter(n=>!g[n]),nb=w.b.filter(n=>!g[n]);if(!na.length||(w.b.length&&!nb.length))return;x=Object.assign({},x,{a:na,b:nb})}out.push(x)});return out}
function checkAnnex(){if(!S||!S.own)return;const a=altS();for(const nat in NATCAP){if(a.gone[nat]||homeNat()==nat)continue;const cap=PORTS.findIndex(p=>p.n==NATCAP[nat]);if(cap<0||!isOwn(cap))continue;
 const ps=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&(PORTS[i].nat0==nat||PORTS[i].nat==nat));if(ps.length<3)continue;const own=ps.filter(isOwn).length;if(own/ps.length<.6)continue;
 const h=homeNat()||nat;ps.forEach(i=>{S.own[i]=isOwn(i)?S.own[i]:h});ownSync();a.gone[nat]=true;a.ver++;S.pw=(S.pw||[]).filter(x=>x!=nat);
 const msg=`Страна «${NATN[nat]||nat}» прекратила существование: вы завоевали её столицу и земли. Ход истории изменён: связанные с ней войны и события больше не произойдут.`;log("📜 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg});warsNow();AWC.day=-1}}
function cancelEvent(ix){const a=altS(),e=HIST[ix];if(!e||a.cancel[ix])return;const c=Math.round(6000*hallK()*infMul());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}a.cancel[ix]=true;log(`📜 Вы приложили влияние: событие «${e.t}» не произойдёт.`,"good");render()}
function endWar(id){const w=warsNow().list.find(x=>x.id==id);if(!w)return;const a=altS(),c=Math.round(8000*hallK()*infMul());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}a.ended[id]={k:nowK()};a.ver++;AWC.day=-1;log(`📜 Государства подписали мир по линии фронта: война «${w.n}» окончена, города не меняют хозяев.`,"good");render()}
function startWarBetween(){const a=document.getElementById("wa"),b=document.getElementById("wb");if(!a||!b||a.value==b.value){log("Выберите две разные страны.","bad");return}const c=Math.round(12000*hallK()*infMul());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}
 S.rwars=S.rwars||[];const k=nowK();S.rwars.push({id:"p"+k+a.value+b.value,n:`Война: ${NATN[a.value]} и ${NATN[b.value]} (по вашей воле)`,a:[a.value],b:[b.value],vs:"",sk:k,ek:k+24});altS().ver++;AWC.day=-1;log(`⚔ Вы разожгли войну между «${NATN[a.value]}» и «${NATN[b.value]}».`,"good");render()}
function tabHist(){const a=altS(),K=hallK(),mul=infMul(),k0=nowK();
 let h=`<h3>📜 Влияние на историю</h3><div class="hint">Вы можете менять ход событий: предотвращать исторические события, заканчивать войны миром по линии фронта и разжигать новые. Если вы захватите столицу и большую часть земель страны, она исчезнет, а связанные с ней события отменятся. Цены зависят от вашего положения: мэр ×2,5, губернатор ×1, глава государства ×0,6.</div>`;
 const gone=Object.keys(a.gone);h+=`<h4>Исчезнувшие страны</h4><div>${gone.length?gone.map(n=>NATN[n]||n).join(", "):"пока нет"}</div>`;
 h+=`<h4>Идущие войны</h4>`;const ws=warsNow().list;if(!ws.length)h+=`<div class="hint">Сейчас войн нет.</div>`;else h+=`<table><tr><th>Война</th><th>Стороны</th><th></th></tr>`+ws.map(w=>`<tr><td>${w.n}</td><td>${wsides(w)}</td><td><button onclick="endWar('${w.id}')">Мир по линии фронта (${Math.round(8000*K*mul)})</button></td></tr>`).join("")+`</table>`;
 const opts=Object.keys(NATCAP).filter(n=>!a.gone[n]).map(n=>`<option value="${n}">${NATN[n]}</option>`).join("");h+=`<h4>Разжечь войну</h4><div>${`<select id="wa">${opts}</select> против <select id="wb">${opts}</select>`} <button onclick="startWarBetween()">Начать (${Math.round(12000*K*mul)})</button></div>`;
 h+=`<h4>Ближайшие исторические события</h4><table><tr><th>Дата</th><th>Событие</th><th></th></tr>`;let n=0;for(let ix=S.hi||0;ix<HIST.length&&n<14;ix++){const e=HIST[ix];if(e.k>k0+48)break;const y=Math.floor(e.k/12),m=e.k%12+1;h+=`<tr><td>${m}.${y}</td><td>${e.t}</td><td>${a.cancel[ix]?"предотвращено":`<button onclick="cancelEvent(${ix})">Предотвратить (${Math.round(6000*K*mul)})</button>`}</td></tr>`;n++}
 h+=`</table>`+(n?"":`<div class="hint">В ближайшие 4 года событий нет.</div>`);return h}
const RUL={"EN": [[1625, "Карл I|Charles I", "король|king"], [1649, "Оливер Кромвель|Oliver Cromwell", "лорд-протектор|Lord Protector"], [1660, "Карл II|Charles II", "король|king"], [1685, "Яков II|James II", "король|king"], [1689, "Вильгельм III Оранский|William III of Orange", "король|king"], [1702, "Анна|Anne", "королева|queen"], [1714, "Георг I|George I", "король|king"], [1727, "Георг II|George II", "король|king"], [1760, "Георг III|George III", "король|king"], [1820, "Георг IV|George IV", "король|king"], [1830, "Вильгельм IV|William IV", "король|king"], [1837, "Виктория|Victoria", "королева|queen"], [1901, "Эдуард VII|Edward VII", "король|king"], [1910, "Георг V|George V", "король|king"], [1936, "Георг VI|George VI", "король|king"], [1952, "Елизавета II|Elizabeth II", "королева|queen"], [2022, "Карл III|Charles III", "король|king"]], "FR": [[1610, "Людовик XIII|Louis XIII", "король|king"], [1643, "Людовик XIV|Louis XIV", "король|king"], [1715, "Людовик XV|Louis XV", "король|king"], [1774, "Людовик XVI|Louis XVI", "король|king"], [1792, "Максимильен Робеспьер|Maximilien Robespierre", "глава Конвента|head of the Convention"], [1799, "Наполеон Бонапарт|Napoleon Bonaparte", "император|emperor"], [1814, "Людовик XVIII|Louis XVIII", "король|king"], [1824, "Карл X|Charles X", "король|king"], [1830, "Луи-Филипп|Louis-Philippe", "король|king"], [1848, "Наполеон III|Napoleon III", "император|emperor"], [1870, "Адольф Тьер|Adolphe Thiers", "президент|president"], [1879, "Жюль Греви|Jules Grévy", "президент|president"], [1899, "Эмиль Лубе|Émile Loubet", "президент|president"], [1913, "Раймон Пуанкаре|Raymond Poincaré", "президент|president"], [1932, "Альбер Лебрён|Albert Lebrun", "президент|president"], [1940, "Филипп Петен|Philippe Pétain", "глава государства|head of state"], [1944, "Шарль де Голль|Charles de Gaulle", "президент|president"], [1954, "Рене Коти|René Coty", "президент|president"], [1959, "Шарль де Голль|Charles de Gaulle", "президент|president"], [1969, "Жорж Помпиду|Georges Pompidou", "президент|president"], [1981, "Франсуа Миттеран|François Mitterrand", "президент|president"], [1995, "Жак Ширак|Jacques Chirac", "президент|president"], [2007, "Николя Саркози|Nicolas Sarkozy", "президент|president"], [2012, "Франсуа Олланд|François Hollande", "президент|president"], [2017, "Эммануэль Макрон|Emmanuel Macron", "президент|president"]], "ES": [[1621, "Филипп IV|Philip IV", "король|king"], [1665, "Карл II|Charles II", "король|king"], [1700, "Филипп V|Philip V", "король|king"], [1746, "Фердинанд VI|Ferdinand VI", "король|king"], [1759, "Карл III|Charles III", "король|king"], [1788, "Карл IV|Charles IV", "король|king"], [1808, "Жозеф Бонапарт|Joseph Bonaparte", "король|king"], [1813, "Фердинанд VII|Ferdinand VII", "король|king"], [1833, "Изабелла II|Isabella II", "королева|queen"], [1874, "Альфонсо XII|Alfonso XII", "король|king"], [1886, "Альфонсо XIII|Alfonso XIII", "король|king"], [1931, "Нисето Алькала-Самора|Niceto Alcalá-Zamora", "президент|president"], [1939, "Франсиско Франко|Francisco Franco", "каудильо|caudillo"], [1975, "Хуан Карлос I|Juan Carlos I", "король|king"], [2014, "Филипп VI|Felipe VI", "король|king"]], "PT": [[1640, "Иоанн IV|John IV", "король|king"], [1656, "Афонсу VI|Afonso VI", "король|king"], [1683, "Педру II|Peter II", "король|king"], [1706, "Жуан V|John V", "король|king"], [1750, "Жозе I|Joseph I", "король|king"], [1777, "Мария I|Maria I", "королева|queen"], [1816, "Жуан VI|John VI", "король|king"], [1834, "Мария II|Maria II", "королева|queen"], [1861, "Луиш I|Luís I", "король|king"], [1889, "Карлуш I|Carlos I", "король|king"], [1908, "Мануэл II|Manuel II", "король|king"], [1910, "Теофилу Брага|Teófilo Braga", "президент|president"], [1926, "Оскар Кармона|Óscar Carmona", "президент|president"], [1951, "Франсишку Лопеш|Craveiro Lopes", "президент|president"], [1958, "Америку Томас|Américo Tomás", "президент|president"], [1974, "Антониу ди Спинола|António de Spínola", "президент|president"], [1976, "Рамалью Эанеш|Ramalho Eanes", "президент|president"], [1986, "Мариу Суариш|Mário Soares", "президент|president"], [1996, "Жорже Сампайю|Jorge Sampaio", "президент|president"], [2006, "Анибал Каваку Силва|Aníbal Cavaco Silva", "президент|president"], [2016, "Марселу Ребелу ди Соза|Marcelo Rebelo de Sousa", "президент|president"]], "NL": [[1625, "Фредерик Хендрик|Frederick Henry", "статхаудер|stadtholder"], [1647, "Вильгельм II|William II", "статхаудер|stadtholder"], [1653, "Ян де Витт|Johan de Witt", "великий пенсионарий|Grand Pensionary"], [1672, "Вильгельм III|William III", "статхаудер|stadtholder"], [1747, "Вильгельм IV|William IV", "статхаудер|stadtholder"], [1751, "Вильгельм V|William V", "статхаудер|stadtholder"], [1806, "Луи Бонапарт|Louis Bonaparte", "король|king"], [1815, "Виллем I|William I", "король|king"], [1840, "Виллем II|William II", "король|king"], [1849, "Виллем III|William III", "король|king"], [1890, "Вильгельмина|Wilhelmina", "королева|queen"], [1948, "Юлиана|Juliana", "королева|queen"], [1980, "Беатрикс|Beatrix", "королева|queen"], [2013, "Виллем-Александер|Willem-Alexander", "король|king"]], "RU": [[1613, "Михаил Романов|Michael Romanov", "царь|tsar"], [1645, "Алексей Михайлович|Alexis Mikhailovich", "царь|tsar"], [1676, "Фёдор III|Feodor III", "царь|tsar"], [1682, "Пётр I|Peter I", "царь, император|tsar, emperor"], [1725, "Екатерина I|Catherine I", "императрица|empress"], [1727, "Пётр II|Peter II", "император|emperor"], [1730, "Анна Иоанновна|Anna Ioannovna", "императрица|empress"], [1741, "Елизавета Петровна|Elizabeth Petrovna", "императрица|empress"], [1762, "Екатерина II|Catherine II", "императрица|empress"], [1796, "Павел I|Paul I", "император|emperor"], [1801, "Александр I|Alexander I", "император|emperor"], [1825, "Николай I|Nicholas I", "император|emperor"], [1855, "Александр II|Alexander II", "император|emperor"], [1881, "Александр III|Alexander III", "император|emperor"], [1894, "Николай II|Nicholas II", "император|emperor"], [1917, "Владимир Ленин|Vladimir Lenin", "председатель СНК|head of government"], [1924, "Иосиф Сталин|Joseph Stalin", "генеральный секретарь|general secretary"], [1953, "Никита Хрущёв|Nikita Khrushchev", "первый секретарь|first secretary"], [1964, "Леонид Брежнев|Leonid Brezhnev", "генеральный секретарь|general secretary"], [1985, "Михаил Горбачёв|Mikhail Gorbachev", "генеральный секретарь|general secretary"], [1991, "Борис Ельцин|Boris Yeltsin", "президент|president"], [2000, "Владимир Путин|Vladimir Putin", "президент|president"]], "SE": [[1632, "Кристина|Christina", "королева|queen"], [1654, "Карл X Густав|Charles X Gustav", "король|king"], [1660, "Карл XI|Charles XI", "король|king"], [1697, "Карл XII|Charles XII", "король|king"], [1718, "Ульрика Элеонора|Ulrika Eleonora", "королева|queen"], [1720, "Фредрик I|Frederick I", "король|king"], [1751, "Адольф Фредрик|Adolf Frederick", "король|king"], [1771, "Густав III|Gustav III", "король|king"], [1792, "Густав IV Адольф|Gustav IV Adolf", "король|king"], [1809, "Карл XIII|Charles XIII", "король|king"], [1818, "Карл XIV Юхан|Charles XIV John", "король|king"], [1844, "Оскар I|Oscar I", "король|king"], [1859, "Карл XV|Charles XV", "король|king"], [1872, "Оскар II|Oscar II", "король|king"], [1907, "Густав V|Gustaf V", "король|king"], [1950, "Густав VI Адольф|Gustaf VI Adolf", "король|king"], [1973, "Карл XVI Густав|Carl XVI Gustaf", "король|king"]], "DK": [[1588, "Кристиан IV|Christian IV", "король|king"], [1648, "Фредерик III|Frederick III", "король|king"], [1670, "Кристиан V|Christian V", "король|king"], [1699, "Фредерик IV|Frederick IV", "король|king"], [1730, "Кристиан VI|Christian VI", "король|king"], [1746, "Фредерик V|Frederick V", "король|king"], [1766, "Кристиан VII|Christian VII", "король|king"], [1808, "Фредерик VI|Frederick VI", "король|king"], [1839, "Кристиан VIII|Christian VIII", "король|king"], [1848, "Фредерик VII|Frederick VII", "король|king"], [1863, "Кристиан IX|Christian IX", "король|king"], [1906, "Фредерик VIII|Frederick VIII", "король|king"], [1912, "Кристиан X|Christian X", "король|king"], [1947, "Фредерик IX|Frederick IX", "король|king"], [1972, "Маргрете II|Margrethe II", "королева|queen"], [2024, "Фредерик X|Frederik X", "король|king"]], "HA": [[1637, "Фердинанд III|Ferdinand III", "император|emperor"], [1657, "Леопольд I|Leopold I", "император|emperor"], [1705, "Иосиф I|Joseph I", "император|emperor"], [1711, "Карл VI|Charles VI", "император|emperor"], [1740, "Мария Терезия|Maria Theresa", "императрица|empress"], [1780, "Иосиф II|Joseph II", "император|emperor"], [1790, "Леопольд II|Leopold II", "император|emperor"], [1792, "Франц II|Francis II", "император|emperor"], [1848, "Франц Иосиф I|Francis Joseph I", "император|emperor"], [1871, "Вильгельм I|William I", "кайзер|kaiser"], [1888, "Вильгельм II|William II", "кайзер|kaiser"], [1919, "Фридрих Эберт|Friedrich Ebert", "президент|president"], [1925, "Пауль фон Гинденбург|Paul von Hindenburg", "президент|president"], [1934, "Адольф Гитлер|Adolf Hitler", "фюрер|Führer"], [1949, "Конрад Аденауэр|Konrad Adenauer", "канцлер|chancellor"], [1963, "Людвиг Эрхард|Ludwig Erhard", "канцлер|chancellor"], [1969, "Вилли Брандт|Willy Brandt", "канцлер|chancellor"], [1982, "Гельмут Коль|Helmut Kohl", "канцлер|chancellor"], [1998, "Герхард Шрёдер|Gerhard Schröder", "канцлер|chancellor"], [2005, "Ангела Меркель|Angela Merkel", "канцлер|chancellor"], [2021, "Олаф Шольц|Olaf Scholz", "канцлер|chancellor"], [2025, "Фридрих Мерц|Friedrich Merz", "канцлер|chancellor"]], "IT": [[1640, "Франческо Эриццо|Francesco Erizzo", "дож Венеции|Doge of Venice"], [1797, "Наполеон Бонапарт|Napoleon Bonaparte", "король Италии|king of Italy"], [1815, "Франц I Австрийский|Francis I of Austria", "император|emperor"], [1861, "Виктор Эммануил II|Victor Emmanuel II", "король|king"], [1878, "Умберто I|Umberto I", "король|king"], [1900, "Виктор Эммануил III|Victor Emmanuel III", "король|king"], [1922, "Бенито Муссолини|Benito Mussolini", "дуче|Duce"], [1946, "Энрико Де Никола|Enrico De Nicola", "президент|president"], [1948, "Луиджи Эйнауди|Luigi Einaudi", "президент|president"], [1964, "Джузеппе Сарагат|Giuseppe Saragat", "президент|president"], [1978, "Сандро Пертини|Sandro Pertini", "президент|president"], [1992, "Оскар Луиджи Скальфаро|Oscar Luigi Scalfaro", "президент|president"], [2006, "Джорджо Наполитано|Giorgio Napolitano", "президент|president"], [2015, "Серджо Маттарелла|Sergio Mattarella", "президент|president"]], "OT": [[1623, "Мурад IV|Murad IV", "султан|sultan"], [1640, "Ибрагим I|Ibrahim I", "султан|sultan"], [1648, "Мехмед IV|Mehmed IV", "султан|sultan"], [1687, "Сулейман II|Suleiman II", "султан|sultan"], [1703, "Ахмед III|Ahmed III", "султан|sultan"], [1730, "Махмуд I|Mahmud I", "султан|sultan"], [1757, "Мустафа III|Mustafa III", "султан|sultan"], [1774, "Абдул-Хамид I|Abdulhamid I", "султан|sultan"], [1789, "Селим III|Selim III", "султан|sultan"], [1808, "Махмуд II|Mahmud II", "султан|sultan"], [1839, "Абдул-Меджид I|Abdulmejid I", "султан|sultan"], [1861, "Абдул-Азиз|Abdulaziz", "султан|sultan"], [1876, "Абдул-Хамид II|Abdulhamid II", "султан|sultan"], [1909, "Мехмед V|Mehmed V", "султан|sultan"], [1918, "Мехмед VI|Mehmed VI", "султан|sultan"], [1923, "Мустафа Кемаль Ататюрк|Mustafa Kemal Atatürk", "президент|president"], [1938, "Исмет Инёню|İsmet İnönü", "президент|president"], [1950, "Джелял Баяр|Celâl Bayar", "президент|president"], [1993, "Сулейман Демирель|Süleyman Demirel", "президент|president"], [2014, "Реджеп Тайип Эрдоган|Recep Tayyip Erdoğan", "президент|president"]], "AR": [[1629, "Сефи I|Safi", "шах|shah"], [1642, "Аббас II|Abbas II", "шах|shah"], [1666, "Сулейман I|Suleiman I", "шах|shah"], [1694, "Султан Хусейн|Sultan Husayn", "шах|shah"], [1736, "Надир-шах|Nader Shah", "шах|shah"], [1796, "Ага Мохаммад-хан|Agha Mohammad Khan", "шах|shah"], [1797, "Фетх Али-шах|Fath-Ali Shah", "шах|shah"], [1848, "Насер ад-Дин-шах|Naser al-Din Shah", "шах|shah"], [1896, "Музаффар ад-Дин-шах|Mozaffar ad-Din Shah", "шах|shah"], [1925, "Реза-шах Пехлеви|Reza Shah Pahlavi", "шах|shah"], [1941, "Мохаммед Реза Пехлеви|Mohammad Reza Pahlavi", "шах|shah"], [1979, "Рухолла Хомейни|Ruhollah Khomeini", "верховный лидер|Supreme Leader"], [1989, "Али Хаменеи|Ali Khamenei", "верховный лидер|Supreme Leader"]], "IN": [[1628, "Шах-Джахан|Shah Jahan", "падишах|padishah"], [1658, "Аурангзеб|Aurangzeb", "падишах|padishah"], [1707, "Бахадур-шах I|Bahadur Shah I", "падишах|padishah"], [1719, "Мухаммад-шах|Muhammad Shah", "падишах|padishah"], [1748, "Ахмад-шах Бахадур|Ahmad Shah Bahadur", "падишах|padishah"], [1806, "Акбар II|Akbar II", "падишах|padishah"], [1837, "Бахадур-шах II|Bahadur Shah II", "падишах|padishah"], [1858, "Виктория|Victoria", "императрица Индии|Empress of India"], [1947, "Джавахарлал Неру|Jawaharlal Nehru", "премьер-министр|prime minister"], [1966, "Индира Ганди|Indira Gandhi", "премьер-министр|prime minister"], [1984, "Раджив Ганди|Rajiv Gandhi", "премьер-министр|prime minister"], [2014, "Нарендра Моди|Narendra Modi", "премьер-министр|prime minister"]], "CN": [[1627, "Чунчжэнь|Chongzhen", "император|emperor"], [1644, "Шуньчжи|Shunzhi", "император|emperor"], [1662, "Канси|Kangxi", "император|emperor"], [1722, "Юнчжэн|Yongzheng", "император|emperor"], [1735, "Цяньлун|Qianlong", "император|emperor"], [1796, "Цзяцин|Jiaqing", "император|emperor"], [1820, "Даогуан|Daoguang", "император|emperor"], [1850, "Сяньфэн|Xianfeng", "император|emperor"], [1861, "Тунчжи|Tongzhi", "император|emperor"], [1875, "Гуансюй|Guangxu", "император|emperor"], [1908, "Пуи|Puyi", "император|emperor"], [1912, "Юань Шикай|Yuan Shikai", "президент|president"], [1928, "Чан Кайши|Chiang Kai-shek", "глава правительства|head of government"], [1949, "Мао Цзэдун|Mao Zedong", "председатель|chairman"], [1978, "Дэн Сяопин|Deng Xiaoping", "руководитель|paramount leader"], [1989, "Цзян Цзэминь|Jiang Zemin", "президент|president"], [2003, "Ху Цзиньтао|Hu Jintao", "президент|president"], [2013, "Си Цзиньпин|Xi Jinping", "президент|president"]], "JP": [[1623, "Токугава Иэмицу|Tokugawa Iemitsu", "сёгун|shogun"], [1651, "Токугава Иэцуна|Tokugawa Ietsuna", "сёгун|shogun"], [1680, "Токугава Цунаёси|Tokugawa Tsunayoshi", "сёгун|shogun"], [1716, "Токугава Ёсимунэ|Tokugawa Yoshimune", "сёгун|shogun"], [1760, "Токугава Иэхару|Tokugawa Ieharu", "сёгун|shogun"], [1787, "Токугава Иэнари|Tokugawa Ienari", "сёгун|shogun"], [1837, "Токугава Иэёси|Tokugawa Ieyoshi", "сёгун|shogun"], [1858, "Токугава Иэмоти|Tokugawa Iemochi", "сёгун|shogun"], [1867, "Мэйдзи|Meiji", "император|emperor"], [1912, "Тайсё|Taishō", "император|emperor"], [1926, "Хирохито|Hirohito", "император|emperor"], [1989, "Акихито|Akihito", "император|emperor"], [2019, "Нарухито|Naruhito", "император|emperor"]], "SEA": [[1640, "Прасат Тхонг|Prasat Thong", "король Аютии|King of Ayutthaya"], [1688, "Пхетрача|Phetracha", "король Аютии|King of Ayutthaya"], [1767, "Таксин|Taksin", "король|king"], [1782, "Рама I|Rama I", "король Сиама|King of Siam"], [1809, "Рама II|Rama II", "король Сиама|King of Siam"], [1851, "Монгкут (Рама IV)|Mongkut (Rama IV)", "король Сиама|King of Siam"], [1868, "Чулалонгкорн (Рама V)|Chulalongkorn (Rama V)", "король Сиама|King of Siam"], [1910, "Ваджиравут (Рама VI)|Vajiravudh (Rama VI)", "король Сиама|King of Siam"], [1946, "Пхумипон (Рама IX)|Bhumibol (Rama IX)", "король Таиланда|King of Thailand"], [2016, "Вачиралонгкорн (Рама X)|Vajiralongkorn (Rama X)", "король Таиланда|King of Thailand"]], "US": [[1789, "Джордж Вашингтон|George Washington", "президент|president"], [1797, "Джон Адамс|John Adams", "президент|president"], [1801, "Томас Джефферсон|Thomas Jefferson", "президент|president"], [1809, "Джеймс Мэдисон|James Madison", "президент|president"], [1817, "Джеймс Монро|James Monroe", "президент|president"], [1829, "Эндрю Джексон|Andrew Jackson", "президент|president"], [1845, "Джеймс Полк|James Polk", "президент|president"], [1861, "Авраам Линкольн|Abraham Lincoln", "президент|president"], [1869, "Улисс Грант|Ulysses Grant", "президент|president"], [1881, "Джеймс Гарфилд|James Garfield", "президент|president"], [1897, "Уильям Маккинли|William McKinley", "президент|president"], [1901, "Теодор Рузвельт|Theodore Roosevelt", "президент|president"], [1913, "Вудро Вильсон|Woodrow Wilson", "президент|president"], [1933, "Франклин Рузвельт|Franklin Roosevelt", "президент|president"], [1945, "Гарри Трумэн|Harry Truman", "президент|president"], [1953, "Дуайт Эйзенхауэр|Dwight Eisenhower", "президент|president"], [1961, "Джон Кеннеди|John F. Kennedy", "президент|president"], [1969, "Ричард Никсон|Richard Nixon", "президент|president"], [1981, "Рональд Рейган|Ronald Reagan", "президент|president"], [1993, "Билл Клинтон|Bill Clinton", "президент|president"], [2001, "Джордж Буш-младший|George W. Bush", "президент|president"], [2009, "Барак Обама|Barack Obama", "президент|president"], [2017, "Дональд Трамп|Donald Trump", "президент|president"], [2021, "Джо Байден|Joe Biden", "президент|president"], [2025, "Дональд Трамп|Donald Trump", "президент|president"]], "BR": [[1822, "Педру I|Pedro I", "император|emperor"], [1831, "Педру II|Pedro II", "император|emperor"], [1889, "Деодору да Фонсека|Deodoro da Fonseca", "президент|president"], [1930, "Жетулиу Варгас|Getúlio Vargas", "президент|president"], [1956, "Жуселину Кубичек|Juscelino Kubitschek", "президент|president"], [1964, "Умберту Кастелу Бранку|Castelo Branco", "президент|president"], [1985, "Жозе Сарни|José Sarney", "президент|president"], [1995, "Фернанду Энрики Кардозу|Fernando Henrique Cardoso", "президент|president"], [2003, "Луис Иньясиу Лула да Силва|Lula da Silva", "президент|president"], [2019, "Жаир Болсонару|Jair Bolsonaro", "президент|president"], [2023, "Луис Иньясиу Лула да Силва|Lula da Silva", "президент|president"]], "LA": [[1810, "Симон Боливар|Simón Bolívar", "освободитель|Liberator"], [1850, "Президент республики|President of the republic", "президент|president"]]};
const rnm=s=>{const a=String(s).split("|");return(typeof LANG!="undefined"&&LANG=="en"&&a[1])?a[1]:a[0]};
const STRONG=["RU","EN","FR","ES","OT","CN","US","HA"];
function rulerOf(nat){if(S&&S.reign&&S.reign.nat==nat)return{you:true,name:S.hero.name+"|"+S.hero.name,title:titleOf(),start:0,next:null};const L=RUL[nat];if(!L)return null;const y=curY();let r=null,nx=null;for(let k=0;k<L.length;k++){if(L[k][0]<=y){r=L[k];nx=L[k+1]||null}}if(!r)return null;const d=S.alt&&S.alt.dead&&S.alt.dead[nat];
 if(d&&d.k0==r[0]){if(y<d.until)return{name:"Регентский совет|Regency council",title:"регент|regent",start:r[0],next:null,dead:true};return{name:"Наследник престола|Heir to the throne",title:"правитель|ruler",start:r[0],next:null}}
 return{name:r[1],title:r[2],start:r[0],next:nx?nx[0]:null}}
function asnChance(nat){const a=S.asn||{lvl:0},hunt=(S.alt&&S.alt.hunt&&S.alt.hunt[nat])||0;return Math.max(.12,Math.min(.9,(STRONG.includes(nat)?.45:.6)+a.lvl*.05+(window.__asnMoney?window.__asnMoney():0)-hunt*.1))}
const asnCost=nat=>Math.round(25000*hallK()*(STRONG.includes(nat)?1.6:1)*(1-.06*((S.asn||{}).lvl||0)));
function orderKill(nat){const a=altS();S.asn=S.asn||{kills:0,spent:0,lvl:0};const r=rulerOf(nat);if(!r||r.dead){log("Сейчас убивать некого.","bad");return}const c=asnCost(nat);if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег на заказ.","bad");return}
 const ch=asnChance(nat),y=curY();S.asn.spent+=c;S.asn.lvl=Math.min(5,Math.floor(S.asn.spent/(40000*hallK())));
 if(Math.random()<ch){S.asn.kills++;a.dead=a.dead||{};a.dead[nat]={k0:r.start,until:Math.min(r.next||y+8,y+6),name:r.name};a.smut=a.smut||{};a.smut[nat]=nowK()+18;let ended=0;warsNow().list.forEach(w=>{if((w.a.includes(nat)||w.b.includes(nat))&&Math.random()<.6){a.ended[w.id]={k:nowK()};ended++}});a.ver++;AWC.day=-1;
  const msg=`Ассасины убили: ${rnm(r.title)} ${rnm(r.name)} (${NATN[nat]||nat}). В стране смута, правит регентский совет${ended?`; прекращено войн: ${ended}`:""}.`;log("🗡 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
 else log(`🗡 Покушение на правителя страны «${NATN[nat]||nat}» провалилось (шанс был ${Math.round(ch*100)}%). Деньги потеряны, других последствий нет.`,"bad")
 render()}
function asnTick(){const a=S.alt;if(!a||!a.smut)return;const k=nowK();for(const n in a.smut){if(k<a.smut[n])PORTS.forEach((p,i)=>{if(p.nat==n&&!p.off&&!isOwn(i))p.wealth=Math.max(5,p.wealth-.4)})}}
function tabAsn(){const a=S.asn||(S.asn={kills:0,spent:0,lvl:0});let h=`<h3>🗡 Братство ассасинов</h3><div class="hint">Орден хашашинов (низаритов) основал Хасан ибн Саббах около 1090 года. В этой истории его крепости Аламут и Масиаф уцелели и существуют всегда. Братство исполняет заказы на убийство правителей — королей, царей, императоров, шахов, президентов. Доверие братства: ${a.lvl}/5, убийств: ${a.kills}. Чем выше доверие, тем дешевле и надёжнее заказы. Провал стоит только денег: никаких последствий.</div><table><tr><th>Страна</th><th>Правитель</th><th>Шанс</th><th>Цена</th><th></th></tr>`;
 Object.keys(RUL).forEach(n=>{const g=S.alt&&S.alt.gone&&S.alt.gone[n];if(g||homeNat()==n||n=="YOU")return;if(!PORTS.some(p=>!p.off&&p.nat==n))return;const r=rulerOf(n);if(!r)return;
  h+=`<tr><td>${NATN[n]||n}</td><td>${rnm(r.title)} ${rnm(r.name)}</td><td>${Math.round(asnChance(n)*100)}%</td><td>${asnCost(n)}</td><td>${r.you?"—":r.dead?(S.gov?`<button onclick="takeThrone('${n}')">Занять трон</button>`:"смута"):`<button onclick="orderKill('${n}')">Заказать</button>`}</td></tr>`});
 return h+`</table>`+asnOfficials()}

/* ---------- ПОЛИТИКА: СТРОИ, ДОЛЖНОСТИ, ИИ-СТРАНЫ ---------- */
const STFORMS=[
{id:"kingdom",n:"Королевство|Kingdom",t:["король|king","королева|queen"],inc:1.1,up:.9,atk:0,wg:0},
{id:"empire",n:"Империя|Empire",t:["император|emperor","императрица|empress"],inc:1.05,up:1.1,atk:.08,wg:0},
{id:"republic",n:"Республика|Republic",t:["президент|president","президент|president"],inc:1.2,up:1,atk:0,wg:0},
{id:"sultanate",n:"Султанат|Sultanate",t:["султан|sultan","султанша|sultana"],inc:1.1,up:1,atk:.03,wg:0},
{id:"tsardom",n:"Царство|Tsardom",t:["царь|tsar","царица|tsarina"],inc:1.05,up:.95,atk:.04,wg:0},
{id:"theocracy",n:"Теократия|Theocracy",t:["верховный жрец|high priest","верховная жрица|high priestess"],inc:1,up:1,atk:0,wg:.1},
{id:"junta",n:"Военная диктатура|Military dictatorship",t:["диктатор|dictator","диктатор|dictator"],inc:.95,up:.85,atk:.1,wg:0},
{id:"conmon",n:"Конституционная монархия|Constitutional monarchy",t:["король|king","королева|queen"],inc:1.12,up:.95,atk:0,wg:.03,ap:5,y:1688},
{id:"democracy",n:"Демократия|Democracy",t:["премьер-министр|prime minister","премьер-министр|prime minister"],inc:1.15,up:1.05,atk:-.02,wg:.05,ap:10,y:1776},
{id:"federation",n:"Федерация|Federation",t:["канцлер|chancellor","канцлер|chancellor"],inc:1.12,up:1,atk:0,wg:.05,ap:3,y:1776},
{id:"socialism",n:"Социализм|Socialism",t:["председатель|chairman","председатель|chairman"],inc:.95,up:1,atk:0,wg:.15,ap:8,y:1848},
{id:"communism",n:"Коммунизм|Communism",t:["генеральный секретарь|general secretary","генеральный секретарь|general secretary"],inc:.9,up:.85,atk:.06,wg:.1,ap:-3,biz:1.25,y:1848},
{id:"fascism",n:"Фашизм|Fascism",t:["вождь|leader","вождь|leader"],inc:1,up:.8,atk:.12,wg:0,ap:-5,y:1919},
{id:"oligarchy",n:"Олигархия|Oligarchy",t:["глава совета|head of the council","глава совета|head of the council"],inc:1.25,up:1,atk:0,wg:0,ap:-8},
{id:"caliphate",n:"Халифат|Caliphate",t:["халиф|caliph","халиф|caliph"],inc:1.05,up:1,atk:.06,wg:.05,ap:2},
{id:"tribal",n:"Племенной союз|Tribal confederation",t:["вождь|chieftain","вождь|chieftain"],inc:.9,up:.7,atk:.05,wg:0,ap:0}];
const formOf=()=>{const o=S&&(S.state||S.reign);return o?STFORMS.find(f=>f.id==o.form)||STFORMS[0]:null};
const formInc=()=>{const f=formOf();return(f?f.inc:1)*(1+lawEff().inc)},formUp=()=>{const f=formOf();return(f?f.up:1)*(1+lawEff().up)},formAtk=()=>{const f=formOf();return(f?f.atk:0)+lawEff().atk};
const titleOf=()=>{const f=formOf();return f?f.t[S.hero&&S.hero.gender=="f"?1:0]:""};
function setForm(id){const o=S.state||S.reign;if(!o)return;const c=Math.round(10000*hallK());if(o.form==id)return;if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}o.form=id;const f=formOf();log(`🏛 Политический строй изменён: ${rnm(f.n)}. Ваш титул — ${rnm(titleOf())}.`,"good");render()}
function stateBlock(){const o=S.state||S.reign;if(!o)return"";const f=formOf();return `<div>Строй: <b>${rnm(f.n)}</b> · ваш титул: <b>${rnm(titleOf())} ${S.hero.name}</b>${f.inc!=1?` · доходы ×${f.inc}`:""}${f.up!=1?` · содержание армии ×${f.up}`:""}${f.atk?` · штурм +${Math.round(f.atk*100)}%`:""}${f.wg?" · рост городов +"+f.wg:""}${f.ap?` · поддержка ${f.ap>0?"+":""}${f.ap}`:""}${f.biz?` · производство ×${f.biz}`:""}</div><div class="srow">Реформа строя (${Math.round(10000*hallK())}): ${STFORMS.filter(x=>!x.y||curY()>=x.y).map(x=>`<button class="${x.id==o.form?"on":""}" onclick="setForm('${x.id}')">${rnm(x.n)}</button>`).join("")}</div>`}
const hh=a=>{let h=2166136261;for(const c of String(a))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
const POOLS={W:{f:["Джон|John","Томас|Thomas","Пьер|Pierre","Хуан|Juan","Жуан|João","Ян|Jan","Карл|Carl","Хендрик|Hendrik","Лоренцо|Lorenzo","Хайнрих|Heinrich","Эрик|Eric","Уильям|William"],l:["Смит|Smith","Дюваль|Duval","Гарсия|García","Сильва|Silva","ван Дейк|van Dijk","Росси|Rossi","Шмидт|Schmidt","Андерссон|Andersson","Грей|Grey","Бонне|Bonnet"]},
RU:{f:["Иван|Ivan","Пётр|Peter","Фёдор|Fyodor","Василий|Vasily","Алексей|Alexei","Михаил|Mikhail"],l:["Воронцов|Vorontsov","Шереметев|Sheremetev","Голицын|Golitsyn","Строганов|Stroganov","Орлов|Orlov","Румянцев|Rumyantsev"]},
AR:{f:["Али|Ali","Мехмет|Mehmet","Ахмед|Ahmed","Хасан|Hasan","Мустафа|Mustafa","Омар|Omar"],l:["паша|Pasha","бей|Bey","ибн Саид|ibn Said","аль-Хусейн|al-Husayn","Караман|Karaman"]},
IN:{f:["Рамчандра|Ramchandra","Мирза|Mirza","Раджа|Raja","Нараян|Narayan","Хайдар|Haidar"],l:["Рао|Rao","Сингх|Singh","Хан|Khan","Наяк|Nayak"]},
CN:{f:["Ван|Wang","Ли|Li","Чжан|Zhang","Лю|Liu","Чэнь|Chen"],l:["Вэйминь|Weimin","Цзюньси|Junxi","Минчжэнь|Mingzhen","Юнцин|Yongqing"]},
JP:{f:["Хосокава|Hosokawa","Мацудайра|Matsudaira","Токугава|Tokugawa","Икэда|Ikeda","Сакаи|Sakai"],l:["Тадаоки|Tadaoki","Нобуцуна|Nobutsuna","Масаюки|Masayuki","Ёсинао|Yoshinao"]}};
const poolOf=n=>n=="RU"?POOLS.RU:(n=="OT"||n=="AR"||n=="SEA")?POOLS.AR:n=="IN"?POOLS.IN:n=="CN"?POOLS.CN:n=="JP"?POOLS.JP:POOLS.W;
const MTITLE={RU:"воевода|voivode",OT:"бей|bey",CN:"магистрат|magistrate",JP:"дайкан|magistrate",IN:"навваб|nawab",AR:"эмир|emir",NL:"бургомистр|burgomaster",ES:"коррехидор|corregidor",PT:"коррехидор|corregidor",EN:"мэр|mayor",FR:"мэр|mayor"};
const GTITLE={RU:"наместник|viceroy",EN:"губернатор|governor",ES:"вице-король|viceroy",PT:"вице-король|viceroy",OT:"паша|pasha",CN:"наместник|viceroy",IN:"субадар|subahdar",NL:"генерал-губернатор|governor-general",FR:"губернатор|governor"};
function npcName(nat,key,era){const P=poolOf(nat),h=hh(key+"|"+era);return P.f[h%P.f.length].split("|").map((x,k)=>x+" "+P.l[(h>>>5)%P.l.length].split("|")[k]).join("|")}
function mayorOf(i){const p=PORTS[i],y=curY(),d=S.alt&&S.alt.dm&&S.alt.dm[i];if(S.mayor&&S.mayor.port==i)return{you:true,name:S.hero.name+"|"+S.hero.name,title:MTITLE[p.nat]||"мэр|mayor"};
 if(d&&y<d.until)return{dead:true,name:"Исполняющий обязанности|Acting official",title:MTITLE[p.nat]||"мэр|mayor"};return{name:npcName(p.nat,"m"+i,Math.floor(y/12)),title:MTITLE[p.nat]||"мэр|mayor"}}
function govKeyOf(nat,r){return nat+"|"+r}
function govOf(nat,r){const y=curY(),key=govKeyOf(nat,r),d=S.alt&&S.alt.dg&&S.alt.dg[key];if(S.gov&&S.gov.reg==r&&PORTS.some((p,i)=>p.nat==nat&&p.r==r&&isOwn(i)))return{you:true,name:S.hero.name+"|"+S.hero.name,title:GTITLE[nat]||"губернатор|governor"};
 if(d&&y<d.until)return{dead:true,name:"Исполняющий обязанности|Acting official",title:GTITLE[nat]||"губернатор|governor"};return{name:npcName(nat,"g"+key,Math.floor(y/15)),title:GTITLE[nat]||"губернатор|governor"}}
function orderOfficial(kind,key){const a=altS();S.asn=S.asn||{kills:0,spent:0,lvl:0};const lv=S.asn.lvl,base=kind=="m"?.68:.55;let nat,c;if(kind=="m"){nat=PORTS[key].nat;c=Math.round(5000*hallK()*(1-.06*lv))}else{nat=key.split("|")[0];c=Math.round(15000*hallK()*(1-.06*lv))}
 if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег на заказ.","bad");return}S.asn.spent+=c;S.asn.lvl=Math.min(5,Math.floor(S.asn.spent/(40000*hallK())));const ch=Math.min(.9,base+lv*.05+(window.__asnMoney?window.__asnMoney():0)),y=curY();
 if(Math.random()<ch){S.asn.kills++;if(kind=="m"){a.dm=a.dm||{};a.dm[key]={until:y+4};PORTS[key].wealth=Math.max(5,PORTS[key].wealth-3);log(`🗡 Ассасины убили мэра города ${PORTS[key].n}. Пост свободен: занять его можно только через выборы.`,"good")}
  else{a.dg=a.dg||{};a.dg[key]={until:y+5};const r=key.split("|")[1];PORTS.forEach(p=>{if(p.nat==nat&&p.r==r&&!p.off)p.wealth=Math.max(5,p.wealth-2)});log(`🗡 Ассасины убили губернатора региона «${REG[r].n}» (${NATN[nat]}). Пост свободен: его можно занять.`,"good")}}
 else log(`🗡 Покушение провалилось (шанс был ${Math.round(ch*100)}%). Деньги потеряны, других последствий нет.`,"bad");render()}
function takeMayor(i){log("Мэром можно стать только через выборы.","bad");return;if(S.mayor){log("Вы уже мэр.","bad");return}if(!S.offices[i]||!S.co){log("Чтобы занять пост, нужны ваши представительство (компания) и склад в этом городе.","bad");return}const d=S.alt&&S.alt.dm&&S.alt.dm[i];if(!d||curY()>=d.until){log("Пост занят.","bad");return}
 S.mayor={port:i,since:S.day,treasury:0,tax:1,term:S.day+4*365,appr:60};S.own=S.own||{};S.own[i]=PORTS[i].nat;delete S.alt.dm[i];log(`🏛 Вы заняли место убитого мэра города ${PORTS[i].n}: город теперь принадлежит вам.`,"good");render()}
function takeGov(key){if(!S.mayor||S.gov){log(S.gov?"Вы уже губернатор.":"Сначала станьте мэром.","bad");return}const d=S.alt&&S.alt.dg&&S.alt.dg[key];if(!d||curY()>=d.until){log("Пост занят.","bad");return}const[nat,r]=key.split("|");
 S.gov={reg:r,since:S.day};S.own=S.own||{};PORTS.forEach((p,i)=>{if(p.nat==nat&&p.r==r&&!p.off&&!p.pirate)S.own[i]=p.nat});delete S.alt.dg[key];log(`👑 Вы заняли место убитого губернатора региона «${REG[r].n}»: города страны «${NATN[nat]}» в регионе перешли под вашу власть.`,"good");render()}
function takeThrone(nat){if(!S.gov){log("Занять трон может только губернатор.","bad");return}const a=altS(),r=rulerOf(nat);if(!r||!r.dead){log("Правитель жив.","bad");return}const need=Math.round(40*(STRONG.includes(nat)?2:1)),c=Math.round(20000*hallK());
 if(armyPow()<need){log(`Для переворота нужна армия силой от ${need}.`,"bad");return}if(!payGold(c,S.mayor.port)){log("Не хватает денег.","bad");return}
 if(Math.random()<Math.min(.9,.5+(armyPow()-need)/200)){S.reign={nat,form:"kingdom",since:S.day};a.dead[nat].you=true;S.own=S.own||{};PORTS.forEach((p,i)=>{if(!p.off&&(p.nat==nat||p.nat0==nat)&&!p.pirate)S.own[i]=p.nat});if(S.ship&&!S.ship.none){S.ship.natc=nat;S.ship.col=Object.assign({},S.ship.col,{nat})}
  log(`👑 Переворот удался: вы заняли место правителя страны «${NATN[nat]}». Выберите политический строй в губернаторской вкладке.`,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:`Игрок стал правителем страны «${NATN[nat]}».`})}
 else{["inf","cav","art"].forEach(t=>S.army[t]=Math.round(S.army[t]*.6));log("👑 Переворот провалился: часть армии потеряна.","bad")}render()}
function declareWar(n){cityState();if(!S.pw.includes(n)){S.pw.push(n);log(`⚔ Вы объявили войну стране «${NATN[n]||n}». Теперь можно захватывать её города.`,"good")}render()}
function warOn(n){return(S.pw||[]).includes(n)||atWar(n)}
function flipPort(win,lose,why){const a=altS();a.moved=a.moved||{};const wp=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&win.includes(PORTS[i].nat)),lp=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&!isOwn(i)&&!PORTS[i].pirate&&lose.includes(PORTS[i].nat));let best=-1,bd=1e9;lp.forEach(i=>wp.forEach(j=>{const d=Math.hypot(px(PORTS[i])-px(PORTS[j]),py(PORTS[i])-py(PORTS[j]));if(d<bd){bd=d;best=i}}));
 if(best>=0){const old=PORTS[best].nat;PORTS[best].nat=win[0];a.moved[best]=win[0];const msg=`${why}: город ${PORTS[best].n} перешёл от «${NATN[old]}» к «${NATN[win[0]]}».`;log("📜 "+msg,"hist");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg});
 if(old!==homeNat()&&!PORTS.some((p,q)=>!p.off&&!p.pirate&&p.nat===old&&!isOwn(q))){a.gone[old]=true;a.ver++;AWC.day=-1;const m2=`Захвачен последний город: государство «${NATN[old]||old}» перестало существовать.`;log("📜 "+m2,"hist");S.chron.push({d:dateStr(S.day),t:m2})}}}
function aiTick(){if(!S)return;const k=nowK(),a=altS();a.aiDone=a.aiDone||{};a.pws=a.pws||{};cityState();const my=ownCities();
 if(Math.random()<.02&&warsNow().list.length<4)startRandomWar(k);
 allWars().filter(w=>/^r/.test(w.id)&&w.ek<=k&&w.ek>=k-1&&!a.aiDone[w.id]).forEach(w=>{a.aiDone[w.id]=1;if(Math.random()<.5&&w.a.length&&w.b.length){const wa=Math.random()<.5;flipPort(wa?w.a:w.b,wa?w.b:w.a,`Итог войны «${w.n}»`)}});
 const pow=my.length*10+armyPow()+navyPow()/2+((S.state||S.reign)?25:0);
 if(pow>=30)Object.keys(NATCAP).forEach(n=>{if(a.gone[n]||homeNat()==n||S.pw.includes(n)||((a.cool||{})[n]||0)>k)return;const near=my.some(i=>PORTS.some(p=>!p.off&&p.nat==n&&Math.hypot(px(p)-px(PORTS[i]),py(p)-py(PORTS[i]))<260)),pr=Math.min(.05,(.006+pow/4000)*(near?2.2:.5));
  if(Math.random()<pr){S.pw.push(n);a.pws[n]=k;log(`⚔ Страна «${NATN[n]}» объявила вам войну: ваши владения стали угрозой.`,"bad");Object.keys(NATCAP).forEach(m=>{if(m!=n&&!a.gone[m]&&m!=homeNat()&&!S.pw.includes(m)&&Math.random()<.18){S.pw.push(m);a.pws[m]=k;log(`⚔ Союзник страны «${NATN[n]}» — «${NATN[m]}» — тоже объявила вам войну.`,"bad")}})}});
 S.pw.slice().forEach(n=>{if(a.gone[n]){S.pw=S.pw.filter(x=>x!=n);return}if(a.pws[n]==null)a.pws[n]=k;
  if(k-a.pws[n]>=12&&Math.random()<.1){S.pw=S.pw.filter(x=>x!=n);a.cool=a.cool||{};a.cool[n]=k+36;log(`🕊 Страна «${NATN[n]}» предложила мир: война окончена.`,"good");return}
  if(!my.length||Math.random()>.12)return;const cap=S.mayor?S.mayor.port:-1,cand=my.filter(i=>i!=cap),i=(cand.length?cand:my)[Math.floor(Math.random()*(cand.length?cand.length:my.length))],atk=rnd(40,110)*(1+Math.max(0,curY()-1640)/300)*(STRONG.includes(n)?1.3:1),def=armyPow()+garrison(i)+(PORTS[i].inland?0:navyPow()*.3);
  if(atk>def){if(i==cap){PORTS[i].wealth=Math.max(5,PORTS[i].wealth-8);if(S.mayor)S.mayor.treasury*=.7;log(`⚔ «${NATN[n]}» штурмовала вашу столицу ${PORTS[i].n}: город разграблен, но устоял.`,"bad")}
   else{delete S.own[i];PORTS[i].nat=n;a.moved=a.moved||{};a.moved[i]=n;log(`⚔ Страна «${NATN[n]}» захватила ваш город ${PORTS[i].n}!`,"bad")}}
  else{["inf","cav","art"].forEach(t=>S.army[t]=Math.round(S.army[t]*.96));log(`⚔ Нападение «${NATN[n]}» на ${PORTS[i].n} отбито, армия понесла потери.`,"good")}})}
function asnOfficials(){const i0=S.port,p0=PORTS[i0],a=S.alt||{};let h=`<h4>Мэры ближайших городов</h4><table><tr><th>Город</th><th>Мэр</th><th>Цена</th><th></th></tr>`;
 const near=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&!PORTS[i].pirate&&PORTS[i].nat!="AS"&&!isOwn(i)).map(i=>[i,Math.hypot(px(PORTS[i])-px(p0),py(PORTS[i])-py(p0))]).sort((x,y)=>x[1]-y[1]).slice(0,8);
 near.forEach(([i])=>{const m=mayorOf(i),c=Math.round(5000*hallK()*(1-.06*((S.asn||{}).lvl||0)));h+=`<tr><td>${PORTS[i].n} (${NATN[PORTS[i].nat]})</td><td>${rnm(m.title)} ${rnm(m.name)}</td><td>${c}</td><td>${m.dead?`<span class="info">Пост свободен — только через выборы</span>`:`<button onclick="orderOfficial('m',${i})">Заказать</button>`}</td></tr>`});h+=`</table><h4>Губернаторы региона «${REG[p0.r].n}»</h4><table><tr><th>Страна</th><th>Губернатор</th><th>Цена</th><th></th></tr>`;
 const nats=[...new Set(PORTS.filter(p=>!p.off&&p.r==p0.r&&!p.pirate&&p.nat!="AS"&&p.nat!="YOU").map(p=>p.nat))].filter(n=>!(a.gone&&a.gone[n])&&PORTS.filter(p=>!p.off&&p.nat==n&&p.r==p0.r).length>=2);
 nats.forEach(n=>{const g=govOf(n,p0.r),key=govKeyOf(n,p0.r),c=Math.round(15000*hallK()*(1-.06*((S.asn||{}).lvl||0)));h+=`<tr><td>${NATN[n]||n}</td><td>${rnm(g.title)} ${rnm(g.name)}</td><td>${c}</td><td>${g.you?"—":g.dead?`<button onclick="takeGov('${key}')">Занять место</button>`:`<button onclick="orderOfficial('g','${key}')">Заказать</button>`}</td></tr>`});return h+`</table>`}

/* ---------- ЗАКОНЫ И КОДЕКСЫ ---------- */
const LAWS=[
{id:"fair",l:"c",n:"Ярмарочные привилегии|Fair privileges",cost:3000,e:{inc:.05,ap:1}},
{id:"craft",l:"c",n:"Налоговые льготы ремесленникам|Tax breaks for craftsmen",cost:3500,e:{wg:.06,inc:-.03,ap:3}},
{id:"guilds",l:"c",n:"Закон о гильдиях|Guild law",cost:4000,e:{biz:.05,wg:.03,ap:-2}},
{id:"edul",l:"c",n:"Обязательное обучение|Compulsory schooling",cost:5000,e:{wg:.08,ap:2},y:1700},
{id:"quar",l:"c",n:"Карантинные правила|Quarantine rules",cost:3500,e:{wg:.03,ap:3},y:1700},
{id:"duty",l:"c",n:"Портовые пошлины|Port duties",cost:3000,e:{inc:.1,ap:-3}},
{id:"watch",l:"c",n:"Городская стража|City watch",cost:3500,e:{ap:3,up:.01}},
{id:"chamber",l:"r",n:"Торговая палата региона|Regional chamber of commerce",cost:8000,e:{inc:.06,wg:.03}},
{id:"weights",l:"r",n:"Единые меры и веса|Unified weights and measures",cost:7000,e:{wg:.05,inc:.02}},
{id:"militia",l:"r",n:"Областное ополчение|Regional militia",cost:6000,e:{up:-.1,ap:-3}},
{id:"freetr",l:"r",n:"Свобода торговли в регионе|Free trade in the region",cost:9000,e:{inc:.08,ap:3}},
{id:"roadl",l:"r",n:"Дорожная повинность|Road duty",cost:6000,e:{wg:.06,ap:-3}},
{id:"army",l:"s",n:"Военная реформа|Military reform",cost:15000,e:{up:-.08,atk:.03}},
{id:"monop",l:"s",n:"Государственные монополии|State monopolies",cost:15000,e:{inc:.1,ap:-4}},
{id:"suffr",l:"s",n:"Всеобщее избирательное право|Universal suffrage",cost:18000,e:{ap:10},forms:["democracy","republic","conmon","federation","socialism"],y:1848,req:"con"},
{id:"party",l:"s",n:"Однопартийная система|One-party system",cost:14000,e:{ap:-2,inc:.05,atk:.03},forms:["communism","fascism","junta"]},
{id:"relig",l:"s",n:"Религиозные законы|Religious laws",cost:12000,e:{ap:4,wg:-.02},forms:["theocracy","caliphate","kingdom","sultanate"]},
{id:"succ",l:"s",n:"Закон о престолонаследии|Succession law",cost:12000,e:{ap:4},forms:["kingdom","empire","sultanate","tsardom","conmon"]},
{id:"press",l:"s",n:"Свобода печати|Freedom of the press",cost:12000,e:{ap:5,inc:.02},forms:["democracy","conmon","federation","republic"],y:1700},
{id:"censor",l:"s",n:"Цензура|Censorship",cost:10000,e:{ap:-3,atk:.02},forms:["empire","tsardom","fascism","communism","junta","kingdom","sultanate"]},
{id:"plan",l:"s",n:"Плановая экономика|Planned economy",cost:20000,e:{biz:.1,inc:-.03},forms:["communism","socialism"]},
{id:"market",l:"s",n:"Свободный рынок|Free market",cost:16000,e:{inc:.08,biz:.05},forms:["democracy","republic","conmon","oligarchy","federation"]},
{id:"conscr",l:"s",n:"Всеобщая воинская повинность|Universal conscription",cost:14000,e:{up:-.1,atk:.04,ap:-4},y:1790},
{id:"tariff",l:"s",n:"Протекционистские пошлины|Protectionist tariffs",cost:12000,e:{inc:.06,biz:.05,ap:-2}}];
const CODES={con:{n:"Конституция|Constitution",v:[{id:"lib",n:"Либеральная|Liberal",e:{ap:10,inc:.03,atk:-.03}},{id:"mod",n:"Умеренная|Moderate",e:{ap:5,inc:.05}},{id:"auth",n:"Жёсткая|Strict",e:{ap:-3,up:-.05,atk:.03}}]},
crim:{n:"Уголовный кодекс|Criminal code",v:[{id:"hum",n:"Гуманный|Humane",e:{ap:4,wg:.03},pr:.6},{id:"str",n:"Строгий|Strict",e:{ap:-2,inc:.02},pr:1.3},{id:"cruel",n:"Жестокий|Harsh",e:{ap:-6,atk:.02},pr:2}]},
civ:{n:"Гражданский кодекс|Civil code",v:[{id:"trade",n:"Торговый|Commercial",e:{inc:.08,biz:.05}},{id:"comm",n:"Общинный|Communal",e:{ap:6}},{id:"prop",n:"Собственнический|Property-based",e:{inc:.05,wg:.04}}]}};
function lawEff(){const r={inc:0,up:0,atk:0,wg:0,ap:0,biz:0};if(!S)return r;if(S.path=="trade"){r.inc+=.05;r.biz+=.05}else if(S.path=="world"){r.up-=.1;r.atk+=.05}const add=e=>{for(const k in e)r[k]=(r[k]||0)+e[k]};(S.laws?Object.keys(S.laws):[]).forEach(id=>{const l=LAWS.find(x=>x.id==id);if(l)add(l.e)});
 if(S.codes)for(const k in S.codes){const v=CODES[k]&&CODES[k].v.find(x=>x.id==S.codes[k]);if(v)add(v.e)}return r}
const lawLevelOK=l=>l=="c"?!!(S.mayor||S.gov||S.state||S.reign):l=="r"?!!(S.gov||S.state||S.reign):!!(S.state||S.reign);
function adoptLaw(id){const l=LAWS.find(x=>x.id==id);if(!l)return;S.laws=S.laws||{};if(!lawLevelOK(l.l)){log("Ваше положение не позволяет принять этот закон.","bad");return}if(l.forms&&!l.forms.includes((formOf()||{}).id)){log("Закон не соответствует вашему политическому строю.","bad");return}if(l.req&&!(S.codes&&S.codes[l.req])){log("Сначала примите конституцию.","bad");return}
 const c=Math.round(l.cost*hallK());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}S.laws[id]=S.day;log(`⚖ Принят закон: ${rnm(l.n)}.`,"good");render()}
function repealLaw(id){if(S.laws&&S.laws[id]){delete S.laws[id];log("⚖ Закон отменён.","hist");render()}}
function draftCode(kind,v){if(!(S.state||S.reign)){log("Кодексы составляет глава государства.","bad");return}if(S.draft){log("Комиссия уже работает над другим кодексом.","bad");return}if(kind!="con"&&!(S.codes&&S.codes.con)&&false)return;const c=Math.round(12000*hallK());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log("Не хватает денег.","bad");return}S.draft={kind,v,done:S.day+180};log(`⚖ Комиссия приступила к составлению документа: ${rnm(CODES[kind].n)}. Срок — полгода.`,"good");render()}
function lawTick(){if(!S.draft||S.day<S.draft.done)return;const d=S.draft;S.codes=S.codes||{};S.codes[d.kind]=d.v;S.draft=null;const v=CODES[d.kind].v.find(x=>x.id==d.v);const msg=`Принят документ: ${rnm(CODES[d.kind].n)} (${rnm(v.n)}).`;log("⚖ "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
function prisonTick(){if(!S.cd)return;const K=hallK(),cr=S.codes&&S.codes.crim?CODES.crim.v.find(x=>x.id==S.codes.crim).pr:.8;let tot=0;for(const k in S.cd)if(S.cd[k].done&&S.cd[k].done.prison)tot+=Math.round(PORTS[k].wealth*2*K*cr);if(tot){if(S.mayor)S.mayor.treasury+=tot;else if(S.co)S.co.gold+=tot;else S.gold+=tot}}
function fxTxt(e){const o=[];if(e.inc)o.push("доходы "+(e.inc>0?"+":"")+Math.round(e.inc*100)+"%");if(e.up)o.push("армия "+(e.up>0?"+":"")+Math.round(e.up*100)+"%");if(e.atk)o.push("штурм "+(e.atk>0?"+":"")+Math.round(e.atk*100)+"%");if(e.wg)o.push("рост "+(e.wg>0?"+":"")+e.wg);if(e.ap)o.push("поддержка "+(e.ap>0?"+":"")+e.ap);if(e.biz)o.push("производство "+(e.biz>0?"+":"")+Math.round(e.biz*100)+"%");return o.join(", ")}
function tabLaw(){S.laws=S.laws||{};S.codes=S.codes||{};const f=formOf(),le=lawEff(),pos=S.state||S.reign?"глава государства":S.gov?"губернатор":"мэр";
 let h=`<h3>⚖ Законодательство</h3><div class="hint">Ваше положение: <b>${pos}</b>${f?" · строй: "+rnm(f.n):""}. Мэр принимает городские законы, губернатор — ещё и региональные, глава государства — государственные (по подходящему строю). Итог всех законов: ${fxTxt(le)||"нет"}.</div>`;
 if(S.state||S.reign){h+=`<h4>Кодексы и конституция</h4>`+(S.draft?`<div class="hint">Идёт составление: ${rnm(CODES[S.draft.kind].n)} — готово ${dateStr(S.draft.done)}.</div>`:"");
  Object.keys(CODES).forEach(k=>{const c=CODES[k],cur=S.codes[k];h+=`<div><b>${rnm(c.n)}</b>: ${cur?rnm(c.v.find(x=>x.id==cur).n):"не принят"}</div><div class="srow">${c.v.map(v=>`<button onclick="draftCode('${k}','${v.id}')" title="${fxTxt(v.e)}">${rnm(v.n)} (${Math.round(12000*hallK())})</button>`).join("")}</div><div class="hint">${c.v.map(v=>rnm(v.n)+": "+fxTxt(v.e)).join(" · ")}</div>`})}
 else h+=`<div class="hint">Конституцию, уголовный и гражданский кодексы составляет только глава государства.</div>`;
 [["c","Городские законы"],["r","Региональные законы"],["s","Государственные законы"]].forEach(([lv,t])=>{const list=LAWS.filter(x=>x.l==lv&&(!x.y||curY()>=x.y)&&(!x.forms||x.forms.includes((f||{}).id)));if(!list.length)return;const ok=lawLevelOK(lv);
  h+=`<h4>${t}</h4>${ok?"":`<div class="hint">Недоступно при вашем положении.</div>`}<table><tr><th>Закон</th><th>Эффект</th><th>Цена</th><th></th></tr>`+list.map(l=>`<tr><td>${rnm(l.n)}</td><td>${fxTxt(l.e)}</td><td>${Math.round(l.cost*hallK())}</td><td>${S.laws[l.id]?`<button onclick="repealLaw('${l.id}')">Отменить</button>`:ok?`<button onclick="adoptLaw('${l.id}')">Принять</button>`:"—"}</td></tr>`).join("")+`</table>`});
 return h}

/* ---------- ИСТОРИЯ НАЧАЛА И ВЫБОР ПУТИ ---------- */
function introPage(n){const hero=S.hero,p=PORTS[hero.port],sh=S.ship,d=document.getElementById("dlg");d.style.display="flex";
 const tr={trader:"С детства вы помогали отцу сводить счёты в конторе: цену товара вы чуете безошибочно.",sailor:"Отец брал вас в рейсы с двенадцати лет: вы знаете ветра и течения лучше многих капитанов.",warrior:"В портовых драках и на палубе отцовского судна вы научились держать оружие и не пугаться пиратов."}[hero.trait]||"";
 const go=`closeDlg();log('Нажмите на порт на карте, чтобы отплыть.');openWin('market')`;let h=`<div class="dbox" style="max-width:660px">`;
 if(n==1)h+=`<h3>1640 год. ${p.n}</h3><p>Порт ${p.n} пахнет дёгтем, солью и пряностями. На причале стоит ${hero.name} — наследник торгового дома, чьё имя ещё недавно произносили с уважением от Балтики до Индии.</p><p>Ваш отец, известный купец, всю жизнь водил суда: покупал товары там, где они дёшевы, и вёз туда, где за них дают втридорога. Теперь его нет. ${tr}</p><p>Мир 1640 года велик и опасен: идут войны, пираты грабят караваны, а золото любит тех, кто умеет считать.</p><button class="go" onclick="introPage(2)">Далее ▶</button>`;
 else if(n==2)h+=`<h3>Наследство</h3><p>Отец оставил не золото, а долги: <b>10 000</b>, разбросанных по портам мира. Кредиторы ждут в верфях и тавернах — каждый хочет вернуть своё. Срок — полтора года: после него кредиторы вправе отбирать часть груза в портах своей страны.</p><p>Из наследства вам достался только старый «${sh.n}», потрёпанный штормами, с командой из ${sh.crew} человек, и ${S.gold} золотых в кошельке.</p><p class="hint">Красные значки «!» на карте отмечают порты, где вас ждут кредиторы. Список долгов — кнопка «📜 Долги».</p><table>${S.debts.map(x=>`<tr><td>${PORTS[x.port].n}</td><td>${x.where=="yard"?"верфь":"таверна"}</td><td>${x.amount}</td></tr>`).join("")}</table><br><button onclick="introPage(1)">◀ Назад</button> <button class="go" onclick="S.pathSkip=1;${go}">В путь ▶</button>`;;
 d.innerHTML=h+`</div>`}
const pbar=x=>`<div style="background:#0006;border-radius:4px;height:10px;margin:2px 0"><div style="width:${Math.max(0,Math.min(100,Math.round(x*100)))}%;height:10px;border-radius:4px;background:#c9962f"></div></div>`;
function pathStats(){const act=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&!PORTS[i].pirate&&PORTS[i].nat!="AS");let tw=0,ow=0,own=0,oc=0;act.forEach(i=>{const w=PORTS[i].wealth+10;tw+=w;if(S.offices[i]){ow+=w;oc++}if(isOwn(i))own+=w});
 let assets=S.gold+(S.co?S.co.gold:0);for(const k in S.offices)S.offices[k].stock.forEach((st,j)=>{if(st.q)assets+=st.q*GOODS[j][1]*.8});return{offShare:ow/tw,ownShare:own/tw,offices:oc,ports:act.length,assets,gone:Object.keys((S.alt&&S.alt.gone)||{}).length}}
function pathDone(){if(!S.path)return false;const s=pathStats();if(S.path=="trade")return s.offShare>=.6&&s.offices>=s.ports*.4&&s.assets>=800000*hallK();return s.ownShare>=.5&&s.gone>=3}
function setPath(p){S.path=p;S.pathSkip=1;log(p=="trade"?"🛒 Выбран путь: торговая держава. Бонус: цены покупки −3%, продажи +3%, доходы +5%, производство +5%.":"⚔ Выбран путь: мировое господство. Бонус: штурм +5%, содержание армии −10%.","good");if(WIN.open)renderWin();else render()}
function openPath(){const d=document.getElementById("dlg");d.style.display="flex";const s=pathStats(),K=hallK(),p=S.path;
 d.innerHTML=`<div class="dbox" style="max-width:680px"><h3>🧭 Ваш путь</h3>
 <div class="srow"><b>🛒 Торговая держава</b> ${p=="trade"?"✔ выбран":""}<div class="hint">Цель: компания контролирует всю торговлю — представительства в портах, дающих 60% мирового процветания (и не менее 40% портов), и капитал от ${Math.round(800000*K)}. Бонус: покупка −3%, продажа +3%, доходы +5%, производство +5%.</div>
 Процветание портов с вашими офисами: ${Math.round(s.offShare*100)}% / 60% ${pbar(s.offShare/.6)}Портов с офисами: ${s.offices} / ${Math.ceil(s.ports*.4)} ${pbar(s.offices/(s.ports*.4))}Капитал: ${Math.round(s.assets)} / ${Math.round(800000*K)} ${pbar(s.assets/(800000*K))}<button class="go" onclick="setPath('trade');openPath()">Выбрать путь торговца</button></div>
 <div class="srow"><b>⚔ Мировое господство</b> ${p=="world"?"✔ выбран":""}<div class="hint">Цель: под вашей властью половина мирового процветания и не менее трёх исчезнувших государств. Бонус: штурм +5%, содержание армии −10%.</div>
 Процветание ваших владений: ${Math.round(s.ownShare*100)}% / 50% ${pbar(s.ownShare/.5)}Покорённых государств: ${s.gone} / 3 ${pbar(s.gone/3)}<button class="go" onclick="setPath('world');openPath()">Выбрать путь завоевателя</button></div>
 <p class="hint">Путь можно менять в любой момент, прогресс сохраняется. Когда цель достигнута, вы победите, но сможете продолжить игру.</p><button onclick="closeDlg()">Закрыть</button></div>`}
function openVictory(){const d=document.getElementById("dlg");d.style.display="flex";const t=S.path=="trade";(S.chron=S.chron||[]).push({d:dateStr(S.day),t:t?"Вы стали хозяином мировой торговли.":"Вы завоевали мир."});
 d.innerHTML=`<div class="dbox" style="max-width:600px"><h3>🏆 ${t?"Хозяин мировой торговли":"Владыка мира"}</h3><p>${t?`${S.hero.name}, компания «${S.co?S.co.name:"Торговый дом"}» контролирует торговлю всего мира: её склады и представительства стоят почти в каждом крупном порту, а капитал не поддаётся счёту. Купец из долгового наследника превратился в хозяина морей и дорог.`:`${S.hero.name}, под вашей властью половина мира: города, страны и моря подчинены вашей воле. История пошла по вашему пути.`}</p><p class="hint">Вы можете продолжить игру и выбрать другой путь.</p><button class="go" onclick="closeDlg()">Продолжить игру</button> <button onclick="toMenu()">В главное меню</button></div>`}
function checkPath(){if(S){S.path=null;S.won=false}}

function dayTick(){S.day++;if(dateOf(S.day).d==1&&S.debts)S.debts.forEach(d=>{d.amount=Math.round(d.amount*(1+(d.rate||.005)))});S.gold=Math.max(0,S.gold-payWageNow());econTick();histTick();companyTick();caravanTick();cityTick();}

/* ---------- ИГРА ---------- */
let DAYSEC=9;let GSPEED=1,PAUSEMAN=false;const CO_COST=3000;let CARAVAN_FEE=120,CARAVAN_CAP=40,CARSP=1;
const FN=["Иван","Пётр","Яков","Ян","Хендрик","Диего","Жуан","Жан","Томас","Ханс","Али","Мехмет","Лука","Марко","Фёдор","Дирк","Уильям","Джон","Педро","Андрей","Свен","Олаф"];
const LN=["Рыжий","Смелый","Хромой","Одноглазый","Старый","Быстрый","Молчун","Бородатый","Счастливчик","Мореход","Крепкий","Зоркий"];
const SHN=["Святой Георгий","Дельфин","Грифон","Фортуна","Меркурий","Орёл","Золотая Лань","Принц Оранский","Морской Лев","Пресвятая Анна","Единорог","Надежда"];
const CON=["Звезда","Компас","Золотой Лев","Северный Ветер","Три Короны","Белый Парус"];
const rname=()=>FN[Math.floor(Math.random()*FN.length)]+" "+LN[Math.floor(Math.random()*LN.length)];
const rsk=()=>1+Math.floor(Math.random()*5);
const stars=w=>{const n=Math.max(0,Math.min(5,Math.round(w/20)));return "★".repeat(n)+"☆".repeat(5-n)};
let TAV={},WIN={open:false,tab:"market",at:0},CV={to:null,load:[],src:"ship"},YARD={buy:null};
function makeDebts(sp){const ids=DEBT_CAND.map(n=>PORTS.findIndex(p=>p.n==n)).filter(i=>i>=0&&i!==sp);
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 const ports=[sp,...ids.slice(0,7)],w=ports.map(()=>rnd(.6,1.6)),sum=w.reduce((a,b)=>a+b,0),am=w.map(x=>Math.round(10000*x/sum/50)*50);am[0]+=10000-am.reduce((a,b)=>a+b,0);
 return ports.map((p,k)=>({port:p,where:k%2==0?"yard":"tavern",name:(k%2==0?"мастер верфи ":"трактирщик ")+rname(),amount:am[k],orig:am[k],due:540,rate:.005}))}
function newGame(hero,quiet){SAIL=null;LOGS=[];document.getElementById("log").innerHTML="";PORTS.forEach(p=>{p.wealth=p.w0;p.taxes=0});
 hero=hero||{name:"Капитан",gender:"m",trait:"trader",port:PORTS.findIndex(p=>p.n=="Лондон")};
 const nat=PORTS[hero.port].nat,sh=Object.assign({},SHIPDB[nat][0]);
 T0=(PORTS[hero.port].nat=="RU")?151:90;S={t0:T0,day:1,gold:1500,port:hero.port,ship:sh,hull:Math.round(sh.hull*.7),crew:sh.crew,sailors:[],cargo:GOODS.map(_=>0),paid:GOODS.map(_=>0),quest:null,over:false,wx:"ясно",co:null,enemies:{},prizes:[],pid:0,offices:{},managers:[],caravans:[],cid:0,mid:0,hero,debts:[]};
 for(let i=0;i<S.crew;i++)S.sailors.push({name:rname(),skill:rsk()});
 TAV={};CV={to:null,load:GOODS.map(_=>0),src:"ship"};YARD={buy:null};setupEcon();histInit();
 if(!quiet)log(`${hero.name}, вы начинаете торговлю на корабле «${sh.n}». Нажмите на порт на карте, чтобы отплыть.`);
 WIN.open=false;render();if(!quiet)openWin("market")}
function debtTotal(){return S.debts.filter(d=>d.where!="bank").reduce((a,d)=>a+d.amount,0)}
function loanTotal(){return S.debts.filter(d=>d.where=="bank").reduce((a,d)=>a+d.amount,0)}
const overdue=d=>S.day>d.due;
function payDebt(k,n){const d=S.debts[k];if(!d||busy()||d.port!==S.port)return;n=Math.min(n,d.amount,S.gold);if(n<=0){log("Не хватает золота.","bad");return}
 S.gold-=n;d.amount-=n;sfx.coin();log(`Выплачено ${n} (${d.name}).`,"good");
 if(d.amount<=0){S.debts.splice(k,1);log(d.where=="bank"?`Кредит в банке ${PORTS[d.port].n} погашен.`:`Долг перед ${PORTS[d.port].n} погашен полностью!`,"good");if(!S.debts.some(x=>x.where!="bank"))log("🎉 Вы расплатились со всеми долгами отца! Теперь ваше дело — только ваше.","good")}render()}
function debtBlock(where){const list=S.debts.map((d,k)=>({d,k})).filter(x=>x.d.port===S.port&&x.d.where===where);if(!list.length)return "";
 return `<h3>${where=="bank"?"Ваш кредит":"Долг отца"}</h3>`+list.map(({d,k})=>`<div class="debt">${d.name[0].toUpperCase()+d.name.slice(1)} требует вернуть <b>${d.amount}</b> до ${dateStr(d.due)}${overdue(d)?` <b class="bad">— СРОК ВЫШЕЛ, кредитор вправе отобрать груз!</b>`:""} (рост ${(d.rate*100).toFixed(1)}%/мес.) <button onclick="payDebt(${k},500)">500</button><button onclick="payDebt(${k},2000)">2000</button><button onclick="payDebt(${k},99999)">всё, что есть</button></div>`).join("")}
function natDebts(nat){return S.debts.filter(d=>(d.bn||PORTS[d.port].nat)==nat)}
function bankLimit(){const P=PORTS[S.port];return Math.round((1000+P.wealth*40+ship().price*.5+Object.keys(S.offices).length*500)/100)*100}
function takeLoan(n,bn){if(busy())return;const P=PORTS[S.port];bn=bn||P.nat;if(natDebts(bn).length){log("Банк отказал: у вас есть долг в этой стране.","bad");return}if(window.__bankOK&&!window.__bankOK(bn)){log("Банк «"+(NATN[bn]||bn)+"» не кредитует ваш флаг.","bad");return}const lim=bankLimitFor(bn);n=Math.min(n,lim);if(n<=0)return;const r=bankRate(bn);
 S.debts.push({port:S.port,where:"bank",bn,name:"банк «"+(NATN[bn]||bn)+"» в "+P.n,amount:n,orig:n,due:S.day+180,rate:r});S.gold+=n;log(`Взят кредит в банке «${NATN[bn]||bn}» (${P.n}): ${n} под ${(r*100).toFixed(1).replace(".",",")}% в месяц на 180 дней.`,"bad");render()}
function seizure(P){if(SET.god)return;const nat=PORTS[P].nat;const od=S.debts.map((d,k)=>({d,k})).filter(x=>overdue(x.d)&&(x.d.bn||PORTS[x.d.port].nat)==nat);if(!od.length)return;
 if(load()==0){log(`Кредиторы в ${NATN[nat]} напоминают о просроченном долге. Груза для конфискации у вас нет.`,"bad");return}
 let seized=[];
 od.forEach(({d})=>{if(Math.random()>.75||load()==0)return;let budget=Math.max(1,Math.ceil(load()*.4)),cover=0;
  const order=GOODS.map((g,j)=>j).filter(j=>S.cargo[j]>0).sort((a,b)=>priceOf(P,b)-priceOf(P,a));
  for(const j of order){if(budget<=0||cover>=d.amount)break;const pr=Math.max(1,priceOf(P,j)*.8),n=Math.min(S.cargo[j],budget,Math.ceil((d.amount-cover)/pr));S.cargo[j]-=n;budget-=n;cover+=n*pr;seized.push(`${n} ${GOODS[j][0]}`)}
  d.amount=Math.max(0,Math.round(d.amount-cover));log(`Просрочка! ${d.name[0].toUpperCase()+d.name.slice(1)} (${PORTS[d.port].n}) конфисковал часть груза в счёт долга: ${seized.join(", ")} на ${Math.round(cover)}.`,"bad")});
 S.debts=S.debts.filter(d=>d.amount>0)}
const BANKT={NL:[.010,1.40,.0070],EN:[.012,1.25,.0060],US:[.011,1.20,.0060],HA:[.012,1.15,.0055],IT:[.013,1.10,.0055],FR:[.014,1.00,.0050],SE:[.014,.95,.0050],DK:[.014,.95,.0050],JP:[.015,.95,.0045],CN:[.016,.90,.0045],PT:[.017,.90,.0045],ES:[.018,.85,.0040],BR:[.018,.85,.0040],AR:[.019,.70,.0040],RU:[.020,.70,.0035],IN:[.020,.75,.0035],LA:[.020,.80,.0040],OT:[.022,.60,.0030],SEA:[.022,.65,.0030],FA:[.022,.65,.0030]};
function bankNats(){const P=PORTS[S.port],set=new Set([P.nat]);PORTS.forEach(p=>{if(!p.off&&!p.pirate&&p.r===P.r&&p.w0>=30&&NATCAP[p.nat])set.add(p.nat)});const f=pNat();if(f&&NATCAP[f])set.add(f);return[...set].filter(n=>n&&NATN[n]&&n!=="YOU"&&n!=="AS"&&n!=="PI"&&!(S.alt&&S.alt.gone&&S.alt.gone[n]))}
function bankSel(){const nats=bankNats();let bn=S.bankNat;if(!bn||!nats.includes(bn))bn=PORTS[S.port].nat;return bn}
function bankRate(bn){const rp=(window.__rep&&window.__rep.of(bn))||0,t=BANKT[bn]||[.016,.9,.004];return Math.round(t[0]*(1-Math.max(-.3,Math.min(.3,rp/600)))*10000)/10000}
function bankDepRate(bn){return (BANKT[bn]||[.016,.9,.004])[2]}
function bankLimitFor(bn){const P=PORTS[S.port],rp=(window.__rep&&window.__rep.of(bn))||0,t=BANKT[bn]||[.016,.9,.004];return Math.max(100,Math.round(bankLimit()*t[1]*(bn===P.nat?1.05:1)*(1+Math.max(-.3,Math.min(.3,rp/300)))/100)*100)}
function tabBank(){const P=PORTS[S.port];if(P.pirate)return"<h3>🏦 Банк</h3><p>Пираты кредитов не дают.</p>";const nats=bankNats();const bn=bankSel();
 let h=`<h3>🏦 Банки города ${P.n}</h3><div class="srow">${nats.map(n=>`<button class="${n===bn?"go":""}" onclick="S.bankNat='${n}';renderWin()">🏦 ${NATN[n]}</button>`).join("")}</div>`+debtBlock("bank");
 const nd=natDebts(bn);
 if(nd.length){h+=`<div class="debt"><b class="bad">Кредит недоступен.</b> Ваши долги в стране «${NATN[bn]}»:<br>`+nd.map(d=>`${PORTS[d.port].n} — ${d.where=="bank"?"банк":d.where=="yard"?"верфь":"таверна"}: <b>${d.amount}</b>`).join("<br>")+`</div>`}
 else if(window.__bankOK&&!window.__bankOK(bn)){h+=`<div class="debt"><b class="bad">Банк «${NATN[bn]}» не кредитует ваш флаг:</b> введено эмбарго.</div>`}
 else{const lim=bankLimitFor(bn),r=bankRate(bn),pc=(r*100).toFixed(1).replace(".",",");h+=`<p>Банк «${NATN[bn]}»: кредит до <b>${lim}</b> золота, ставка ${pc}% в месяц, срок 180 дней. Вклад здесь приносит ${(bankDepRate(bn)*100).toFixed(2).replace(".",",")}% в месяц.</p><button onclick="takeLoan(${Math.round(lim/4/100)*100||100},'${bn}')">Взять ${Math.round(lim/4/100)*100||100}</button><button onclick="takeLoan(${Math.round(lim/2/100)*100||100},'${bn}')">Взять ${Math.round(lim/2/100)*100||100}</button><button onclick="takeLoan(${lim},'${bn}')">Взять максимум (${lim})</button>`}
 return h}
function openDebts(){const d=document.getElementById("dlg");d.style.display="flex";d.innerHTML=`<div class="dbox" style="max-width:640px"><h3>Долги и кредиты</h3><p>Долг отца: <b>${debtTotal()}</b> из 10 000${loanTotal()?`, кредиты банков: <b>${loanTotal()}</b>`:""}. Платить нужно лично: в верфях, тавернах и банках указанных портов. Просроченный долг дает кредитору право отобрать часть груза при заходе в порт его страны.</p>`+(S.debts.length?`<table><tr><th>Порт</th><th>Где</th><th>Кому</th><th>Сумма</th><th>Срок</th></tr>${S.debts.map(x=>`<tr><td>${PORTS[x.port].n}</td><td>${x.where=="yard"?"верфь":x.where=="tavern"?"таверна":"банк"}</td><td>${x.name}</td><td><b>${x.amount}</b></td><td class="${overdue(x)?"bad":""}">${dateStr(x.due)}${overdue(x)?" (просрочен)":""}</td></tr>`).join("")}</table>`:"<p class='good'>Все долги выплачены!</p>")+`<br><button onclick="closeDlg()">Закрыть</button></div>`}
let LOGS=[];
function log(t,c){const tx=(S?dateStr(S.day)+": ":"")+t;LOGS.push({t:tx,c:c||""});if(LOGS.length>300)LOGS.shift();const l=document.getElementById("log");if(l){l.innerHTML+=`<div class="${c||""}">${tx}</div>`;l.scrollTop=l.scrollHeight}const tt=document.getElementById("toast");if(tt){tt.className=c||"";const y=TX(tx);tt.textContent=y.length>150?y.slice(0,147)+"…":y;tt.style.opacity=1;clearTimeout(window.__tt);window.__tt=setTimeout(()=>{tt.style.opacity=0},4500)}}
const ship=()=>S.ship;
const hasOffice=()=>Object.keys(S.offices).length>0;
const hT=()=>S.hero.trait,buyMul=()=>(hT()=="trader"?.96:1)*(S.path=="trade"?.97:1)*(window.__bm?window.__bm():1),sellMul=()=>(hT()=="trader"?1.04:1)*(S.path=="trade"?1.03:1)*(window.__sm?window.__sm():1);
const DEBT_CAND=["Лондон","Амстердам","Лиссабон","Севилья","Генуя","Венеция","Константинополь","Александрия","Гоа","Малакка","Батавия","Архангельск","Стокгольм","Гамбург","Марсель","Кейптаун","Макао","Нагасаки","Маскат","Сурат"];
const load=()=>S.cargo.reduce((a,b)=>a+b,0)+((S&&S.pax)||[]).reduce((a,b)=>a+b.n,0);
const wage=()=>S.mayor?0:Math.round(Math.ceil(S.crew/2)*wageK()*(window.__swm?window.__swm():1));
const busy=()=>!!SAIL||S.over;
function setCrew(n){n=Math.max(1,n);while(S.sailors.length<n)S.sailors.push({name:rname(),skill:rsk()});while(S.sailors.length>n)S.sailors.pop();S.crew=n}
function cityTax(P,t){if(t<=0)return;PORTS[P].wealth=Math.min(100,PORTS[P].wealth+t/500);PORTS[P].taxes=(PORTS[P].taxes||0)+t;if(S.co)S.co.taxPaid+=t}
function sellUnits(P,j,q,tax,mul){mul=(mul||1)*(PORTS[P].pirate?1.3:1);let rev=0,n=0;const k=ECON[P][j];while(n<q){rev+=Math.round(priceOf(P,j)*.94*mul);k.s+=UNITS();n++}
 const t=tax?Math.round(rev*.05):0;cityTax(P,t);return{rev,tax:t,net:rev-t,n}}
function buy(j,n){if(S.mayor){log("Вы мэр: личная торговля на корабле недоступна. Торгуйте через склад и компанию или уйдите в отставку.","bad");return}if(busy()||!goodOn(j))return;const k=ECON[S.port][j],c0=S.cargo[j];let cnt=0,cost=0;
 while(cnt<n&&load()<ship().cap&&k.s>6*SC){const p=Math.round(priceOf(S.port,j)*buyMul());if(S.gold<p)break;S.gold-=p;cost+=p;k.s-=UNITS();S.cargo[j]++;cnt++}
 if(cnt){S.paid[j]=(S.paid[j]*c0+cost)/(c0+cnt);sfx.coin()}render();}
function buyWare(j,n){if(busy()||!goodOn(j))return;const o=S.offices[S.port];if(!o)return;const k=ECON[S.port][j],st=o.stock[j],q0=st.q;let cnt=0,cost=0;
 while(cnt<n&&officeLoad(o)<o.cap&&k.s>6*SC){const p=Math.round(priceOf(S.port,j)*buyMul());if(S.gold<p)break;S.gold-=p;cost+=p;k.s-=UNITS();st.q++;cnt++}
 if(cnt){st.cost=(st.cost*q0+cost)/(q0+cnt);st.target=(st.target*q0+cost/cnt*1.25*cnt)/(q0+cnt);sfx.coin()}else log("Нельзя купить на склад: нет товара, золота или места.","bad");render()}
function sell(j,n){if(S.mayor){log("Вы мэр: личная торговля на корабле недоступна.","bad");return}if(busy())return;n=Math.min(n,S.cargo[j]);if(n<=0)return;const r=sellUnits(S.port,j,n,false,sellMul());S.gold+=r.net;S.cargo[j]-=n;if(PORTS[S.port].pirate){S.pirTrade=(S.pirTrade||0)+r.net;if(S.pirTrade>=300){S.pirSafe=S.day+120;S.pirTrade=0;log(`Пираты запомнили щедрого торговца: до ${dateStr(S.pirSafe)} они нападают на вас реже.`,"good")}}sfx.coin();render();}
function repair(){if(busy())return;const need=ship().hull-S.hull,cost=Math.round(need*3*(1-.05*((S.uni&&S.uni.ship)||0)));if(need<=0||S.gold<cost){log("Нельзя починить.","bad");return}S.gold-=cost;S.hull=ship().hull;log("Корабль починен за "+cost+".");render();}
function buyShip(k){if(busy()||PORTS[S.port].inland)return;const s=SHIPDB[PORTS[S.port].nat][k];if(!s)return;const pz=shipPrice(s),trade=Math.floor(ship().price*.5+(ship().spent||0)*.3);if(S.gold+trade<pz){log("Не хватает золота.","bad");return}
 if(load()>s.cap){log("Груз не поместится.","bad");return}S.gold+=trade-pz;S.ship=Object.assign({},s);S.hull=s.hull;setCrew(Math.min(Math.max(S.crew,s.crew>>1),s.crew));log("Вы купили корабль: "+s.n+".","good");render();}
function waitDays(n){if(busy())return;const p=PORTS[S.port];for(let k=0;k<n&&!S.over;k++){const w=rollWeather(p.lon,p.lat,0);S.wx=w.label;dayTick()}log(`Вы переждали ${n} дн. в порту.`);render();}
function dist(a,b){const A=PORTS[a],B=PORTS[b];return Math.hypot((A.lon-B.lon)*Math.cos((A.lat+B.lat)*Math.PI/360),A.lat-B.lat)}
const pxDay=()=>ship().speed*.1515*(hT()=="sailor"?1.1:1)*(1+.03*((S&&S.uni&&S.uni.nav)||0));
function daysFor(r){return Math.max(1,Math.round(r.len/(r.river?pxDay()*.8:pxDay())))}

/* ---------- ТАВЕРНА ---------- */
function tavern(i){const t=TAV[i];if(!t||S.day-t.day>30)TAV[i]={day:S.day,sailors:Array.from({length:3+Math.floor(Math.random()*3)},()=>({name:rname(),skill:rsk(),price:40+Math.floor(Math.random()*30)})),mgrs:Array.from({length:2},()=>({name:rname(),skill:rsk(),price:120+Math.floor(Math.random()*80),wage:4}))};return TAV[i]}
function hireSailor(k){if(busy())return;const t=tavern(S.port),s=t.sailors[k];if(!s)return;if(S.crew>=ship().crew){log("На корабле нет мест для матросов.","bad");return}if(S.gold<s.price){log("Не хватает золота.","bad");return}
 S.gold-=s.price;S.sailors.push({name:s.name,skill:s.skill});S.crew=S.sailors.length;t.sailors.splice(k,1);log(`Нанят матрос ${s.name}.`);render();}
function hireMgr(k){if(busy())return;const t=tavern(S.port),m=t.mgrs[k];if(!m)return;if(S.gold<m.price){log("Не хватает золота.","bad");return}
 S.gold-=m.price;S.managers.push({id:++S.mid,name:m.name,skill:m.skill,wage:m.wage,at:null});t.mgrs.splice(k,1);log(`Нанят управляющий склада ${m.name}.`);render();}

/* ---------- СКЛАДЫ И КОМПАНИЯ ---------- */
const officeCost=i=>Math.round(1500+PORTS[i].wealth*15);
const officeLoad=o=>o.stock.reduce((a,b)=>a+b.q,0);
function buyOffice(){if(busy())return;const i=S.port,c=officeCost(i);if(S.offices[i])return;if(S.gold<c){log("Не хватает золота на склад.","bad");return}
 S.gold-=c;S.offices[i]={stock:GOODS.map(()=>({q:0,cost:0,target:0})),mgr:null,cap:Math.round(500*vol()),hq:false};log(`Куплен склад в порту ${PORTS[i].n} за ${c}.`,"good");render();if(!S.co)askFound(i);}
function askFound(P){const d=document.getElementById("dlg");d.style.display="flex";const can=S.gold>=CO_COST;
 d.innerHTML=`<div class="dbox"><h3>Открыть торговую компанию?</h3><p>Вы купили склад в порту ${PORTS[P].n}. Он станет главным офисом компании, остальные склады — филиалами. Компания покупает корабли, назначает капитанов и управляющих, а город получает налоги и богатеет.</p><p>Стоимость: <b>${CO_COST}</b> золота.</p>Название: <input id="coname" value="Торговый дом «${CON[Math.floor(Math.random()*CON.length)]}»" style="width:260px"><br><br>${can?`<button onclick="foundCompany(${P})">Открыть компанию</button>`:`<div class="bad">Недостаточно золота. Это можно сделать позже в любом вашем складе.</div><br>`}<button onclick="closeDlg()">Позже</button></div>`;}
function closeDlg(){const d=document.getElementById("dlg");d.style.display="none";if(d.dataset)d.dataset.kind=""}
function foundCompany(P){if(S.co||!S.offices[P])return;if(S.gold<CO_COST){log("Не хватает золота.","bad");return}const el=document.getElementById("coname"),nm=(el&&el.value&&el.value.trim())||"Торговый дом";
 S.gold-=CO_COST;S.co={name:nm,hq:P,gold:0,ships:[],taxPaid:0,sid:0};S.offices[P].hq=true;closeDlg();log(`Основана компания «${nm}». Главный офис — ${PORTS[P].n}.`,"co");render();}
function deposit(n){if(!S.co||!S.offices[S.port])return;n=Math.min(n,S.gold);S.gold-=n;S.co.gold+=n;render();}
function withdraw(n){if(!S.co||!S.offices[S.port])return;n=Math.min(n,Math.floor(S.co.gold));S.co.gold-=n;S.gold+=n;render();}
function toWare(j,n){const o=S.offices[S.port];if(!o)return;n=Math.min(n,S.cargo[j],o.cap-officeLoad(o));if(n<=0)return;const st=o.stock[j],cost=S.paid[j]||GOODS[j][1],tg=cost*1.25;
 st.cost=(st.cost*st.q+cost*n)/(st.q+n);st.target=(st.target*st.q+tg*n)/(st.q+n);st.q+=n;S.cargo[j]-=n;render();}
function toShip(j,n){const o=S.offices[S.port];if(!o)return;const st=o.stock[j];n=Math.min(n,st.q,ship().cap-load());if(n<=0)return;
 S.paid[j]=(S.paid[j]*S.cargo[j]+st.cost*n)/(S.cargo[j]+n);S.cargo[j]+=n;st.q-=n;if(!st.q)st.target=0;render();}
function sellWare(j,n){const o=S.offices[S.port];if(!o)return;const st=o.stock[j];n=Math.min(n,st.q);if(n<=0)return;const r=sellUnits(S.port,j,n,!!S.co);S.gold+=r.net;st.q-=n;if(!st.q)st.target=0;render();}
function tgt(j,f){const st=S.offices[S.port].stock[j];st.target=Math.max(1,Math.round(st.target*(1+f)));render();}
function assignMgr(){const sel=document.getElementById("mgrsel");if(!sel||!sel.value)return;const id=+sel.value,m=S.managers.find(x=>x.id===id),o=S.offices[S.port];if(!m||!o)return;
 if(o.mgr!=null)unassignMgr();m.at=S.port;o.mgr=id;log(`${m.name} назначен управляющим склада в ${PORTS[S.port].n}.`,"co");render();}
function unassignMgr(){const o=S.offices[S.port];if(!o||o.mgr==null)return;const m=S.managers.find(x=>x.id===o.mgr);if(m)m.at=null;o.mgr=null;render();}
function storeOffice(P,j,q,cost,target){const o=S.offices[P];q=Math.min(q,o.cap-officeLoad(o));if(q<=0)return 0;const st=o.stock[j];
 st.cost=(st.cost*st.q+cost*q)/(st.q+q);st.target=(st.target*st.q+target*q)/(st.q+q);st.q+=q;return q}
function buyCoShip(t,si){if(!S.co||PORTS[S.port].inland||busy())return;const def=SHIPDB[PORTS[S.port].nat][t];if(!def)return;const p=Math.max(600,shipPrice(def));if(S.gold<p){log("Не хватает золота.","bad");return}
 if(S.sailors.length<2){log("На вашем корабле должен остаться хотя бы один матрос.","bad");return}const cp=S.sailors.splice(si,1)[0];S.crew=S.sailors.length;S.gold-=p;
 const col=Object.assign({},def.col,{flag:"#ffd34d",nat:"CO"});
 S.co.ships.push({id:++S.co.sid,name:SHN[Math.floor(Math.random()*SHN.length)],def:Object.assign({},def),col,hull:def.hull,cap:def.cap,captain:cp,cargo:GOODS.map(()=>({q:0,cost:0,expect:0})),at:S.port,state:"dock",wait:0,route:null,d:0,dest:null,divert:null,profit:0,trips:0});
 YARD.buy=null;log(`Куплен корабль компании «${def.n}», капитан — ${cp.name}.`,"co");render();}
const csSpeed=sh=>sh.def.speed*.1515*(1+sh.captain.skill*.04);
const csLoad=sh=>sh.cargo.reduce((a,b)=>a+b.q,0);
function nearestOffice(P){let best=null,bd=1e9;for(const k in S.offices){const i=+k;if(i===P)continue;const d=dist(P,i);if(d<bd&&!PORTS[i].inland){bd=d;best=i}}return best}
function companyTick(){if(!S.co)return;const co=S.co;
 for(const k in S.offices){const P=+k,o=S.offices[k];if(!o.hq)co.gold=Math.max(0,co.gold-2);
  if(o.mgr!=null){const m=S.managers.find(x=>x.id===o.mgr);if(m){co.gold=Math.max(0,co.gold-m.wage);
   o.stock.forEach((st,j)=>{if(st.q>0&&priceOf(P,j)*.94>=st.target){const n=Math.min(st.q,6+m.skill*2),r=sellUnits(P,j,n,true);co.gold+=r.net;co.profit=(co.profit||0)+r.net-st.cost*n;st.q-=n;if(!st.q)st.target=0;
     if(Math.random()<.3)log(`Управляющий ${m.name} продал ${n} ед. «${GOODS[j][0]}» в ${PORTS[P].n} за ${r.net}.`,"co")}})}}}
 co.ships=co.ships.filter(sh=>csDay(sh))}
function csDay(sh){const co=S.co;co.gold=Math.max(0,co.gold-(20+sh.captain.skill*4+sh.def.cap/5));
 if(sh.state=="sail"){const m=curMonth();sh.d+=csSpeed(sh)*rnd(.75,1.2)*(seasonOf(m)==0?.9:1);const rk=1-sh.captain.skill*.08;
  if(Math.random()<.008*rk*[2,1,.8,1.4][seasonOf(m)]){const f=.15;let l=0;sh.cargo.forEach(c=>{const x=Math.floor(c.q*f);c.q-=x;l+=x});if(l)log(`Шторм: судно «${sh.name}» потеряло ${l} ед. груза.`,"co")}
  if(Math.random()<.010*rk&&csLoad(sh)>0){sh.cargo.forEach(c=>{c.q=Math.floor(c.q*.5)});log(`Пираты ограбили судно «${sh.name}» (капитан ${sh.captain.name}).`,"bad")}
  if(Math.random()<.0012*rk){log(`Судно компании «${sh.name}» пропало в море вместе с капитаном ${sh.captain.name}.`,"bad");return false}
  if(sh.d>=sh.route.len){sh.at=sh.dest;sh.state="dock";sh.d=0;sh.route=null;csArrive(sh);if(sh.state=="dock"){sh.state="wait";sh.wait=2}}return true}
 if(sh.state=="wait"){sh.wait--;if(sh.wait<=0)sh.state="dock";return true}
 csPlan(sh);return true}
function csArrive(sh){const P=sh.at,co=S.co;
 if(sh.divert===P){let st=0;sh.cargo.forEach((c,j)=>{if(c.q>0){const n=storeOffice(P,j,c.q,c.cost,Math.max(c.cost*1.15,c.expect*.85));c.q-=n;st+=n}});sh.divert=null;
  if(st)log(`Судно «${sh.name}» выгрузило ${st} ед. груза на склад в ${PORTS[P].n}.`,"co");return}
 let sold=0,rev=0,prof=0;
 for(let j=0;j<GOODS.length;j++){const c=sh.cargo[j];if(c.q<=0)continue;const p=priceOf(P,j)*.94;
  if(p<c.expect*.5){if(S.offices[P]){const n=storeOffice(P,j,c.q,c.cost,Math.max(c.cost*1.15,c.expect*.85));c.q-=n;log(`Цена на «${GOODS[j][0]}» в ${PORTS[P].n} упала вдвое: груз судна «${sh.name}» отправлен на склад.`,"co");continue}
   const no=nearestOffice(P);if(no!=null){sh.divert=no;log(`Цена на «${GOODS[j][0]}» в ${PORTS[P].n} упала вдвое: «${sh.name}» везёт груз на склад в ${PORTS[no].n}.`,"co");continue}}
  const r=sellUnits(P,j,c.q,true);const dd=Math.round(r.net*.22);co.gold+=r.net-dd;rev+=r.net-dd;prof+=r.net-dd-c.cost*c.q;sold+=c.q;c.q=0}
 if(sold){sh.profit+=prof;sh.trips++;log(`Судно «${sh.name}» продало ${sold} ед. груза в ${PORTS[P].n}: выручка ${rev}, прибыль ${Math.round(prof)}.`,"co")}}
function csPlan(sh){const P=sh.at,co=S.co,m=curMonth();
 if(sh.divert!=null&&sh.divert!==P){csGo(sh,sh.divert);return}
 const budget=co.gold*.6,nz=(6-sh.captain.skill)*.06;let best=null;
 const cands=SEAN.filter(i=>i!==P).sort((a,b)=>dist(P,a)-dist(P,b)).slice(0,10);
 if(portIced(P,m)){sh.state="wait";sh.wait=3;return}
 for(const D of cands){const r=route(P,D),days=r.len/csSpeed(sh),eta=dateOf(S.day+Math.ceil(days));
  if(portIced(D,eta.m))continue;if(r.pts.some(p=>latOf(p.y)>68&&lonOf(p.x)>60)&&![7,8,9].includes(m))continue;
  const L=[];for(let j=0;j<GOODS.length;j++){if(window.__BLK&&window.__BLK.includes(j))continue;const b=priceOf(P,j)*1.12,s=priceOf(D,j)*.94*.82*(1+rnd(-nz,nz)*2);if(ECON[P][j].s<30*SC)continue;if(s-b>b*.4)L.push({j,b,mg:s-b})}
  if(!L.length)continue;L.sort((x,y)=>y.mg-x.mg);let cap=sh.cap,money=budget,profit=0;const plan=[];
  for(const g of L.slice(0,2)){const q=Math.min(cap,Math.floor(money/g.b),Math.floor((ECON[P][g.j].s-10*SC)*.25));if(q<=0)continue;plan.push({j:g.j,q});cap-=q;money-=q*g.b;profit+=q*g.mg}
  if(!plan.length)continue;const score=profit/(days+6);if(!best||score>best.score)best={D,plan,score}}
 if(!best){sh.state="wait";sh.wait=4;return}
 let tot=0;for(const g of best.plan){const k=ECON[P][g.j];let q=0,cost=0;while(q<g.q&&co.gold>=priceOf(P,g.j)&&k.s>8*SC){const p=Math.round(priceOf(P,g.j));co.gold-=p;cost+=p;k.s-=UNITS();q++}
  if(q){const c=sh.cargo[g.j];c.cost=(c.cost*c.q+cost)/(c.q+q);c.expect=Math.round(priceOf(best.D,g.j)*.94);c.q+=q;tot+=q}}
 if(!tot){sh.state="wait";sh.wait=3;return}
 csGo(sh,best.D);if(Math.random()<.4)log(`Судно «${sh.name}» (капитан ${sh.captain.name}) вышло из ${PORTS[P].n} в ${PORTS[best.D].n} с грузом ${tot} ед.`,"co")}
function csGo(sh,D){sh.route=route(sh.at,D);sh.dest=D;sh.d=0;sh.state="sail"}

/* ---------- РЕЧНЫЕ МАРШРУТЫ И КАРАВАНЫ ---------- */
let EDGES=[],ADJ=[];
function buildGraph(){EDGES=EDGE_DATA.map(([a,b,t,via])=>{const A=PORTS.findIndex(p=>p.n==a),B=PORTS.findIndex(p=>p.n==b);
 const pts=[{x:px(PORTS[A]),y:py(PORTS[A])},...via.map(([lo,la])=>({x:X(lo),y:Y(la)})),{x:px(PORTS[B]),y:py(PORTS[B])}];let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);
 return{a:A,b:B,type:t,pts,len,north:latOf((pts[0].y+pts[pts.length-1].y)/2)>48}});
 ADJ=PORTS.map(()=>[]);EDGES.forEach((e,k)=>{ADJ[e.a].push({k,to:e.b,fwd:true});ADJ[e.b].push({k,to:e.a,fwd:false})})}
function graphPath(a,b,mode){const n=PORTS.length,dd=new Array(n).fill(1e9),prev=new Array(n).fill(null),done=new Array(n).fill(false);dd[a]=0;
 for(let it=0;it<n;it++){let u=-1,bd=1e9;for(let i=0;i<n;i++)if(!done[i]&&dd[i]<bd){bd=dd[i];u=i}if(u<0)break;done[u]=true;if(u===b)break;
  for(const ed of ADJ[u]){const e=EDGES[ed.k];if(mode=="river"&&e.type!="river")continue;const nd=dd[u]+e.len;if(nd<dd[ed.to]){dd[ed.to]=nd;prev[ed.to]={from:u,ed}}}}
 if(a===b||dd[b]>=1e9)return null;const steps=[];let c=b;while(c!==a){const p=prev[c];steps.push(p);c=p.from}steps.reverse();
 const pts=[],kinds=[],ups=[];let north=false;
 steps.forEach((st,si)=>{const e=EDGES[st.ed.k],seg=st.ed.fwd?e.pts:e.pts.slice().reverse();if(si==0)pts.push(seg[0]);for(let i=1;i<seg.length;i++){pts.push(seg[i]);kinds.push(e.type);ups.push(st.ed.fwd)}if(e.north&&e.type=="river")north=true});
 const r=mk(pts);r.kinds=kinds;r.ups=ups;r.north=north;r.river=true;return r}
function segIdx(r,d){let i=1;while(i<r.cum.length-1&&r.cum[i]<d)i++;return i-1}
function reachable(a){const seen=new Set([a]),q=[a];while(q.length){const u=q.pop();ADJ[u].forEach(e=>{if(!seen.has(e.to)){seen.add(e.to);q.push(e.to)}})}seen.delete(a);return[...seen]}
function caravanSpeed(cv,dir){const r=cv.r,si=segIdx(r,cv.d),kind=r.kinds[si],up=(r.ups[si]!==(dir<0)),m=curMonth();let sp=kind=="road"?3.2:(up?4:7);if(kind=="road"&&[3,4,10,11].includes(m))sp*=.7;return{sp,kind}}
function caravanTick(){S.caravans=S.caravans.filter(cv=>caravanDay(cv))}
function caravanDay(cv){const dir=cv.state=="out"?1:-1,{sp:sp0,kind}=caravanSpeed(cv,dir),sp=sp0*CARSP;cv.d=Math.max(0,Math.min(cv.r.len,cv.d+dir*sp));
 if(kind=="road"&&Math.random()<.006){let l=0;const f=cv.state=="out"?cv.cargo:cv.ret;if(f)f.forEach(c=>{const x=Math.floor(c.q*.4);c.q-=x;l+=x});if(l)log(`Караван в сторону ${PORTS[cv.to].n} ограбили разбойники: потеряно ${l} ед. груза.`,"bad")}
 if(cv.state=="out"&&cv.d>=cv.r.len-1e-6){caravanFar(cv)}else if(cv.state=="back"&&cv.d<=1e-6){caravanHome(cv);return false}return true}
function caravanFar(cv){let rev=0;cv.cargo.forEach((c,j)=>{if(c.q>0){const r=sellUnits(cv.to,j,c.q,true);rev+=r.net}});const cap=cv.cap||CARAVAN_CAP;
 {const nP=Math.round(cap*.3*PORTS[cv.to].wealth/50);if(nP>0){const fp=nP*fareOf(pxd(cv.from,cv.to)*.6);rev+=fp;log(`🧳 Караван привёз в ${PORTS[cv.to].n} пассажиров: ${nP} (плата ${fp}).`,"co")}}
 let total=(cv.cash||0)+rev;cv.revenue=rev;if(cv.found&&S.co&&!S.offices[cv.to]){const oc=officeCost(cv.to);if(total>=oc){total-=oc;S.offices[cv.to]={stock:GOODS.map(()=>({q:0,cost:0,target:0})),mgr:null,cap:Math.round(500*vol()),hq:false};log(`🏢 Караван основал представительство компании в городе ${PORTS[cv.to].n}.`,"good")}else log(`Караван не смог основать представительство в ${PORTS[cv.to].n}: не хватило денег.`,"bad")}const budget=total*.8,cand=[];
 for(let j=0;j<GOODS.length;j++){if(!goodOn(j))continue;const b=priceOf(cv.to,j)*1.1,s=priceOf(cv.from,j)*.94*.85;if(s>b*1.15&&ECON[cv.to][j].s>12*SC)cand.push({j,mg:(s-b)/b})}
 cand.sort((a,b)=>b.mg-a.mg);cv.ret=GOODS.map(()=>({q:0,cost:0}));let left=cap,spent=0;const top=cand.slice(0,3),share=top.length?budget/top.length:0;
 for(const g of top){const k=ECON[cv.to][g.j];let q=0,cost=0;while(q<left&&cost+priceOf(cv.to,g.j)*1.05<=share&&k.s>8*SC){const p=Math.round(priceOf(cv.to,g.j)*1.05);cost+=p;k.s-=UNITS();q++}cv.ret[g.j]={q,cost:q?cost/q:0};left-=q;spent+=cost}
 cv.cash=total-spent;cv.state="back";log(`Караван прибыл в ${PORTS[cv.to].n} (${NATN[PORTS[cv.to].nat]}): выручка ${Math.round(rev)}, закуплено товаров на ${Math.round(spent)}. Идёт обратно.`,"co")}
function caravanHome(cv){const P=cv.from;let money=cv.cash||0,stored=0,sold=0;
 (cv.ret||[]).forEach((c,j)=>{if(c.q>0){let q=c.q;if(S.offices[P]){const x=storeOffice(P,j,q,c.cost,c.cost*1.3);stored+=x;q-=x}if(q>0){const r=sellUnits(P,j,q,!!S.co);money+=r.net;sold+=q}}});
 const toCo=!!S.offices[P]&&!!S.co;if(toCo)S.co.gold+=money;else S.gold+=money;
 const profit=money-cv.invested-cv.fee;log(`Караван вернулся в ${PORTS[P].n}: на склад доставлено ${stored} ед. товара${sold?`, продано на рынке ${sold} ед.`:""}; деньги ${Math.round(money)} зачислены ${toCo?"в казну компании":"вам"}. Прибыль ${Math.round(profit)}.`,profit>=0?"good":"bad");if(WIN.open)renderWin()}
function foundRow(){if(!S.co||CV.to==null||!PORTS[CV.to].inland||S.offices[CV.to])return"";return `<div class="srow"><label><input type="checkbox" ${CV.found?"checked":""} onchange="CV.found=this.checked;renderWin()"> Основать представительство компании в «${PORTS[CV.to].n}» (${officeCost(CV.to)} из капитала каравана)</label></div>`}
function cvBudget(d){CV.budget=Math.max(300,Math.min(Math.max(300,S.gold-CARAVAN_FEE),(CV.budget||1000)+d));renderWin()}
function sendCaravan(){if(busy()||CV.to==null)return;const from=S.port,r=graphPath(from,CV.to,"all");if(!r){log("Нет пути.","bad");return}
 const B=Math.max(0,Math.round(CV.budget||1000));if(B<300){log("Выделите на караван хотя бы 300 золота.","bad");return}
 if(S.gold<B+CARAVAN_FEE){log("Не хватает золота на найм и торговый капитал каравана.","bad");return}
 const fo=!!(CV.found&&S.co&&PORTS[CV.to].inland&&!S.offices[CV.to]);if(fo&&B<officeCost(CV.to)+300){log("На представительство и торговлю нужно больше капитала.","bad");return}S.gold-=B+CARAVAN_FEE;const cap=Math.max(CARAVAN_CAP,Math.min(400,Math.round(B/55))),cargo=GOODS.map(()=>({q:0,cost:0}));let left=cap,used=0;
 const cand=[];for(let j=0;j<GOODS.length;j++){if(!goodOn(j))continue;const b=priceOf(from,j)*buyMul(),s=priceOf(CV.to,j)*.94*.85;if(s>b*1.25&&ECON[from][j].s>10*SC)cand.push({j,mg:(s-b)/b})}
 cand.sort((a,b)=>b.mg-a.mg);const lim=B*.5,top=cand.slice(0,2);
 for(const g of top){const k=ECON[from][g.j],share=lim/top.length;let q=0,cost=0;while(q<left&&cost+priceOf(from,g.j)*buyMul()<=share&&k.s>8*SC){const p=Math.round(priceOf(from,g.j)*buyMul());cost+=p;k.s-=UNITS();q++}cargo[g.j]={q,cost:q?cost/q:0};used+=cost;left-=q}
 S.caravans.push({id:++S.cid,from,to:CV.to,r,d:0,state:"out",cargo,ret:null,cash:B-used,invested:B,fee:CARAVAN_FEE,cap,found:fo});
 const tot=cargo.reduce((a,c)=>a+c.q,0);log(`Караван из ${PORTS[from].n} отправлен в ${PORTS[CV.to].n}: капитал ${B}, закуплено ${tot} ед. товара.`,"co");render()}

/* ---------- ПЛАВАНИЕ ---------- */
const B0=i=>!!PORTS[i].pirate;
function onPortClick(i){if(S.over)return;if(S.mayor){if(i!==S.port){S.port=i;if(["yard","refit","pax","tavern"].includes(WIN.tab))WIN.tab="hall"}if(!WIN.tab)WIN.tab="hall";openWin();return}if(SAIL){log("Вы уже в пути. Нажмите «Отменить плавание», чтобы вернуться.","bad");return}
 if(i===S.port){openWin();return}
 if(ship().none){log("У вас нет корабля. Купите его на верфи (вкладка «Верфь»), нажав на свой порт.","bad");return}
 if(pNat()=="PI"&&!B0(i)){log("Порт не принимает корабль с пиратским флагом. Смените флаг в мастерской или идите в пиратский порт.","bad");return}
 const A=PORTS[S.port],B=PORTS[i],m=curMonth();let r;
 if(!A.inland&&!B.inland){
  if(portIced(S.port,m)){log(`Порт ${A.n} закован льдом — выход невозможен до оттепели. Можно переждать.`,"bad");return}
  r=route(S.port,i);const d=daysFor(r),eta=dateOf(S.day+d);
  if(portIced(i,eta.m)){log(`К прибытию (${MN[eta.m-1]}) порт ${B.n} будет во льдах. Дождитесь оттепели.`,"bad");return}
  if(r.pts.some(p=>latOf(p.y)>68&&lonOf(p.x)>60)&&![7,8,9].includes(m)){log("Северный морской путь вдоль Сибири свободен ото льда только в июле–сентябре.","bad");return}
 }else{
  r=graphPath(S.port,i,"river");
  if(!r){if(graphPath(S.port,i,"all")){log(`В ${B.n} можно добраться только караваном: откройте порт → «Караваны».`,"bad");CV.to=i;CV.load=GOODS.map(_=>0);openWin("caravan")}else log("Нет водного пути.","bad");return}
  if((S.prizes||[]).length){log("С захваченными кораблями на буксире нельзя идти по рекам: сначала продайте их.","bad");return}
  if(!ship().river){log(`${ship().n} слишком велик для рек. Нужен Баркас или Каравелла, либо отправьте караван.`,"bad");return}
  if(r.north&&[12,1,2,3].includes(m)){log("Реки скованы льдом до весны.","bad");return}}
 const d=daysFor(r);sfx.sailup();log(`Отплытие в ${B.n}, ориентировочно ${d} дн. пути${r.river?" (по реке)":""}.`);
 closeWin();SAIL={to:i,from:S.port,r,days:d,d:0,dp:0,vd:0,acc:0,back:false,pause:0,fx:null,dir:1};render();autosave();}
function cancelVoyage(){const s=SAIL;if(!s||s.back)return;
 if(s.d<pxDay()*.6){SAIL=null;log("Отплытие отменено, корабль остался в порту.");render();return}
 s.back=true;s.pause=0;s.fx=null;log(`Капитан приказал повернуть назад: возвращаемся в ${PORTS[s.from].n}.`,"bad");renderStatus();}
function stepSail(dt,now){if(!SAIL)return;const s=SAIL;
 if(s.pause){if(now<s.pause){s.vd=s.d;return}s.pause=0;s.fx=null;if(S.over){SAIL=null;render();return}}
 s.acc+=dt*GSPEED/DAYSEC;
 while(s.acc>=1&&!s.pause&&SAIL){s.acc-=1;dayAtSea(now);if(!SAIL)return;if(chkEnd())return}
 if(!SAIL)return;
 const f=Math.min(1,s.acc);s.vd=s.dp+(s.d-s.dp)*f;
 if(chkEnd())return}
function chkEnd(){const s=SAIL;if(!s||s.pause)return false;if(!s.back&&s.d>=s.r.len-1e-6){arrive();return true}if(s.back&&s.d<=1e-6){returnHome();return true}return false}
function dayAtSea(now){const s=SAIL,r=s.r,pos=pointAt(r,s.d),fwd=s.back?-pos.dx:pos.dx,lon=lonOf(pos.x),lat=latOf(pos.y);
 const w=rollWeather(lon,lat,fwd);let sm=1;
 if(r.river){const si=segIdx(r,s.d);sm=(r.ups[si]!==s.back)?.55:1.25;w.storm=.002;w.sp=1;w.zone=null}
 S.wx=r.river?"речное плавание":w.label;dayTick();
 s.dp=s.d;const st=pxDay()*w.sp*sm*towMul();s.d=Math.max(0,Math.min(r.len,s.d+(s.back?-st:st)));
 renderStatus();
 if(Math.random()<w.storm){const sev=rnd(.4,1.3)*(w.zone?1.2:1),dm=Math.round(rnd(6,20)*sev*(hT()=="sailor"?.75:1));if(!SET.god)S.hull-=dm;let msg=`Шторм${w.zone?" ("+w.zone.n+")":""}! Корпус −${dm}.`;
  if(sev>.85&&load()>0){const f=rnd(.1,.3);let lost=0;S.cargo=S.cargo.map(c=>{const l=Math.floor(c*f);lost+=l;return c-l});if(lost)msg+=` За борт смыло ${lost} ед. груза.`}
  if(sev>1.1&&S.crew>1&&Math.random()<.4){setCrew(S.crew-1);msg+=" Погиб матрос."}
  log(msg,"bad");sfx.thunder();if(S.hull<=0){end("Корабль затонул в шторме.");SAIL=null;return}
  s.pause=now+1400;s.fx="storm";renderStatus();return}
 let pp=r.river?.003:.0045+(load()>0?.003:0);if(!r.river)PZ.forEach(z=>{if(inZone(z,lon,lat))pp+=z.p*0.5});if((S.pirSafe||0)>S.day)pp*=.4;if(pNat()=="PI")pp=0;if(S.gov)pp*=Math.max(.3,1-domPct()/150);
 if(Math.random()<pp){startEncounter(mkPirate(),now)}}
function returnHome(){const p=SAIL.from;SAIL=null;S.port=p;log(`Вы вернулись в порт ${PORTS[p].n}.`);render();openWin("market")}
function arrive(){const t=SAIL.to;SAIL=null;S.port=t;
 let w=0;while(portIced(t,curMonth())&&w<200&&!S.over){dayTick();w++}
 if(w)log(`Порт ${PORTS[t].n} закрыт льдом: вы зимовали в бухте ${w} дн. (жалованье команде выплачено).`,"bad");
 if(S.over)return;
 log("Прибытие в "+PORTS[t].n+".","good");sfx.bell();seizure(t);paxArrive(t);courierArrive(t);
 if(S.quest&&S.quest.to===t){S.gold+=S.quest.reward;log(`Задание выполнено! Награда ${S.quest.reward}.`,"good");S.quest=null;}
 if(!S.quest&&Math.random()<.4){let to;do{to=SEAN[Math.floor(Math.random()*SEAN.length)]}while(to===t);
  S.quest={to,reward:Math.round((dist(t,to)*12+100)*wageK())};log(`Задание: доставить пассажира в ${PORTS[to].n} (награда ${S.quest.reward}).`);}
 render();openWin("market");autosave();}
function pirates(){const pg=Math.round(rnd(2,6)+S.day/160),ph=Math.round(rnd(40,90)+S.day/8);
 log(`Пираты! Пушки: ${pg}, прочность: ${ph}.`,"bad");
 const my=ship().guns*(hT()=="warrior"?1.3:1)*Math.min(1,S.crew/ship().crew)*(Math.random()+.5)*3,their=pg*(Math.random()+.5)*3;
 if(my>=ph*.6){const loot=Math.round(rnd(100,400));S.gold+=loot;S.hull-=Math.round(their);setCrew(S.crew-Math.round(Math.random()*2));
  log(`Победа! Добыча: ${loot}. Корпус −${Math.round(their)}.`,"good");}
 else{const lost=Math.round(rnd(30,70));S.cargo=S.cargo.map(c=>Math.floor(c*(1-lost/100)));
  const g=Math.round(S.gold*.2);S.gold-=g;S.hull-=Math.round(their*1.5);setCrew(S.crew-Math.ceil(Math.random()*3));
  log(`Поражение: потеряно ${lost}% груза и ${g} золота.`,"bad");}
 if(S.hull<=0){end("Пираты потопили ваш корабль.");}}
function end(m){S.over=true;log("КОНЕЦ: "+m+" Золото: "+S.gold,"bad");render();}

/* ---------- ИНТЕРФЕЙС ---------- */
function renderStatus(){const sh=ship(),cur=PORTS[S.port],m=curMonth(),se=seasonOf(m),H=S.hero,od=S.debts.some(overdue),en=Object.keys(S.enemies||{}).filter(c=>S.enemies[c]>S.day);
 const place=SAIL?(SAIL.back?"← "+PORTS[SAIL.from].n:"→ "+PORTS[SAIL.to].n)+" · "+Math.round(SAIL.back?SAIL.d:SAIL.r.len-SAIL.d)+" миль":cur.n;
 document.getElementById("status").innerHTML=`<div class="sl1"><span>${H.gender=="f"?"👩":"🧔"} <b>${H.name}</b></span><span>💰 <b>${goldTxt()}</b></span>${SAIL?"":`<span>📍 ${cur.n}</span>`}</div><div class="sl2"><span>📅 ${dateStr(S.day)} ${SEASICON[se]}</span>`+(S.quest?`<span title="Задание: доставить пассажира">📌 ${PORTS[S.quest.to].n}</span>`:"")+(en.length?`<span class="bad" title="${en.join(", ")}">⚔${en.length}</span>`:"")+(S.over?`<button onclick="location.reload()">Новая игра</button>`:"")+`</div>`;
 document.getElementById("detail").innerHTML=`🚢 <b>${sh.cn||sh.n}</b>: корпус ${S.hull}/${sh.hull}, команда ${S.crew}/${sh.crew}, трюм ${load()}/${sh.cap}<br>🏴 Флаг: ${NATN[pNat()]||"—"}<br>🌤 ${S.wx} · ${SEAS[se]}`+((S.prizes||[]).length?`<br>⛓ Захваченных кораблей на буксире: ${S.prizes.length}`:"")+(S.co?`<br>🏢 казна компании: <b>${Math.round(S.co.gold)}</b>`:"")+(loanTotal()?`<br>🏦 кредит: <b>${loanTotal()}</b>`:"")+(S.quest?`<br>📌 доставить пассажира в ${PORTS[S.quest.to].n} (+${S.quest.reward})`:"")+(en.length?`<br><span class="bad">⚔ враги: ${en.join(", ")}</span>`:"")+((S.pirSafe||0)>S.day?`<br>🏴‍☠ Пираты щадят вас до ${dateStr(S.pirSafe)}`:"");
 {const bd=document.getElementById("bdebt");if(bd)bd.textContent=od?"📜⚠":"📜"}
 {const br=document.getElementById("brail");if(br){br.style.display=dateOf(S.day).y>=1830?"inline-block":"none";br.textContent=(S.rail&&S.rail.offers.length)?"🚂"+S.rail.offers.length:"🚂"}}
 document.getElementById("bport").style.display=(!SAIL&&!S.over&&!WIN.open)?"inline-block":"none";
 {const b1=document.getElementById("bspd"),b2=document.getElementById("bpause");if(b1){b1.style.display=SAIL?"inline-block":"none";b1.textContent="⏩ ×"+GSPEED}if(b2){b2.style.display=SAIL?"inline-block":"none";b2.textContent=PAUSEMAN?"▶":"⏸"}}
 document.getElementById("bco").style.display=hasOffice()?"inline-block":"none";}
let DETON=false;function toggleDetail(){DETON=!DETON;document.getElementById("detail").style.display=DETON?"block":"none"}
function toggleLegend(){const l=document.getElementById("legend");l.style.display=l.style.display=="block"?"none":"block"}
window.addEventListener("keydown",e=>{if(e.key!=="Escape"||ENC)return;const d=document.getElementById("dlg");if(d.style.display=="flex")closeDlg();else if(WIN.open)closeWin()});
function render(){stateApply();renderStatus();if(WIN.open)renderWin()}
function openWin(tab){if(SAIL||S.over)return;const wasOpen=WIN.open&&!WIN.sea;WIN.open=true;WIN.at=S.port;WIN.sea=false;WIN.tab=(wasOpen&&tab)?tab:"map";renderWin();renderStatus()}
function closeWin(){WIN.open=false;document.getElementById("winbg").style.display="none";renderStatus()}
function openCompany(){if(!hasOffice())return;if(SAIL||S.over){WIN.open=true;WIN.at=S.port;WIN.tab="co";WIN.sea=true;renderWin();return}openWin("co")}
function stockLabel(r){return r<.15?["дефицит","#f77"]:r<.45?["мало","#fb7"]:r<1.1?["норма","#ddd"]:r<1.6?["много","#9d9"]:["избыток","#7f7"]}
const skl=n=>"★".repeat(n)+"☆".repeat(5-n);
function tabBtn(t,l){return `<button class="tab ${WIN.tab==t?"on":""}" onclick="WIN.tab='${t}';renderWin()">${l}</button>`}
function renderWin(){const bg=document.getElementById("winbg");if(!WIN.open){bg.style.display="none";return}
 bg.style.display="flex";const i=WIN.at,p=PORTS[i],body=document.getElementById("wbody"),sc=body.scrollTop;
 document.getElementById("whead").innerHTML=`<button onclick="openSettings()" title="Настройки" style="float:right;font-size:18px;padding:2px 10px;margin-left:8px">⚙</button>`+(S.debts.some(overdue)?`<div class="bad">⚠ Просрочен долг! Кредиторы могут отобрать часть груза.</div>`:"")+`<b style="font-size:18px">${p.n}${atWar(p.nat)?" ⚔":""}</b> · ${p.inland?"внутренний город":REG[p.r].n} · Процветание ${stars(p.wealth)} · 📅 ${dateStr(S.day)} · 🌤 ${S.wx} · 💰 <b>${goldTxt()}</b>${S.co?` · 🏢 казна <b>${Math.round(S.co.gold)}</b>`:""}`;
 const sea=WIN.sea&&SAIL;
 document.getElementById("wtabs").innerHTML=sea?tabBtn("co","🏢 Компания"):tabBtn("market","🛒 Рынок")+(S.mayor?"":tabBtn("yard","⚓ Верфь"))+(termOK()?tabBtn("term","🚆 Терминал"):"")+(dateOf(S.day).y>=1920?tabBtn("air","✈ Аэропорт"):"")+(S.mayor?"":tabBtn("tavern","🍺 Таверна"))+tabBtn("bank","🏦 Банк")+tabBtn("co","🏢 Компания")+tabBtn("hall",PORTS[S.port].pirate?"🏴 Совет капитанов":"🏛 Мэрия")+(S.gov?tabBtn("gov","👑 Губернатор"):"")+((S.mayor||S.gov||S.state)?tabBtn("hist","📜 История"):"")+(S.state?tabBtn("budget","💰 Бюджет"):"")+((S.mayor||S.gov||S.state||S.reign)?tabBtn("law","⚖ Законы"):""); 
 if(S.mayor&&["yard","refit","pax","tavern"].includes(WIN.tab))WIN.tab="hall";if(WIN.tab=="caravan"&&reachable(S.port).length<2)WIN.tab="market";
 const T_={pax:tabPax,term:tabTerm,air:tabAir,refit:tabRefit,bank:tabBank,market:tabMarket,yard:tabYard,tavern:tabTavern,ware:tabWare,co:tabCo,caravan:tabCaravan,hall:tabHall,gov:tabGov,biz:tabBiz,hist:tabHist,asn:tabAsn,law:tabLaw,budget:tabBudget};
 body.innerHTML=(T_[WIN.tab]||tabMarket)();body.scrollTop=sc;if(WIN.tab=="refit")drawPrev();
 document.getElementById("wfoot").innerHTML=sea?`<button onclick="WIN.sea=false;closeWin()">Закрыть</button>`:`<button onclick="waitDays(1)">Переждать 1 дн.</button><button onclick="waitDays(7)">7 дн.</button><button onclick="waitDays(30)">30 дн.</button><span style="flex:1"></span><button class="go" onclick="closeWin()">⚓ Выйти в море (выберите порт на карте)</button>`;}
function tabMarket(){const i=S.port;let m=`<table class="mkt"><tr><th>Товар</th><th>Купить</th><th>Продать</th><th>Склад порта</th><th>Трюм</th><th>Закуп</th><th></th></tr>`;
 GOODS.forEach((g,j)=>{if(!goodOn(j)||(window.__BLK&&window.__BLK.includes(j)&&!PORTS[i].pirate))return;const k=ECON[i][j],p=Math.round(priceOf(i,j)*buyMul()),sp=Math.round(priceOf(i,j)*.94*sellMul()),sl=stockLabel(k.s/S0),tr=p>k.prev*1.05?"<span class=bad>▲</span>":p<k.prev*.95?"<span class=good>▼</span>":"–";
  const col=p<g[1]*.92?"#9f9":p>g[1]*1.08?"#f99":"#fff";
  const dv=Math.round(priceOf(i,j)/g[1]*100-100);m+=`<tr><td title="Базовая цена ${g[1]}">${g[0]}</td><td style="color:${col}">${p}${Math.abs(dv)>=6?` <small>(${dv>0?"+":""}${dv}%)</small>`:""}</td><td>${sp}</td><td style="color:${sl[1]}">${Math.round(qOf(k))} · ${sl[0]}</td><td>${S.cargo[j]}</td><td>${S.cargo[j]?Math.round(S.paid[j]):"-"}</td><td>
  <button onclick="buy(${j},1)">+1</button><button onclick="buy(${j},10)">+10</button><button onclick="buy(${j},999)">макс</button>
  <button onclick="sell(${j},1)">−1</button><button onclick="sell(${j},10)">−10</button><button onclick="sell(${j},999)">всё</button>${S.offices[i]?`<button onclick="buyWare(${j},10)">📦+10</button><button onclick="buyWare(${j},999)">📦макс</button>${S.offices[i].stock[j].q>0?`<button onclick="sellWare(${j},10)">📦−10</button><button onclick="sellWare(${j},999)">📦все</button><button onclick="toShip(${j},10)">←борт</button>`:""}${S.cargo[j]>0?`<button onclick="toWare(${j},10)">→склад</button><button onclick="toWare(${j},999)">→всё</button>`:""}`:""}</td></tr>`});
 return warBanner()+contractBlock()+`<div class="info">Трюм ${load()}/${ship().cap}</div>`+m+`</table>`+newsBlock();}
function newsBlock(){const news=EV.filter(e=>e.i===S.port&&e.text);return `<h3>Новости порта</h3>`+(news.length?news.map(e=>`<div class="news">• ${e.text}</div>`).join(""):"<div class='hint'>Спокойно.</div>")}
function tabYard(){const sh=ship(),need=sh.hull-S.hull,P=PORTS[S.port],nat=P.nat,list=SHIPDB[nat];
 let h=debtBlock("yard")+warBanner()+prizeBlock()+`<h3>Ваш корабль: ${sh.n}</h3><p>Корпус ${S.hull}/${sh.hull} · трюм ${load()}/${sh.cap} · пушки ${sh.guns} · скорость ${sh.speed} · команда ${S.crew}/${sh.crew} · ${sh.river?"может ходить по рекам":"слишком велик для рек"}</p><button onclick="repair()">🔧 Починить (${need*3} зол.)</button>`;
 if(P.inland)return h+`<p class="hint">В этом городе нет большой верфи: новые корабли здесь не продаются.</p>`;
 h+=`<h3>Верфь: ${NATN[nat]}</h3><div class="hint">Здесь строят корабли своей страны. Старый корабль принимают за 50% цены.</div><table><tr><th>Тип</th><th>Трюм</th><th>Корпус</th><th>Пушки</th><th>Скорость</th><th>Команда</th><th>Реки</th><th>Цена</th><th></th></tr>`;
 list.forEach((x,k)=>{h+=`<tr><td>${x.n}</td><td>${x.cap}</td><td>${x.hull}</td><td>${x.guns}</td><td>${x.speed}</td><td>${x.crew}</td><td>${x.river?"да":"нет"}</td><td>${shipPrice(x)}</td><td><button onclick="askBuy(${k})">Купить</button></td></tr>`});
 h+=`</table>`;
 if(hasOffice()){h+=`<h3>Корабли компании</h3>`;
  if(!S.co)h+=`<div class="hint">Корабли для компании можно покупать после её открытия (раздел «Склад» во вкладке «Компания»).</div>`;
  else{h+=`<div class="hint">Корабль компании покупается отдельно. Капитаном назначается матрос с вашего корабля. Дальше капитан сам торгует за счёт казны компании.</div><table><tr><th>Тип</th><th>Трюм</th><th>Скорость</th><th>Цена</th><th></th></tr>`;
   list.forEach((x,k)=>{h+=`<tr><td>${x.n}</td><td>${x.cap}</td><td>${x.speed}</td><td>${Math.max(600,shipPrice(x))}</td><td><button onclick="YARD.buy=${k};renderWin()">Выбрать</button></td></tr>`});h+=`</table>`;
   if(YARD.buy!=null){h+=`<h3>Капитан для судна «${list[YARD.buy].n}»</h3><div class="hint">Выберите матроса со своего корабля:</div>`+S.sailors.map((s,k)=>`<div>${s.name} ${skl(s.skill)} <button onclick="buyCoShip(${YARD.buy},${k})">Назначить капитаном и купить</button></div>`).join("")}}}
 return h}
function tabTavern(){return debtBlock("tavern")+rumBlock()}
function crewBlock(){const t=tavern(S.port);
 let h=`<h3>⚓ Набор матросов</h3><div class="srow"><button onclick="hireAllSailors()">Набрать команду до полного состава</button></div><div class="info">Мест ${S.crew}/${ship().crew} · жалованье команды ${wage()}/день</div><table><tr><th>Имя</th><th>Опыт</th><th>Цена</th><th></th></tr>`;
 t.sailors.forEach((s,k)=>{h+=`<tr><td>${s.name}</td><td>${skl(s.skill)}</td><td>${s.price}</td><td>${S.crew>=ship().crew?`<button disabled>Нет мест</button>`:`<button onclick="hireSailor(${k})">Нанять</button>`}</td></tr>`});
 h+=t.sailors.length?"</table>":"</table><div class='hint'>Сегодня желающих нет.</div>";
 if(hasOffice()){h+=`<h3>Управляющие складов</h3><table><tr><th>Имя</th><th>Опыт</th><th>Найм</th><th>Жалованье</th><th></th></tr>`;
 t.mgrs.forEach((m,k)=>{h+=`<tr><td>${m.name}</td><td>${skl(m.skill)}</td><td>${m.price}</td><td>${m.wage}/день</td><td><button onclick="hireMgr(${k})">Нанять</button></td></tr>`});h+=`</table>`}
 return h}
function tabWare(){const P=S.port,o=S.offices[P];let h="";
 if(!o){const c=officeCost(P);return `<h3>Склада здесь нет</h3><p>Склад позволяет хранить товары в ${PORTS[P].n}. Купив склад, вы сможете открыть торговую компанию.</p><button onclick="buyOffice()">Купить склад за ${c}</button>`}
 h+=`<h3>${S.co?(o.hq?"Главный офис":"Офис"):"Склад"} в ${PORTS[P].n}</h3><div class="info">Занято ${officeLoad(o)}/${o.cap}</div>`;
 if(!S.co)h+=`<div style="margin:6px 0"><button onclick="askFound(${P})">Основать компанию здесь (${CO_COST})</button></div>`;
 const m=o.mgr!=null?S.managers.find(x=>x.id===o.mgr):null;
 h+=`<div style="margin:6px 0"><b>Управляющий:</b> `;
 if(m)h+=`${m.name} ${skl(m.skill)} (${m.wage}/день) <button onclick="unassignMgr()">Снять</button>`;
 else{const fr=S.managers.filter(x=>x.at==null);h+=fr.length?`<select id="mgrsel">${fr.map(x=>`<option value="${x.id}">${x.name} ${skl(x.skill)}</option>`).join("")}</select> <button onclick="assignMgr()">Назначить</button>`:`нет. Наймите управляющего в таверне.`}
 h+=`</div><div class="hint">Управляющий продаёт товары со склада, когда цена достигает целевой (её можно менять кнопками ±).</div>`;
 h+=`<table><tr><th>Товар</th><th>Корабль</th><th>Склад</th><th>В городе</th><th>Закуп</th><th>Цель</th><th>Цена сейчас</th><th></th></tr>`;
 GOODS.forEach((g,j)=>{const st=o.stock[j];if(!S.cargo[j]&&!st.q)return;
  h+=`<tr><td>${g[0]}</td><td>${S.cargo[j]}</td><td>${st.q}</td><td>${Math.round(qOf(ECON[P][j]))}</td><td>${st.q?Math.round(st.cost):"-"}</td><td>${st.q?Math.round(st.target)+` <button onclick="tgt(${j},-.1)">−</button><button onclick="tgt(${j},.1)">+</button>`:"-"}</td><td>${Math.round(priceOf(P,j)*.94)}</td><td>
  <button onclick="toWare(${j},10)">→склад 10</button><button onclick="toWare(${j},999)">всё</button> <button onclick="toShip(${j},10)">←на борт 10</button><button onclick="toShip(${j},999)">всё</button> <button onclick="sellWare(${j},10)">продать 10</button></td></tr>`});
 return h+`</table>`}
function tabCo(){const P=S.port,here=!!S.offices[P]&&!SAIL;
 if(!S.co)return `<h3>Торговая компания</h3><p>Компания открывается в любом вашем складе за ${CO_COST} золота. После этого склады становятся офисами, склад, где вы открыли компанию, — главным офисом. Можно покупать корабли компании с капитанами, которые сами торгуют, и нанимать управляющих. Город получает налоги и богатеет.</p>${here?`<button onclick="askFound(${P})">Основать компанию здесь (${CO_COST})</button>`:"<div class='hint'>Сначала купите склад (раздел «Склад» во вкладке «Компания»).</div>"}`;
 const co=S.co;let h=`<h3>«${co.name}»</h3><p>Главный офис: ${PORTS[co.hq].n} · Казна: <b>${Math.round(co.gold)}</b> · Налоги городам: ${Math.round(co.taxPaid)}</p>`;
 h+=here?`<div>Казна: <button onclick="deposit(100)">+100</button><button onclick="deposit(1000)">+1000</button><button onclick="deposit(99999)">внести всё</button> <button onclick="withdraw(100)">−100</button><button onclick="withdraw(1000)">−1000</button><button onclick="withdraw(99999)">забрать всё</button></div>`:`<div class="hint">Пополнять казну можно только в порту с вашим офисом. Капитаны покупают товары на деньги казны.</div>`;
 h+=`<h3>Офисы</h3><table><tr><th>Город</th><th>Статус</th><th>Процветание</th><th>Налоги</th><th>Управляющий</th><th>Запас</th></tr>`;
 for(const k in S.offices){const o=S.offices[k],m=o.mgr!=null?S.managers.find(x=>x.id===o.mgr):null;h+=`<tr><td>${PORTS[k].n}</td><td>${o.hq?"главный":"офис"}</td><td>${stars(PORTS[k].wealth)}</td><td>${Math.round(PORTS[k].taxes||0)}</td><td>${m?m.name:"—"}</td><td>${officeLoad(o)}/${o.cap}</td></tr>`}
 h+=`</table><h3>Корабли компании</h3>`;
 if(!co.ships.length)h+=`<div class="hint">Кораблей нет. Купите на верфи в морском порту.</div>`;
 else{h+=`<table><tr><th>Судно</th><th>Капитан</th><th>Состояние</th><th>Груз</th><th>Рейсов</th><th>Прибыль</th></tr>`;
  co.ships.forEach(sh=>{const st=sh.state=="sail"?`в пути в ${PORTS[sh.dest].n}${sh.divert!=null?" (на склад)":""}`:sh.state=="wait"?`ждёт в ${PORTS[sh.at].n}`:`в порту ${PORTS[sh.at].n}`;
   const cg=sh.cargo.map((c,j)=>c.q>0?`${GOODS[j][0]} ${c.q}`:"").filter(Boolean).join(", ")||"пусто";
   h+=`<tr><td>${sh.name} (${sh.def.n})</td><td>${sh.captain.name} ${skl(sh.captain.skill)}</td><td>${st}</td><td>${cg}</td><td>${sh.trips}</td><td>${Math.round(sh.profit)}</td></tr>`});h+=`</table>`}
 return h}
function tabCaravan(){const P=S.port;let h=`<h3>Караваны вглубь страны</h3><div class="hint">Вы выделяете деньги — товар в караван не грузится. Караван сам закупает выгодный товар здесь, продаёт его в городе назначения (в том числе в иностранных странах без выхода к морю), покупает там местные товары и возвращается: товары поступают на ваш склад (если он есть, иначе продаются на рынке), деньги идут в казну компании или вам. Найм: ${CARAVAN_FEE} зол. Зимой дороги медленнее, на дорогах возможны разбойники.</div>`;
 const rc=reachable(P).filter(i=>i!==P).sort((a,b)=>dist(P,a)-dist(P,b));
 if(!rc.length)h+=`<p>Из этого города нет рек и дорог вглубь страны. Караваны отправляются из Архангельска, Амстердама, Гамбурга, Данцига, Риги, Александрии, Басры, Хугли, Нинбо, Сен-Луи, Массауа, Сурата, Охотска, Килии и других городов у рек.</p>`;
 else{h+=`<div>Куда: `+rc.map(i=>{const r=graphPath(P,i,"all"),d=Math.round(r.len/4.5),f=PORTS[i].nat!=PORTS[P].nat?" · "+NATN[PORTS[i].nat]:"";return `<button class="${CV.to===i?"on":""}" onclick="CV.to=${i};renderWin()">${PORTS[i].n}${f} (~${d} дн.)</button>`}).join("")+`</div>`;
  if(CV.to!=null&&rc.includes(CV.to)){const B=CV.budget||1000;
   h+=`<div style="margin:8px 0">Торговый капитал: <b>${B}</b> зол. <button onclick="cvBudget(-1000)">−1000</button><button onclick="cvBudget(-100)">−100</button><button onclick="cvBudget(100)">+100</button><button onclick="cvBudget(1000)">+1000</button><button onclick="cvBudget(10000)">+10000</button></div>`;
   h+=foundRow();const here=ECON[P],dst=ECON[CV.to],list=GOODS.map((g,j)=>({j,mg:goodOn(j)?priceOf(CV.to,j)*.94*.85/Math.max(1,priceOf(P,j)*buyMul()):0})).filter(x=>x.mg>1.25).sort((a,b)=>b.mg-a.mg).slice(0,3);
   h+=`<div class="info">Выгодно везти туда: ${list.map(x=>GOODS[x.j][0]).join(", ")||"—"}. Итого с наймом: ${B+CARAVAN_FEE} зол. <button class="go" onclick="sendCaravan()">Отправить караван</button></div>`}}
 h+=`<h3>Ваши караваны в пути</h3>`;
 if(!S.caravans.length)h+=`<div class="hint">Нет.</div>`;else h+=S.caravans.map(cv=>`<div>${PORTS[cv.from].n} → ${PORTS[cv.to].n}: ${cv.state=="out"?"идёт туда":"возвращается"} (${Math.round(cv.d/cv.r.len*100)}%) · капитал ${Math.round(cv.invested||0)}</div>`).join("");
 return h}
/* ---------- МАСКА СУШИ И МАРШРУТЫ ---------- */
const CELL=5,GW=Math.round(MAPW/CELL),GH=Math.ceil(MAPH/CELL);let water=new Uint8Array(GW*GH),mainW=new Uint8Array(GW*GH),coast=new Uint8Array(GW*GH),mainCells=[];
function tracePoly(c,poly){poly.forEach(([lo,la],i)=>{i?c.lineTo(X(lo),Y(la)):c.moveTo(X(lo),Y(la))});c.closePath();}
function buildMask(){const c=document.createElement("canvas");c.width=MAPW;c.height=MAPH;const x=c.getContext("2d");
 x.fillStyle="#000";x.fillRect(0,0,MAPW,MAPH);x.fillStyle="#fff";LAND.forEach(p=>{x.beginPath();tracePoly(x,p);x.fill()});
 x.fillStyle="#000";WATER.forEach(p=>{x.beginPath();tracePoly(x,p);x.fill()});
 x.strokeStyle="#000";x.lineJoin="round";x.lineCap="round";
 LINES.forEach(([pts,w])=>{x.lineWidth=w;x.beginPath();pts.forEach(([lo,la],i)=>{i?x.lineTo(X(lo),Y(la)):x.moveTo(X(lo),Y(la))});x.stroke()});
 const d=x.getImageData(0,0,MAPW,MAPH).data;
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){water[gy*GW+gx]=d[((gy*CELL+2)*MAPW+gx*CELL+2)*4]<128?1:0}
 const st=[Math.floor(X(-9.6)/CELL)+Math.floor(Y(44.6)/CELL)*GW];mainW[st[0]]=1;
 while(st.length){const id=st.pop(),cx=id%GW,cy=(id/GW)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const a=cx+dx,b=cy+dy;if(a<0||b<0||a>=GW||b>=GH)continue;if(dx&&dy&&(!water[cy*GW+a]||!water[b*GW+cx]))continue;const n=b*GW+a;if(water[n]&&!mainW[n]){mainW[n]=1;st.push(n)}}}
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const id=gy*GW+gx;if(!mainW[id])continue;mainCells.push(id);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=gx+dx,b=gy+dy;if(a>=0&&b>=0&&a<GW&&b<GH&&!water[b*GW+a])coast[id]=1}}}
function snapPort(p){const cx=px(p)/CELL,cy=py(p)/CELL;let best=-1,bd=1e9;for(const id of mainCells){const a=id%GW,b=(id/GW)|0,d=(a+.5-cx)**2+(b+.5-cy)**2;if(d<bd){bd=d;best=id}}return best}
class Heap{constructor(){this.a=[]}push(f,i){const a=this.a;a.push([f,i]);let k=a.length-1;while(k>0){const p=(k-1)>>1;if(a[p][0]<=a[k][0])break;[a[p],a[k]]=[a[k],a[p]];k=p}}
 pop(){const a=this.a,t=a[0],l=a.pop();if(a.length){a[0]=l;let k=0;for(;;){let c=2*k+1;if(c>=a.length)break;if(c+1<a.length&&a[c+1][0]<a[c][0])c++;if(a[k][0]<=a[c][0])break;[a[k],a[c]]=[a[c],a[k]];k=c}}return t}
 get size(){return this.a.length}}
function astar(s,g){const N=GW*GH,gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),closed=new Uint8Array(N),h=new Heap();
 const gx=g%GW,gy=(g/GW)|0,H=id=>{const dx=Math.abs(id%GW-gx),dy=Math.abs(((id/GW)|0)-gy);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 gs[s]=0;h.push(H(s),s);
 while(h.size){const[,id]=h.pop();if(closed[id])continue;closed[id]=1;if(id===g)break;const cx=id%GW,cy=(id/GW)|0;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const a=cx+dx,b=cy+dy;if(a<0||b<0||a>=GW||b>=GH)continue;const n=b*GW+a;if(!mainW[n]||closed[n])continue;
   if(dx&&dy&&(!mainW[cy*GW+a]||!mainW[b*GW+cx]))continue;
   const c=gs[id]+(dx&&dy?1.414:1)+(coast[n]?1.2:0);if(c<gs[n]){gs[n]=c;from[n]=id;h.push(c+H(n),n)}}}
 const out=[];let k=g;if(from[g]<0&&g!==s)return[s,g].map(id=>({x:(id%GW+.5)*CELL,y:(((id/GW)|0)+.5)*CELL}));
 while(k!==-1){out.push({x:(k%GW+.5)*CELL,y:(((k/GW)|0)+.5)*CELL});k=from[k]}return out.reverse();}
function losOK(a,b){const n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/2);for(let i=0;i<=n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(!mainW[((y/CELL)|0)*GW+((x/CELL)|0)])return false}return true}
function smooth(pts){const out=[pts[0]];let i=0;while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!losOK(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out}
const RC={};let SNAP=[];
function route(a,b){const key=a*1000+b;if(RC[key])return RC[key];
 if(RC[b*1000+a]){const r=RC[b*1000+a],pts=[...r.pts].reverse();return RC[key]=mk(pts)}
 let pts=smooth(astar(SNAP[a],SNAP[b]));
 const A={x:px(PORTS[a]),y:py(PORTS[a])},B={x:px(PORTS[b]),y:py(PORTS[b])};
 pts=[A,...pts,B];return RC[key]=mk(pts)}
function mk(pts){const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));return{pts,cum,len:cum[cum.length-1]}}
function pointAt(r,d){d=Math.max(0,Math.min(r.len,d));let i=1;while(i<r.cum.length-1&&r.cum[i]<d)i++;const t=(d-r.cum[i-1])/((r.cum[i]-r.cum[i-1])||1),a=r.pts[i-1],b=r.pts[i];return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,dx:b.x-a.x,dy:b.y-a.y}}

/* ---------- КАРТА ---------- */
let BASE;
function buildBase(){const c=document.createElement("canvas");c.width=Math.round(MAPW*2.5);c.height=Math.round(MAPH*2.5);const x=c.getContext("2d"),R=mulberry(11);x.setTransform(2.5,0,0,2.5,0,0);const TC=document.createElement("canvas").getContext("2d");
 let g=x.createLinearGradient(0,0,0,MAPH);g.addColorStop(0,PAL.sea[0]);g.addColorStop(.5,PAL.sea[1]);g.addColorStop(1,PAL.sea[2]);x.fillStyle=g;x.fillRect(0,0,MAPW,MAPH);
 x.strokeStyle=PAL.wave;x.lineWidth=1;
 for(let i=0;i<2000;i++){const a=R()*MAPW,b=R()*MAPH,r=2+R()*3;x.beginPath();x.arc(a,b,r,Math.PI*1.15,Math.PI*1.85);x.stroke()}
 x.strokeStyle=PAL.grid;for(let lo=-170;lo<=180;lo+=10){x.beginPath();x.moveTo(X(lo),0);x.lineTo(X(lo),MAPH);x.stroke()}for(let la=-50;la<=80;la+=10){x.beginPath();x.moveTo(0,Y(la));x.lineTo(MAPW,Y(la));x.stroke()}
 const land=new Path2D();LAND.forEach(p=>{p.forEach(([lo,la],i)=>{i?land.lineTo(X(lo),Y(la)):land.moveTo(X(lo),Y(la))});land.closePath()});
 LANDPATH=land;x.save();x.lineJoin="round";[[16,.09],[11,.13],[7,.17],[3.5,.22]].forEach(([w,a])=>{x.strokeStyle="rgba("+PAL.halo+","+a+")";x.lineWidth=w;x.stroke(land)});x.restore();x.save();x.shadowColor=PAL.lsh;x.shadowBlur=10;x.fillStyle=PAL.land;x.fill(land);x.restore();
 x.save();x.clip(land);
 g=x.createLinearGradient(0,0,0,600);PAL.lg.forEach(([o,cl])=>g.addColorStop(o,cl));
 x.fillStyle=g;x.fillRect(0,0,MAPW,MAPH);
 const blob=(lo,la,rx,ry,col)=>{x.save();x.translate(X(lo),Y(la));x.scale(rx,ry);const q=x.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,col);q.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=q;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()};
 blob(12,24,150,48,"rgba(226,196,128,.95)");blob(-2,26,70,30,"rgba(226,196,128,.9)");blob(46,23,62,38,"rgba(228,200,134,.95)");blob(22,-23,40,30,"rgba(205,185,120,.8)");
 blob(105,42,80,28,"rgba(214,190,130,.85)");blob(62,35,60,28,"rgba(200,180,120,.7)");blob(88,33,60,22,"rgba(176,156,118,.85)");blob(70,27,26,14,"rgba(222,196,128,.8)");blob(45,7,22,14,"rgba(215,190,125,.7)");
 blob(20,0,80,40,"rgba(30,110,60,.55)");blob(105,12,50,35,"rgba(30,115,65,.5)");blob(115,-2,60,22,"rgba(30,115,65,.5)");
 blob(-108,31,60,22,"rgba(214,190,130,.8)");blob(-69,-10,90,40,"rgba(30,110,60,.55)");blob(-68,-45,35,28,"rgba(205,185,120,.7)");blob(-100,38,70,30,"rgba(190,205,120,.5)");blob(-90,17,35,15,"rgba(30,115,65,.45)");blob(-70,-22,18,25,"rgba(222,196,128,.8)");blob(-118,38,18,22,"rgba(214,190,130,.6)");
 const tri=(a,b,s)=>{x.fillStyle=PAL.mt[0];x.beginPath();x.moveTo(a,b-s*1.4);x.lineTo(a-s,b+s*.6);x.lineTo(a,b+s*.6);x.fill();x.fillStyle=PAL.mt[1];x.beginPath();x.moveTo(a,b-s*1.4);x.lineTo(a+s,b+s*.6);x.lineTo(a,b+s*.6);x.fill();x.fillStyle="rgba(255,255,255,.85)";x.beginPath();x.moveTo(a,b-s*1.4);x.lineTo(a-s*.35,b-s*.7);x.lineTo(a+s*.35,b-s*.7);x.fill()};
 const RANGES=[[[6,45.5],[10,46.5],[14,47]],[[-2,43],[3,42.6]],[[18,49],[23,48.5],[25,46]],[[59,68],[60,60],[58,54]],[[38,44],[47,42]],[[-8,31],[-2,33],[7,35]],[[75,34],[85,28],[95,28]],[[70,41],[85,43]],[[85,50],[95,50]],[[36,12],[40,7]],[[46,35],[54,28]],[[73.5,18],[76,9]],[[8,62],[14,66],[20,69]],[[78,36],[95,36]],[[95,52],[110,51]],[[115,56],[135,57]],[[125,66],[135,62]],[[68,36],[73,35]],[[28,-30],[31,-25]],[[100,26],[103,31]],[[127,50],[133,42]],[[-125,60],[-115,52],[-110,44],[-107,37]],[[-77,8],[-78,-2],[-77,-12],[-70,-20],[-70,-33],[-72,-45],[-73,-52]],[[-83,35],[-78,39],[-72,44]],[[-108,28],[-104,22],[-99,17]],[[-45,-15],[-42,-22]]];
 const tops=[];RANGES.forEach(pts=>{for(let i=0;i<pts.length-1;i++){const x1=X(pts[i][0]),y1=Y(pts[i][1]),x2=X(pts[i+1][0]),y2=Y(pts[i+1][1]),k=Math.ceil(Math.hypot(x2-x1,y2-y1)/4);for(let j=0;j<k;j++){const t=j/k;tops.push([x1+(x2-x1)*t+(R()-.5)*9,y1+(y2-y1)*t+(R()-.5)*9,3+R()*3.5])}}});
 const treeZone=[[25,170,50,66,.9,"#5d6b38"],[-8,40,43,58,.35,"#6a7a3e"],[8,30,-8,8,.55,"#556f38"],[95,120,5,25,.4,"#5c7a3e"],[100,120,-8,6,.7,"#556f38"],[-130,-60,50,62,.7,"#5d6b38"],[-95,-68,35,50,.5,"#6a7a3e"],[-75,-50,-10,5,.8,"#556f38"],[-92,-78,8,17,.5,"#556f38"]];
 treeZone.forEach(([l1,l2,a1,a2,dn,col])=>{const n=Math.round((l2-l1)*(a2-a1)*dn*1.6);x.fillStyle=col;for(let i=0;i<n;i++){const a=X(l1+R()*(l2-l1)),b=Y(a1+R()*(a2-a1));if(!TC.isPointInPath(land,a,b))continue;x.globalAlpha=.75;x.beginPath();x.moveTo(a,b-3);x.lineTo(a-2,b+1);x.lineTo(a+2,b+1);x.fill()}});x.globalAlpha=1;
 tops.sort((p,q)=>p[1]-q[1]).forEach(t=>tri(...t));
 const RIV=[[[31,30.5],[32.5,25],[32.6,20],[33.5,15.5],[32.5,10],[31.5,4]],[[34,57],[42,57],[45,52],[47,46]],[[31,53],[33,49],[32,46.5]],[[8.5,48],[16,48],[22,44.5],[29.5,45]],[[8,47],[7.5,50],[6,52]],[[80,52],[73,60],[69,66.5]],[[95,52],[88,60],[86.5,67.5],[83,72]],[[108,55],[120,62],[127,70],[127,72]],[[115,53],[127,50],[135,48],[140,52]],[[100,30],[110,30],[115,31],[121,31.5]],[[102,36],[110,40],[112,35],[118,37.5]],[[78,30],[85,26],[89,23]],[[75,34],[72,28],[68,24]],[[100,22],[105,15],[106,10]],[[41,38],[44,33],[47.5,30.5]],[[28,-8],[25,0],[18,-3],[13,-6]],[[-10,11],[-4,17],[3,15],[6,10],[6,5]],[[-95,47],[-91,42],[-90,35],[-91,30],[-89.2,29.1]],[[-73,-4],[-65,-3.5],[-58,-2.5],[-50,-1]],[[-55,-24],[-58,-30],[-58.3,-34.5]],[[-80,43],[-74,45.5],[-70,47],[-66,49]],[[-67,3],[-64,8],[-61,9]],[[-74,43],[-74,40.7]]];
 x.strokeStyle=PAL.river;x.lineWidth=1.5;x.lineJoin="round";RIV.forEach(r=>{x.beginPath();r.forEach(([lo,la],i)=>{const a=X(lo)+(i%2?1.5:-1.5),b=Y(la);i?x.lineTo(a,b):x.moveTo(a,b)});x.stroke()});
 g=x.createLinearGradient(0,0,0,40);g.addColorStop(0,"rgba(255,255,255,.35)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,MAPW,40);
 x.restore();
 const sea=PAL.sea1;x.fillStyle=sea;x.strokeStyle=sea;x.lineJoin="round";x.lineCap="round";
 WATER.forEach(p=>{x.beginPath();tracePoly(x,p);x.fill()});
 LINES.forEach(([pts,w])=>{x.lineWidth=w;x.beginPath();pts.forEach(([lo,la],i)=>{i?x.lineTo(X(lo),Y(la)):x.moveTo(X(lo),Y(la))});x.stroke()});
 x.strokeStyle=PAL.coast;x.lineWidth=1.3;x.stroke(land);
 x.strokeStyle="rgba(255,255,255,.35)";x.lineWidth=3;x.globalCompositeOperation="destination-over";x.globalCompositeOperation="source-over";
 x.textAlign="center";x.fillStyle=PAL.ll;x.font="italic 15px Georgia";try{x.letterSpacing="8px"}catch(e){}
 [["РОССИЯ",1080,90],["ЕВРОПА",820,150],["АФРИКА",940,390],["АЗИЯ",1270,170],["КИТАЙ",1470,290],["ИНДИЯ",1310,330],["АРАВИЯ",1080,300],["СЕВЕРНАЯ АМЕРИКА",X(-105),Y(46)],["ЮЖНАЯ АМЕРИКА",X(-60),Y(-14)]].forEach(t=>x.fillText(t[0],t[1],t[2]));
 try{x.letterSpacing="3px"}catch(e){}x.fillStyle=PAL.ls;x.font="italic 13px Georgia";
 const sea1=[["Атлантический океан",X(-38),Y(32)],["Тихий океан",X(-135),Y(18)],["Карибское море",X(-76),Y(15.5)],["Мексиканский залив",X(-90),Y(25)],["Саргассово море",X(-58),Y(27)],["Северное море",X(3),Y(57)],["Средиземное море",X(18),Y(34.3)],["Индийский океан",X(75),Y(-8)],["Аравийское море",X(64),Y(14)],["Южно-Китайское море",X(113),Y(12)],["Тихий океан",X(163),Y(30)],["Карское море",X(78),Y(75)],["Баренцево море",X(45),Y(73)],["Море Лаптевых",X(122),Y(76.5)],["Охотское море",X(150),Y(55)],["Бенгальский залив",X(88),Y(14)],["Японское море",X(137),Y(40)],["Чёрное море",X(34),Y(43.5)]];
 sea1.forEach(([t,a,b])=>{x.font=t.length>14&&a<400?"italic 12px Georgia":"italic 13px Georgia";x.fillText(t,a,b)});
  try{x.letterSpacing="0px"}catch(e){}
 // компас
 x.save();x.translate(110,545);x.strokeStyle=PAL.cs;x.fillStyle=PAL.cf;x.lineWidth=1.2;x.beginPath();x.arc(0,0,38,0,7);x.stroke();x.beginPath();x.arc(0,0,30,0,7);x.stroke();
 for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%4==0?46:i%2==0?30:20,w=i%4==0?7:4;x.fillStyle=i%4==0?PAL.ca:PAL.cb;x.beginPath();x.moveTo(Math.cos(a)*r,Math.sin(a)*r);x.lineTo(Math.cos(a+.25)*w,Math.sin(a+.25)*w);x.lineTo(0,0);x.lineTo(Math.cos(a-.25)*w,Math.sin(a-.25)*w);x.closePath();x.fill()}
 x.fillStyle=PAL.ct;x.font="bold 13px Georgia";x.textAlign="center";x.fillText("С",0,-52);x.fillText("Ю",0,62);x.fillText(LANG=="ru"?"В":"E",56,5);x.fillText("З",-56,5);x.restore();
 x.strokeStyle=PAL.ct;x.fillStyle=PAL.ct;x.lineWidth=2;x.beginPath();{const sx=MAPW-260,sy=MAPH-15;x.moveTo(sx,sy);x.lineTo(sx+100,sy);x.moveTo(sx,sy-4);x.lineTo(sx,sy+4);x.moveTo(sx+100,sy-4);x.lineTo(sx+100,sy+4);x.stroke();x.font="11px Georgia";x.textAlign="center";x.fillText("20°",sx+50,sy-7)}
 const v=x.createRadialGradient(MAPW/2,MAPH/2,500,MAPW/2,MAPH/2,1100);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,PAL.vig);x.fillStyle=v;x.fillRect(0,0,MAPW,MAPH);if(PAL.paper)for(let i=0;i<5000;i++){x.fillStyle="rgba(110,80,40,"+(.03+R()*.06)+")";x.fillRect(R()*MAPW,R()*MAPH,1+R()*2,1+R()*2)}if(PAL.paper)for(let i=0;i<12;i++){const g2=x.createRadialGradient(0,0,0,0,0,1);g2.addColorStop(0,"rgba(120,80,30,.10)");g2.addColorStop(1,"rgba(120,80,30,0)");x.save();x.translate(R()*MAPW,R()*MAPH);x.scale(30+R()*60,20+R()*40);x.fillStyle=g2;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()}
 if(PAL.cart){x.save();x.fillStyle="rgba(235,222,180,.92)";x.strokeStyle="#4a2c12";x.lineWidth=2;x.fillRect(40,50,250,48);x.strokeRect(40,50,250,48);x.lineWidth=.8;x.strokeRect(45,55,240,38);x.fillStyle="#4a2c12";x.textAlign="center";x.font="italic bold 14px Georgia";x.fillText("Новая карта торговых путей",165,72);x.font="italic 11px Georgia";x.fillText("Anno Domini MDCXL · Путь Торговца",165,88);x.restore();}
 x.strokeStyle=PAL.fr[0];x.lineWidth=16;x.strokeRect(0,0,MAPW,MAPH);x.strokeStyle=PAL.fr[1];x.lineWidth=2;x.strokeRect(10,10,MAPW-20,MAPH-20);x.strokeStyle=PAL.fr[0];x.lineWidth=1;x.strokeRect(14,14,MAPW-28,MAPH-28);[[14,14],[MAPW-14,14],[14,MAPH-14],[MAPW-14,MAPH-14]].forEach(([a,b])=>{x.fillStyle=PAL.fr[1];x.beginPath();x.arc(a,b,7,0,7);x.fill();x.strokeStyle=PAL.fr[0];x.lineWidth=1.5;x.stroke()})
 BASE=c;}

/* ---------- КОРАБЛИ ---------- */

function drawFlag(c,col,x,y,f){const w=11,h=7,x0=x-w,R=(a,b,cw,ch,cl)=>{c.fillStyle=cl;c.fillRect(x0+a,y+b+f*.3,cw,ch)},n=col.nat;
 if(!n){c.fillStyle=col.flag;c.beginPath();c.moveTo(x,y);c.lineTo(x-9,y+2+f);c.lineTo(x,y+4);c.fill();return}
 const cir=(cx,cy,r,cl)=>{c.fillStyle=cl;c.beginPath();c.arc(x0+cx,y+cy+f*.3,r,0,7);c.fill()};
 if(n=="EN"){R(0,0,w,h,"#fff");R(0,h/2-1,w,2,"#d22");R(w/2-1,0,2,h,"#d22")}
 else if(n=="NL"){R(0,0,w,h/3,"#e87a1c");R(0,h/3,w,h/3,"#fff");R(0,2*h/3,w,h/3+.3,"#21468b")}
 else if(n=="ES"){R(0,0,w,h,"#f4eed0");c.strokeStyle="#c22";c.lineWidth=1.3;c.beginPath();c.moveTo(x0+1,y+1+f*.3);c.lineTo(x0+w-1,y+h-1+f*.3);c.moveTo(x0+w-1,y+1+f*.3);c.lineTo(x0+1,y+h-1+f*.3);c.stroke()}
 else if(n=="PT"){R(0,0,w,h,"#fff");R(w/2-1,0,2,h,"#2a4aa8");R(0,h/2-1,w,2,"#2a4aa8")}
 else if(n=="FR"){R(0,0,w,h,"#f8f6ee");cir(w/2,h/2,1.6,"#d6b84a")}
 else if(n=="RU"){R(0,0,w,h/3,"#fff");R(0,h/3,w,h/3,"#2a5ab0");R(0,2*h/3,w,h/3+.3,"#d22")}
 else if(n=="SE"){R(0,0,w,h,"#1f5fb4");R(0,h/2-1,w,2,"#f2c230");R(w*.3,0,2,h,"#f2c230")}
 else if(n=="DK"){R(0,0,w,h,"#c8102e");R(0,h/2-1,w,2,"#fff");R(w*.3,0,2,h,"#fff")}
 else if(n=="HA"){R(0,0,w,h/2,"#c8102e");R(0,h/2,w,h/2,"#fff")}
 else if(n=="IT"){R(0,0,w,h,"#b3202a");R(w/2-2,h/2-2,4,4,"#d9b04a")}
 else if(n=="OT"){R(0,0,w,h,"#c8102e");cir(w*.45,h/2,2.5,"#fff");cir(w*.55,h/2,2,"#c8102e")}
 else if(n=="AR"){R(0,0,w,h,"#1f7a3a");R(0,h/2-1,w,2,"#fff")}
 else if(n=="IN"){R(0,0,w,h/2,"#e8902a");R(0,h/2,w,h/2+.3,"#2a8a3a")}
 else if(n=="SEA"){R(0,0,w,h,"#c8302a");cir(w/2,h/2,2,"#fff")}
 else if(n=="CN"){R(0,0,w,h,"#e8c33a");cir(w/2,h/2,2,"#c8302a")}
 else if(n=="JP"){R(0,0,w,h,"#fff");cir(w/2,h/2,2.2,"#d22")}
 else if(n=="CO"){R(0,0,w,h,"#e8c33a");R(0,h/2-1,w,2,"#2a5ab0")}
 else if(n=="PI"){R(0,0,w,h,"#111");cir(w/2,h/2-.5,1.6,"#fff");c.strokeStyle="#fff";c.lineWidth=.8;c.beginPath();c.moveTo(x0+w/2-2.5,y+h-1.5+f*.3);c.lineTo(x0+w/2+2.5,y+h-.5+f*.3);c.stroke()}
 else if(n=="US"){for(let i=0;i<7;i++)R(0,i*h/7,w,h/7+.2,i%2?"#fff":"#c8302a");R(0,0,w*.45,h*.55,"#2a3f8f")}else if(n=="BR"){R(0,0,w,h,"#2a8a3a");R(w/2-3.5,h/2-2.5,7,5,"#f2c230");cir(w/2,h/2,1.6,"#2a4aa8")}else if(n=="LA"){R(0,0,w,h/3,"#74acdf");R(0,h/3,w,h/3,"#fff");R(0,2*h/3,w,h/3+.3,"#74acdf")}else if(n=="AS"){R(0,0,w,h,"#ece6d6");cir(w/2,h/2,2.4,"#b3202a")}
 else if(n=="YOU"&&(col.fl||(S&&S.state))){const f=col.fl||S.state.fl;if(f[3]==1){R(0,0,w/3,h,f[0]);R(w/3,0,w/3,h,f[1]);R(2*w/3,0,w/3+.3,h,f[2])}else if(f[3]==2){R(0,0,w,h,f[0]);R(0,h/2-1,w,2,f[1]);R(w*.3,0,2,h,f[1])}else{R(0,0,w,h/3,f[0]);R(0,h/3,w,h/3,f[1]);R(0,2*h/3,w,h/3+.3,f[2])}}else{R(0,0,w,h,col.flag)}
 c.strokeStyle="rgba(0,0,0,.55)";c.lineWidth=.6;c.strokeRect(x0,y+f*.3,w,h)}

/* ---------- ЭПОХИ, ГОРОДА, КАНАЛЫ ---------- */
Object.entries({US:"EN",BR:"PT",LA:"ES",AS:"AR"}).forEach(([k,s])=>{SHIPDB[k]=JSON.parse(JSON.stringify(SHIPDB[s])).map(d=>{d.col.nat=k;return d})});
const ERAS=[{y:1640},{y:1700,nm:["Шнява","Бриг","Фрегат","Линейный корабль"],lk:[0,4,2,3],m:[1.3,1.4,1.08,1.4,1.2,1.4]},{y:1780,nm:["Шхуна","Бриг","Фрегат","Ост-индиец"],lk:[0,4,2,3],m:[1.8,1.8,1.2,1.7,1.3,4]},{y:1840,nm:["Шхуна-клипер","Пароходофрегат","Чайный клипер","Колёсный пароход"],lk:[0,8,3,8],m:[3,2.6,1.9,1.3,.9,3.5]},{y:1880,nm:["Каботажный пароход","Грузовой пароход","Океанский пароход","Пассажирский лайнер"],lk:[9,9,10,10],m:[8,4,2.8,.8,.5,11]},{y:1930,nm:["Теплоход-сухогруз","Балкер","Танкер","Океанский лайнер"],lk:[10,10,10,10],m:[8,6,3.6,.4,.3,15]},{y:1970,nm:["Фидерное судно","Контейнеровоз","Супертанкер","Мегаконтейнеровоз"],lk:[11,11,11,11],m:[14,9,4.5,.25,.15,13]}];
const SHIPDB0=JSON.parse(JSON.stringify(SHIPDB));
function transSync(){const y=dateOf(S.day).y;if(y<1908){CARAVAN_CAP=40;CARAVAN_FEE=120;CARSP=1}else if(y<1950){CARAVAN_CAP=110;CARAVAN_FEE=350;CARSP=2.5}else{CARAVAN_CAP=250;CARAVAN_FEE=800;CARSP=4}}
function applyEra(ei){const E=ERAS[ei];for(const n in SHIPDB0)SHIPDB[n]=SHIPDB0[n].map((d,t)=>{const c=JSON.parse(JSON.stringify(d));if(!E.nm)return c;const m=E.m;return Object.assign(c,{n:E.nm[t],look:E.lk[t],cap:Math.round(d.cap*m[0]),hull:Math.round(d.hull*m[1]),speed:Math.round(d.speed*m[2]),guns:Math.max(1,Math.round(d.guns*m[3])),crew:Math.max(2,Math.round(d.crew*m[4])),price:Math.round(d.price*m[5]/10)*10,river:d.river&&ei<4})})}
const eraOf=y=>{let k=0;ERAS.forEach((e,i)=>{if(y>=e.y)k=i});return k};
const vol=()=>{const e=ERAS[(typeof S!="undefined"&&S&&S.era)||0];return e&&e.m?e.m[0]:1},wageK=()=>{const e=ERAS[(typeof S!="undefined"&&S&&S.era)||0];return e&&e.m?e.m[5]:1};
function eraSync(announce){styleSync(announce);transSync();const E=eraOf(dateOf(S.day).y);if(S.era!==E){S.era=E;applyEra(E);DAYSEC=9*Math.max(1,(ERAS[E].m?ERAS[E].m[2]:1)/2);if(S.offices)Object.values(S.offices).forEach(o=>{o.cap=Math.max(o.cap||500,Math.round(500*vol()))});if(announce&&E>0)log("⚓ Новая эпоха в судостроении: на верфях появились новые типы судов.","hist")}}
function applyPorts(){const t=dateOf(S.day),k=t.y*12+t.m-1;PORTS.forEach(p=>{if(p.from||p.until)p.off=(p.from&&k<wk(p.from[0],p.from[1]))||(p.until&&k>=wk(p.until[0],p.until[1]))});SEAN.length=0;SEA.forEach(i=>{if(!PORTS[i].pirate&&!PORTS[i].off)SEAN.push(i)})}
const LINESBASE=LINES.length,CAN={panama:0},CANALS={panama:[[-79.55,9.7],[-79.55,8.5]]};
function floodMain(){const st=[Math.floor(X(-9.6)/CELL)+Math.floor(Y(44.6)/CELL)*GW];mainW[st[0]]=1;
 while(st.length){const id=st.pop(),cx=id%GW,cy=(id/GW)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const a=cx+dx,b=cy+dy;if(a<0||b<0||a>=GW||b>=GH)continue;if(dx&&dy&&(!water[cy*GW+a]||!water[b*GW+cx]))continue;const n=b*GW+a;if(water[n]&&!mainW[n]){mainW[n]=1;st.push(n)}}}
 for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++){const id=gy*GW+gx;if(!mainW[id])continue;mainCells.push(id);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=gx+dx,b=gy+dy;if(a>=0&&b>=0&&a<GW&&b<GH&&!water[b*GW+a])coast[id]=1}}}
function openCanal(k){if(CAN[k])return;CAN[k]=1;const pts=CANALS[k];LINES.push([pts,5]);
 for(let i=1;i<pts.length;i++){const x1=X(pts[i-1][0]),y1=Y(pts[i-1][1]),x2=X(pts[i][0]),y2=Y(pts[i][1]),n=Math.ceil(Math.hypot(x2-x1,y2-y1)/2);for(let j=0;j<=n;j++){const x=x1+(x2-x1)*j/n,y=y1+(y2-y1)*j/n,cx=Math.floor(x/CELL),cy=Math.floor(y/CELL);for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const a=cx+dx,b=cy+dy;if(a>=0&&b>=0&&a<GW&&b<GH)water[b*GW+a]=1}}}
 mainW.fill(0);coast.fill(0);mainCells.length=0;floodMain();Object.keys(RC).forEach(q=>delete RC[q]);SNAP=PORTS.map(snapPort);buildBase()}
function closeCanals(){CAN.panama=0;LINES.length=LINESBASE;mainW.fill(0);coast.fill(0);mainCells.length=0;buildMask();Object.keys(RC).forEach(q=>delete RC[q]);SNAP=PORTS.map(snapPort);buildBase()}
function applyCanals(){const t=dateOf(S.day),k=t.y*12+t.m-1,wp=k>=wk(1914,8);if(CAN.panama&&!wp)closeCanals();if(wp)openCanal("panama")}
function drawSteam(c,type,col,t){const smoke=(x,y)=>{c.fillStyle="rgba(70,70,70,.55)";for(let i=0;i<4;i++){const k=((t*.9+i*.25)%1);c.globalAlpha=.55*(1-k);c.beginPath();c.arc(x-k*12,y-k*16-i*1.5,1.8+k*4,0,7);c.fill()}c.globalAlpha=1};
 const hg=c.createLinearGradient(0,-4,0,9);hg.addColorStop(0,col.hull);hg.addColorStop(1,col.hull2);c.fillStyle=hg;c.strokeStyle="#1b1b1b";c.lineWidth=1;
 c.beginPath();c.moveTo(-21,-4);c.lineTo(-20,6);c.lineTo(14,8);c.lineTo(24,-4);c.closePath();c.fill();c.stroke();c.fillStyle="#b3332a";c.fillRect(-20.4,3,34,1.6);c.fillStyle="#efe6cf";c.fillRect(-21,-4.5,45,1.3);
 if(type==9){c.fillStyle="#f3ecd6";c.fillRect(-8,-11,14,7);c.strokeRect(-8,-11,14,7);c.fillRect(-4,-15,6,4);c.fillStyle=col.hull2;c.fillRect(-2,-22,5,11);c.fillStyle="#b3332a";c.fillRect(-2,-17,5,2);smoke(0,-22);c.strokeStyle="#3d2a18";c.lineWidth=1.4;c.beginPath();c.moveTo(14,-4);c.lineTo(14,-19);c.moveTo(-14,-4);c.lineTo(-14,-17);c.stroke();drawFlag(c,col,14,-19,Math.sin(t*6)*1.5)}
 else if(type==10){c.fillStyle="#f3ecd6";c.fillRect(-18,-13,10,9);c.strokeRect(-18,-13,10,9);c.fillRect(-16,-17,6,4);c.fillStyle=col.hull2;c.fillRect(-12,-22,4,9);c.fillStyle="#b3332a";c.fillRect(-12,-18,4,2);smoke(-10,-22);c.strokeStyle="#555";c.lineWidth=1;for(const x of[-2,8]){c.beginPath();c.moveTo(x,-4);c.lineTo(x,-14);c.lineTo(x+7,-5);c.stroke()}c.fillStyle="#6b5a3a";c.fillRect(-6,-6,4,2);c.fillRect(4,-6,4,2);c.fillRect(13,-6,4,2);c.strokeStyle="#3d2a18";c.beginPath();c.moveTo(18,-4);c.lineTo(18,-17);c.stroke();drawFlag(c,col,18,-17,Math.sin(t*6)*1.5)}
 else{const cc=["#c0392b","#2874a6","#d4ac0d","#27ae60","#8e44ad","#d35400"];for(let r=0;r<3;r++)for(let k=0;k<6;k++){c.fillStyle=cc[(r*3+k*2)%6];c.fillRect(-6+k*4.4,-9-r*3.4+2.4,4,3.2)}c.fillStyle="#f3ecd6";c.fillRect(-19,-17,8,13);c.strokeRect(-19,-17,8,13);c.fillStyle="#7bb";c.fillRect(-18,-15,6,2);drawFlag(c,col,-15,-17,Math.sin(t*6)*1.5)}}
function drawShip(c,x,y,sc,dir,type,col,t,wake){
 c.save();c.translate(x,y);
 if(wake){c.strokeStyle="#fff";c.lineWidth=1.2;for(let k=1;k<=4;k++){c.globalAlpha=.55/k;c.beginPath();c.ellipse(-dir*(12+k*7)*sc,4*sc,(3+k*1.3)*sc,1.3*sc,0,0,7);c.stroke()}c.globalAlpha=1}
 c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(0,9*sc,18*sc,3*sc,0,0,7);c.fill();
 c.translate(0,Math.sin(t*2+x*.05)*1.2);c.rotate(Math.sin(t*1.7+y*.05)*.035);c.scale(dir*sc,sc);
 if(type>=9){drawSteam(c,type,col,t);c.restore();return}
 const masts=[[[1,19,"sq",12]],[[-5,21,"lat"],[7,18,"lat"]],[[-9,17,"lat"],[0,25,"sq",16,1],[9,20,"sq",12]],[[-10,19,"lat"],[0,29,"sq",18,1],[10,23,"sq",14,1]],[[-7,19,"sq",11,1],[6,16,"sq",10]],[[-3,21,"lat"],[9,15,"lat"]],[[1,18,"lat"]],[[1,16,"sq",12]]][type==8?2:type];
 c.strokeStyle="#3d2a18";c.lineWidth=1.8;c.beginPath();c.moveTo(19,-3);c.lineTo(28,-8);c.stroke();
 masts.forEach(([mx,h])=>{c.beginPath();c.moveTo(mx,-2);c.lineTo(mx,-h);c.stroke()});
 const bil=Math.sin(t*1.3+x*.03)*.8;
 masts.forEach(([mx,h,k,w,two])=>{c.fillStyle=col.sail;c.strokeStyle="rgba(70,55,30,.7)";c.lineWidth=.7;
  if(k=="sq"){const rows=two?[[-h+1,-h*.55],[-h*.55+1,-5]]:[[-h+2,-6]];rows.forEach(([y1,y2],ri)=>{c.beginPath();c.moveTo(mx-w/2,y1);c.lineTo(mx+w/2,y1);c.quadraticCurveTo(mx+w/2+2+bil,(y1+y2)/2,mx+w/2,y2);c.lineTo(mx-w/2,y2);c.quadraticCurveTo(mx-w/2+3+bil,(y1+y2)/2,mx-w/2,y1);c.fill();c.stroke();
    if(col.mark&&ri==0){c.fillStyle=col.mark;c.fillRect(mx-1.4,y1+1,2.8,y2-y1-2);c.fillRect(mx-w/3,(y1+y2)/2-1.4,w*.66,2.8);c.fillStyle=col.sail}})}
  else{c.beginPath();c.moveTo(mx+1,-h);c.quadraticCurveTo(mx+9+bil,-h*.45,mx+14,-5);c.lineTo(mx+1,-5);c.closePath();c.fill();c.stroke();
   c.beginPath();c.moveTo(mx-1,-h+3);c.quadraticCurveTo(mx-6-bil,-h*.5,mx-12,-5);c.lineTo(mx-1,-5);c.closePath();c.fill();c.stroke()}
  drawFlag(c,col,mx,-h,Math.sin(t*6+mx)*1.5)});
 if(col.skull){const m=masts[Math.min(1,masts.length-1)];c.fillStyle="#fff";c.beginPath();c.arc(m[0],-m[1]*.55,2.6,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=1;c.beginPath();c.moveTo(m[0]-4,-m[1]*.55+4);c.lineTo(m[0]+4,-m[1]*.55+7);c.moveTo(m[0]+4,-m[1]*.55+4);c.lineTo(m[0]-4,-m[1]*.55+7);c.stroke()}
 let hg=c.createLinearGradient(0,-4,0,9);hg.addColorStop(0,col.hull);hg.addColorStop(1,col.hull2);c.fillStyle=hg;c.strokeStyle="#1f130a";c.lineWidth=1;
 c.beginPath();c.moveTo(-18,-4);c.lineTo(-15,5);c.quadraticCurveTo(-8,10,4,9);c.quadraticCurveTo(15,8,21,-3);c.lineTo(-18,-4);c.fill();c.stroke();
 if(type==2||type==3||type==4){c.fillStyle=col.hull2;c.fillRect(-18,-10,9,6);c.strokeRect(-18,-10,9,6);if(type==3){c.fillStyle="#d9b04a";c.fillRect(-18,-6,9,1.5)}}
 c.fillStyle="#e8d6a0";c.fillRect(-14,-3.4,32,1.2);
 c.fillStyle="#111";if(type<4)for(let i=0;i<(type+1)*1.5;i++){c.fillRect(-9+i*5,1,2,2)}
 if(type==6){c.strokeStyle="#4a3320";c.lineWidth=1.2;for(let i=0;i<7;i++){c.beginPath();c.moveTo(-12+i*4.5,4);c.lineTo(-16+i*4.5,11);c.stroke()}}
 if(type==7){c.strokeStyle=col.hull;c.lineWidth=2.5;c.beginPath();c.moveTo(21,-3);c.quadraticCurveTo(27,-10,22,-15);c.stroke()}
 if(type==8){c.fillStyle="#2a2a2a";c.fillRect(-3,-16,5,10);c.fillStyle="#b33";c.fillRect(-3,-12,5,2);c.fillStyle="rgba(60,60,60,.5)";for(let i=0;i<3;i++){c.beginPath();c.arc(-1+Math.sin(t*3+i)*2-i*5,-18-i*5-((t*6+i*3)%4),2+i,0,7);c.fill()}}
 c.restore();}
const NPCCOL=[{sail:"#f3ead0",hull:"#8a5a2b",hull2:"#4d2f14",flag:"#c33",mark:"#b22"},{sail:"#efe3bd",hull:"#6e4a28",hull2:"#3b2410",flag:"#2a6fd0"},{sail:"#e8d4a0",hull:"#7b3f20",hull2:"#40200d",flag:"#e8c33a",mark:"#2a5ab0"},{sail:"#f6f1e2",hull:"#5a3a22",hull2:"#2e1b0c",flag:"#3a9a4a",mark:"#c33"}];
const PLAYERCOL=[{sail:"#fff5d8",hull:"#a8692c",hull2:"#5a3410",flag:"#e33",mark:"#c22"},{sail:"#fff5d8",hull:"#9a5a28",hull2:"#4a2a10",flag:"#e33",mark:"#c22"},{sail:"#fff5d8",hull:"#8a4a22",hull2:"#3e200c",flag:"#e33",mark:"#c22"},{sail:"#fffaf0",hull:"#6e3418",hull2:"#2c140a",flag:"#f5c518",mark:"#c22"}];
const PIRATE={sail:"#1c1c1c",hull:"#222",hull2:"#050505",flag:"#000",skull:1,nat:"PI"};
let NPC=[];
function initNPC(){for(let i=0;i<24;i++){const a=SEAN[Math.floor(Math.random()*SEAN.length)];NPC.push(newNPC(a))}}
function newNPC(a){let b;do{b=SEAN[Math.floor(Math.random()*SEAN.length)]}while(b===a);const r=route(a,b),nat=PORTS[a].nat,rr=Math.random(),tier=rr<.4?0:rr<.7?1:rr<.9?2:3,def=SHIPDB[nat][tier];
 return{a,b,r,d:Math.random()*r.len*.5,v:def.speed/60*rnd(.9,1.1),type:def.look,col:def.col,def,nat,company:NATCO[nat],name:"«"+SHN[Math.floor(Math.random()*SHN.length)]+"»",crew:Math.max(3,Math.round(def.crew*rnd(.6,1))),morale:rnd(1.5,4),hull:Math.round(def.hull*rnd(.7,1)),dir:1,met:false}}
function stepNPC(dt){NPC.forEach((n,i)=>{n.d+=n.v*dt*(SAIL?GSPEED:1);if(n.d>=n.r.len){NPC[i]=newNPC(n.b);NPC[i].d=0}})}


function buildOverlays(){
 const ICE_C=[[-170,70],[-120,72],[-60,75],[-20,80],[-170,80]];
 const ICE_A=[[30,72],[60,71],[75,74],[100,77],[130,74],[165,70],[180,67],[180,80],[30,80]];
 const ICE_B=[[[17,59.5],[30.3,59.8],[30.3,60.5],[22,60.8],[23,64],[25.5,65.8],[22,66],[17,61]],[[135,59.5],[156,59.5],[156,52],[140,52]],[[165,64],[180,64],[180,68],[165,66]],[[8,57],[12,57],[14,54],[8,54]],[[-66,50],[-56,50],[-56,53],[-66,51.5]],[[-70,60],[-56,52],[-50,60],[-60,66]]];
 const SP=[
 {a:.75,b:.65,land:[[0,"rgba(255,255,255,.8)"],[.17,"rgba(255,255,255,.65)"],[.3,"rgba(255,255,255,.35)"],[.4,"rgba(255,255,255,0)"]]},
 {a:.5,b:.12,land:[[0,"rgba(255,255,255,.35)"],[.17,"rgba(130,210,110,.18)"],[.4,"rgba(130,210,110,.12)"],[.5,"rgba(0,0,0,0)"]]},
 {a:.2,b:0,land:[[0,"rgba(255,230,120,.05)"],[.5,"rgba(255,220,100,.1)"],[1,"rgba(255,220,100,.08)"]]},
 {a:.35,b:0,land:[[0,"rgba(255,255,255,.2)"],[.17,"rgba(235,130,40,.3)"],[.35,"rgba(220,120,40,.28)"],[.5,"rgba(200,150,60,.12)"],[1,"rgba(0,0,0,0)"]]}];
 SP.forEach((sp,k)=>{const c=document.createElement("canvas");c.width=Math.round(MAPW*1.5);c.height=Math.round(MAPH*1.5);const x=c.getContext("2d");x.setTransform(1.5,0,0,1.5,0,0);
  x.fillStyle=`rgba(240,250,255,${sp.a})`;x.beginPath();tracePoly(x,ICE_A);x.fill();x.beginPath();tracePoly(x,ICE_C);x.fill();
  x.fillStyle=`rgba(240,250,255,${sp.b})`;ICE_B.forEach(p=>{x.beginPath();tracePoly(x,p);x.fill()});
  x.globalCompositeOperation="destination-out";x.fill(LANDPATH);x.globalCompositeOperation="source-over";
  x.fillStyle=`rgba(240,250,255,${sp.b})`;x.beginPath();tracePoly(x,WATER[1]);x.fill();
  x.save();x.clip(LANDPATH);const g=x.createLinearGradient(0,0,0,600);sp.land.forEach(([o,cl])=>g.addColorStop(o,cl));x.fillStyle=g;x.fillRect(0,0,MAPW,MAPH);x.restore();
  OV[k]=c});}
function drawCloudShape(c,x,y,s,col){c.fillStyle=col;[[0,0,10],[9,-3,8],[-9,-2,7],[3,-7,7]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(x+dx*s,y+dy*s,r*s,0,7);c.fill()})}
function drawZones(c,m){ZONES.forEach(z=>{if(!z.m.includes(m))return;const x=X(z.lon),y=Y(z.lat),rx=z.rx*5,ry=z.ry*5;
 c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,"rgba(25,35,65,.26)");g.addColorStop(1,"rgba(25,35,65,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,7);c.fill();
 for(let k=0;k<5;k++){const a=T*.25+k*1.26,r=rx*.5;drawCloudShape(c,Math.cos(a)*r,Math.sin(a)*r,.9,"rgba(55,65,90,.32)")}
 c.restore();
 if(Math.sin(T*2.3+z.lon)>.96){c.strokeStyle="#fff7b0";c.lineWidth=2;c.beginPath();c.moveTo(x,y-8);c.lineTo(x-4,y);c.lineTo(x+2,y+2);c.lineTo(x-3,y+12);c.stroke()}})}

/* ---------- ВИД, РИСОВАНИЕ, ВВОД ---------- */
let HOVP=-1,HOVS=0,LBL=0;const LBLN=["Подписи: авто","Подписи: все","Подписи: нет"];function cycleLabels(){LBL=(LBL+1)%3;document.getElementById("blbl").textContent="🏷 "+TX(LBLN[LBL]).replace(/^[^:]*: /,"")}
function toggleLog(){const l=document.getElementById("logbox");l.style.display=l.style.display=="none"?"block":"none"}
let V={s:1,ox:0,oy:0,W:1000,H:600,dpr:1,min:1,init:false},MS={x:-1,y:-1},DRAG=null;
function clampView(){const w=MAPW*V.s,h=MAPH*V.s;V.ox=Math.min(0,Math.max(V.W-w,V.ox));V.oy=Math.min(0,Math.max(V.H-h,V.oy))}
let LOCT=0;
function locateShip(){if(!S)return;let x,y;if(SAIL){const p=pointAt(SAIL.r,SAIL.vd);x=p.x;y=p.y}else{x=px(PORTS[S.port]);y=py(PORTS[S.port])}V.s=Math.max(V.s,V.min*2.2);V.ox=V.W/2-x*V.s;V.oy=V.H/2-y*V.s;clampView();LOCT=T+4}
function centerOnPort(){if(!S||!PORTS[S.port])return;const s=scr(PORTS[S.port]);V.ox+=V.W/2-s.x;V.oy+=V.H/2-s.y;clampView()}
function resize(){const cv=document.getElementById("map");V.dpr=Math.min(2,window.devicePixelRatio||1);V.W=window.innerWidth;V.H=window.innerHeight;cv.width=Math.round(V.W*V.dpr);cv.height=Math.round(V.H*V.dpr);
 V.min=Math.max(V.W/MAPW,V.H/MAPH);if(!V.init||V.s<V.min){V.s=Math.max(V.min,V.s);}if(!V.init){V.ox=(V.W-MAPW*V.s)/2;V.oy=(V.H-MAPH*V.s)/2;V.init=true}clampView()}
function zoomAt(cx,cy,f){const ns=Math.max(V.min,Math.min(V.min*12,V.s*f)),mx=(cx-V.ox)/V.s,my=(cy-V.oy)/V.s;V.s=ns;V.ox=cx-mx*ns;V.oy=cy-my*ns;clampView()}
function zoomBtn(f){zoomAt(V.W/2,V.H/2,f)}
function scr(p){return{x:V.ox+px(p)*V.s,y:V.oy+py(p)*V.s}}
function findPort(cx,cy){let best=-1,bd=14;PORTS.forEach((p,i)=>{if(p.off)return;const s=scr(p),d=Math.hypot(s.x-cx,s.y-cy);if(d<bd){bd=d;best=i}});return best}
function drawWagon(c,x,y,s,dir,t){c.save();c.translate(x,y+Math.sin(t*8)*.6*s);c.scale(dir*s,s);if(CARSP>1){c.fillStyle="#b04a2a";c.fillRect(-10,-6,18,8);c.fillStyle="#3a3a3a";c.fillRect(8,-5,7,6);c.fillStyle="#222";[[-6,3],[4,3],[12,3]].forEach(([a,b])=>{c.beginPath();c.arc(a,b,2.2,0,7);c.fill()});c.restore();return}c.fillStyle="#6b4a26";c.fillRect(-9,-4,16,6);c.fillStyle="#f1e4c0";c.beginPath();c.moveTo(-8,-4);c.quadraticCurveTo(-1,-14,6,-4);c.fill();
 c.strokeStyle="#2a1a0a";c.lineWidth=1;c.beginPath();c.arc(-5,3,3,0,7);c.arc(4,3,3,0,7);c.stroke();c.fillStyle="#3b2a18";c.fillRect(8,-1,7,3);c.fillRect(13,-4,3,5);c.restore()}
function drawNet(c){c.lineJoin="round";const lw=1/V.s;
 if(S&&S.rail&&S.rail.lines.length){c.save();c.strokeStyle="rgba(30,30,30,.85)";c.lineWidth=2.2*lw;S.rail.lines.forEach(l=>{c.beginPath();c.moveTo(px(PORTS[l.a]),py(PORTS[l.a]));c.lineTo(px(PORTS[l.b]),py(PORTS[l.b]));c.stroke()});c.setLineDash([2*lw,3*lw]);c.strokeStyle="#f2f2f2";c.lineWidth=1.2*lw;S.rail.lines.forEach(l=>{c.beginPath();c.moveTo(px(PORTS[l.a]),py(PORTS[l.a]));c.lineTo(px(PORTS[l.b]),py(PORTS[l.b]));c.stroke()});c.restore()}
 c.save();c.setLineDash([4*lw,3*lw]);c.strokeStyle="rgba(150,40,40,.75)";c.lineWidth=1.3*lw;bordersNow().forEach(b=>{c.beginPath();b.forEach(([lo,la],i)=>{i?c.lineTo(X(lo),Y(la)):c.moveTo(X(lo),Y(la))});c.stroke()});c.restore();
 EDGES.forEach(e=>{c.beginPath();e.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));
  if(e.type=="river"){c.strokeStyle="rgba(10,40,80,.5)";c.lineWidth=3.6*lw;c.stroke();c.strokeStyle="#7fd0ff";c.lineWidth=2*lw;c.stroke()}
  else{c.save();c.setLineDash([5*lw,4*lw]);c.strokeStyle="#7a4b22";c.lineWidth=2*lw;c.stroke();c.restore()}})}
const COCOL={sail:"#dbeaff",hull:"#3a5a8a",hull2:"#1b2f50",flag:"#ffd34d",mark:"#2a5ab0"};
function drawScene(now){const cv=document.getElementById("map"),c=cv.getContext("2d"),D=V.dpr,K=Math.pow(V.s,-.6);
 c.setTransform(1,0,0,1,0,0);c.fillStyle=PAL.bg;c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(D*V.s,0,0,D*V.s,D*V.ox,D*V.oy);
 c.drawImage(BASE,0,0,MAPW,MAPH);const mo=curMonth();if(OV.length)c.drawImage(OV[seasonOf(mo)],0,0,MAPW,MAPH);
 drawZones(c,mo);drawNet(c);
 HOVER=-1;if(MS.x>=0&&!WIN.open&&!DRAG)HOVER=findPort(MS.x,MS.y);
 const lw=1/V.s;
 if(HOVER!==HOVP){HOVP=HOVER;HOVS=now}
 if(HOVER>=0&&HOVER!==S.port&&!S.over&&!SAIL){let r=null;if(!PORTS[S.port].inland&&!PORTS[HOVER].inland)r=route(S.port,HOVER);else r=graphPath(S.port,HOVER,"river");
  if(r){c.save();c.setLineDash([6*lw,5*lw]);c.lineDashOffset=-T*14*lw;c.strokeStyle="rgba(255,225,110,.95)";c.lineWidth=2.2*lw;c.beginPath();r.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.restore()}}
 if(SAIL){const r=SAIL.r;c.save();c.setLineDash([3*lw,6*lw]);c.strokeStyle=SAIL.back?"rgba(255,140,120,.7)":"rgba(255,225,110,.5)";c.lineWidth=1.6*lw;c.beginPath();r.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.restore()}
 NPC.forEach(n=>{const p=pointAt(n.r,n.d);if(Math.abs(p.dx)>.5)n.dir=p.dx>0?1:-1;drawShip(c,p.x,p.y-4,.62*K,n.dir,n.type,n.col,T,true)});
 if(S.co)S.co.ships.forEach(sh=>{if(sh.state=="sail"&&sh.route){const p=pointAt(sh.route,sh.d);if(Math.abs(p.dx)>.5)sh.dir=p.dx>0?1:-1;drawShip(c,p.x,p.y-4,.8*K,sh.dir||1,sh.def.look,sh.col,T,true)}
  else{const P=PORTS[sh.at];drawShip(c,px(P)+12*K,py(P)+8*K,.6*K,1,sh.def.look,sh.col,T,false)}});
 S.caravans.forEach(cv2=>{const p=pointAt(cv2.r,cv2.d),dir=(cv2.state=="out"?1:-1)*(p.dx>=0?1:-1);drawWagon(c,p.x,p.y-2,1.0*K,dir,T)});
 let sp,dir=1;
 if(SAIL){const r=SAIL.r;sp=pointAt(r,SAIL.vd);const dx=SAIL.back?-sp.dx:sp.dx;if(Math.abs(dx)>.5)SAIL.dir=dx>0?1:-1;dir=SAIL.dir;
  if(SAIL.fx=="pirate"){drawShip(c,sp.x+34*K*-dir,sp.y-12*K,.85*K,dir,1,PIRATE,T,false)}}
 else{const p=PORTS[S.port];sp={x:px(p)-12*K,y:py(p)-6*K};dir=-1}
 if((!S.over||SAIL)&&!S.ship.none)drawShip(c,sp.x,sp.y-4,1.05*K,dir,S.ship.look,S.ship.col,T,!!SAIL&&!SAIL.pause);
 if(LOCT>T){const a=(LOCT-T)/4,r=(18+((T*40)%30))*K;c.strokeStyle="rgba(255,225,80,"+a+")";c.lineWidth=3*lw;c.beginPath();c.arc(sp.x,sp.y-4*K,r,0,7);c.stroke();c.strokeStyle="rgba(255,60,40,"+a+")";c.beginPath();c.arc(sp.x,sp.y-4*K,r*.6,0,7);c.stroke()}
 (S.prizes||[]).forEach((p,i)=>{let q;const off=(15+i*14)*K;if(SAIL){const r=SAIL.r;q=pointAt(r,Math.max(0,Math.min(r.len,SAIL.vd+(SAIL.back?off:-off))))}else q={x:sp.x+(16+i*14)*K,y:sp.y+4*K};c.strokeStyle="rgba(90,60,30,.9)";c.lineWidth=1.2/V.s;c.beginPath();c.moveTo(sp.x,sp.y);c.lineTo(q.x,q.y);c.stroke();drawShip(c,q.x,q.y-3,.75*K,dir,p.def.look,p.def.col,T,!!SAIL)});
 if(SAIL&&SAIL.fx=="storm"){const k=K;drawCloudShape(c,sp.x,sp.y-38*k,1.6*k,"rgba(35,40,60,.9)");c.strokeStyle="rgba(190,215,255,.8)";c.lineWidth=lw;for(let q=0;q<22;q++){const rx=sp.x+(-26+((q*37+T*260)%52))*k,ry=sp.y+(-28+((q*53+T*340)%46))*k;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-3*k,ry+8*k);c.stroke()}
  if(Math.floor(T*7)%3==0){c.strokeStyle="#fff7a0";c.lineWidth=2.5*lw;c.beginPath();c.moveTo(sp.x+6*k,sp.y-30*k);c.lineTo(sp.x-2*k,sp.y-18*k);c.lineTo(sp.x+5*k,sp.y-14*k);c.lineTo(sp.x-3*k,sp.y-2*k);c.stroke()}}
 // экранный слой
 c.setTransform(D,0,0,D,0,0);c.textAlign="left";
 if(SAIL&&(SAIL.fx=="storm"||SAIL.fx=="pirate")){const s=V.ox+sp.x*V.s,t=V.oy+sp.y*V.s;c.font="bold 14px Georgia";c.fillStyle=SAIL.fx=="storm"?"#ffd060":"#ff6060";c.strokeStyle="#000";c.lineWidth=3;c.textAlign="center";const tx=SAIL.fx=="storm"?"⛈ Шторм!":"⚔ Пираты!";c.strokeText(tx,s,t-70);c.fillText(tx,s,t-70);c.textAlign="left"}
 const boxes=[],mo2=mo,zr=V.s/V.min,lim=LBL==1?999:LBL==2?0:Math.round(5+(zr-1)*12);
 const must=i=>(i===S.port&&!SAIL)||i===HOVER||(S.quest&&S.quest.to===i)||!!S.offices[i];
 const order=PORTS.map((_,i)=>i).sort((x,y)=>(must(y)?1:0)-(must(x)?1:0)||PORTS[y].wealth-PORTS[x].wealth);
 PORTS.forEach((p,i)=>{const s=scr(p),x=s.x,y=s.y,cur=i===S.port&&!SAIL,q=S.quest&&S.quest.to===i,hv=i===HOVER,of=S.offices[i];
  if(p.off)return;if(x<-20||y<-20||x>V.W+20||y>V.H+20)return;
  if(cur||q){c.strokeStyle=q?"#ff5050":"#ffe14d";c.lineWidth=2;c.globalAlpha=.8-.5*((T*1.2)%1);c.beginPath();c.arc(x,y,7+((T*1.2)%1)*16,0,7);c.stroke();c.globalAlpha=1}
  c.fillStyle="#fffbe8";c.strokeStyle="#2a1a08";c.lineWidth=1.2;const r=hv?7:(zr<1.8?3.8:5.2);
  if(p.inland){c.beginPath();c.rect(x-r+1,y-r+1,2*r-2,2*r-2);c.fill();c.stroke();c.fillStyle=REG[p.r].c;c.fillRect(x-r+2.5,y-r+2.5,2*r-5,2*r-5)}
  else{c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.fillStyle=REG[p.r].c;c.beginPath();c.arc(x,y,Math.max(1.5,r-1.8),0,7);c.fill()}
  const cf=!!(S.co&&S.mayor&&S.offices[i]);if(cf){c.strokeStyle="#ffd34d";c.lineWidth=2.2;c.beginPath();c.arc(x,y,r+4.5,0,7);c.stroke()}
  if(zr>=1.1||hv||cur||cf){const z=zr<1.8?.78:1.05,fx=x+r*.5,fy=y-r-13*z;c.save();c.strokeStyle="#2a1a08";c.lineWidth=1.2;c.beginPath();c.moveTo(fx,y-r+1);c.lineTo(fx,fy);c.stroke();c.translate(fx+11*z,fy);c.scale(z,z);drawFlag(c,cf?{nat:"YOU",fl:compFl(),flag:"#fff"}:{nat:p.nat,flag:REG[p.r].c},0,0,Math.sin(T*3+i));c.restore()}
  if(of){c.strokeStyle="#ffd34d";c.lineWidth=2.2;c.beginPath();c.arc(x,y,r+3,0,7);c.stroke();if(of.hq){c.fillStyle="#ffd34d";c.font="bold 12px Georgia";c.fillText("★",x-5,y-r-4)}}
  if(S.debts.some(d=>d.port===i)){c.fillStyle="#d33";c.strokeStyle="#fff";c.lineWidth=1;c.beginPath();c.arc(x+r+3,y-r-3,3.4,0,7);c.fill();c.stroke();c.fillStyle="#fff";c.font="bold 7px Georgia";c.fillText("!",x+r+2,y-r-0.8)}});
 let cnt=0;
 order.forEach(i=>{const p=PORTS[i],s=scr(p);if(s.x<-20||s.y<-20||s.x>V.W+20||s.y>V.H+20)return;const cur=i===S.port&&!SAIL,q=S.quest&&S.quest.to===i,hv=i===HOVER,ice=portIced(i,mo2),mu=must(i);
  if(!mu){if(LBL==2||cnt>=lim)return}
  c.font=(hv||cur||q?"bold 12px":"10px")+" Georgia";const nm=p.n+(ice?" ❄":"")+(atWar(p.nat)?" ⚔":""),w=c.measureText(nm).width,bx={x:s.x+9,y:s.y-17,w,h:12};
  if(!mu&&boxes.some(b=>bx.x<b.x+b.w&&bx.x+bx.w>b.x&&bx.y<b.y+b.h&&bx.y+bx.h>b.y))return;boxes.push(bx);if(!mu)cnt++;
  c.lineWidth=3;c.strokeStyle="rgba(10,15,30,.85)";c.strokeText(nm,bx.x,s.y-7);c.fillStyle=q?"#ffb0b0":cur?"#ffe98a":S.offices[i]?"#ffd34d":ice?"#cfeaff":"#fff";c.fillText(nm,bx.x,s.y-7)});
 if(zr>1.25){c.font="italic 12px Georgia";c.fillStyle="rgba(255,235,200,.6)";c.textAlign="center";CLBL.forEach(([n,lo,la,mz])=>{if(zr<mz)return;const s=scr({lon:lo,lat:la});if(s.x<0||s.y<0||s.x>V.W||s.y>V.H)return;c.strokeStyle="rgba(10,15,30,.65)";c.lineWidth=3;c.strokeText(n,s.x,s.y);c.fillText(n,s.x,s.y)});c.textAlign="left"}
 if(HOVER>=0&&HOVER!==S.port&&!S.over&&!DRAG&&now-HOVS>250){const p=PORTS[HOVER],s=scr(p);let tl;
  const rat=GOODS.map((g,j)=>[j,priceOf(HOVER,j)/g[1]]).sort((a,b)=>a[1]-b[1]);
  const ch=rat.filter(a=>a[1]<.9).slice(0,3).map(a=>GOODS[a[0]][0]),dr=rat.slice().reverse().filter(a=>a[1]>1.1).slice(0,3).map(a=>GOODS[a[0]][0]);
  let way;if(!PORTS[S.port].inland&&!p.inland){const r=route(S.port,HOVER);way="В пути: ~"+daysFor(r)+" дн. · "+Math.round(r.len)+" миль"}else{const r=graphPath(S.port,HOVER,"river");way=r?"По реке: ~"+daysFor(r)+" дн. · "+Math.round(r.len)+" миль":(graphPath(S.port,HOVER,"all")?"Только караваном":"Недоступно")}
  const L=[p.n+" — "+(p.inland?"внутренний город":REG[p.r].n)+(portIced(HOVER,mo)?" ❄ лёд":""),"Процветание: "+stars(p.wealth)+(S.offices[HOVER]?" · ваш офис":""),way,"Дёшево: "+(ch.join(", ")||"—"),"Дорого: "+(dr.join(", ")||"—")];if(atWar(p.nat))L.push("⚔ В стране идёт война");
  c.font="12px Georgia";const w=Math.max(...L.map(t=>c.measureText(t).width))+16,h=88+(atWar(p.nat)?16:0);let bx=s.x+14,by=s.y+12;if(bx+w>V.W-6)bx=s.x-w-14;if(by+h>V.H-6)by=s.y-h-12;
  c.fillStyle="rgba(20,28,40,.86)";c.strokeStyle="#d9b66a";c.lineWidth=1;c.beginPath();c.roundRect?c.roundRect(bx,by,w,h,6):c.rect(bx,by,w,h);c.fill();c.stroke();
  const cols=["#ffe98a","#ffd9a0","#fff","#9fe89f","#ffb0a0","#ff8a7a"];L.forEach((t,k)=>{c.fillStyle=cols[k];c.fillText(t,bx+8,by+17+k*16)})}
 else if(MS.x>=0&&!WIN.open){const mp={x:(MS.x-V.ox)/V.s,y:(MS.y-V.oy)/V.s},lo=lonOf(mp.x),la=latOf(mp.y);const z=ZONES.find(z=>z.m.includes(mo)&&inZone(z,lo,la))||PZ.find(z=>inZone(z,lo,la));
  if(z){c.font="12px Georgia";const t=(z.m?"⛈ ":"☠ ")+z.n,w=c.measureText(t).width+14,bx=Math.min(MS.x+12,V.W-w-4),by=Math.min(MS.y+12,V.H-30);c.fillStyle="rgba(20,28,40,.9)";c.fillRect(bx,by,w,22);c.fillStyle="#ffd9a0";c.fillText(t,bx+7,by+15)}}
 cv.style.cursor=DRAG&&DRAG.moved?"grabbing":(HOVER>=0&&!SAIL&&!S.over?"pointer":"grab");}



/* ---------- БОИ И ВСТРЕЧИ ---------- */
const NATCO={EN:"Английская Ост-Индская компания",NL:"Голландская Ост-Индская компания",ES:"Севильский торговый дом",PT:"Португальская Ост-Индская компания",FR:"Французская торговая компания",RU:"Торговый дом Строгановых",SE:"Шведская Южная компания",DK:"Датская Ост-Индская компания",HA:"Ганзейский союз",IT:"Левантийская компания",OT:"Османские купцы",AR:"Арабские купцы",IN:"Гуджаратские купцы",SEA:"Малайские торговцы",CN:"Китайские купеческие гильдии",JP:"Купцы Красной печати"};
const BASET=[{guns:2,crew:6,hull:60,speed:60,cap:30},{guns:6,crew:12,hull:100,speed:75,cap:60},{guns:10,crew:20,hull:160,speed:70,cap:110}];
const PIRN=["Чёрный Дракон","Красная Борода","Морской Волк","Чёрная Вдова","Кровавый Парус","Королева Моря","Ночной Ястреб"];
const NOSHIP={n:"нет корабля",cap:0,hull:0,speed:0,guns:0,crew:0,price:0,river:false,look:0,tier:0,none:true,col:{sail:"#fff",hull:"#555",hull2:"#222",flag:"#999",mark:"#999"}};
let ENC=null,ENC_CD=0;
const isEnemy=c=>!!(S.enemies&&c&&S.enemies[c]>S.day);
const moraleStars=m=>"★".repeat(Math.round(m))+"☆".repeat(5-Math.round(m));
function avgMorale(){const a=S.sailors.reduce((s,x)=>s+x.skill,0)/Math.max(1,S.sailors.length);return Math.max(1,Math.min(5,a+(hT()=="warrior"?.5:0)+(S.gold<=0?-.7:0)+((S.rumUntil||0)>S.day?1:0)))}
function pFighter(){const sh=ship();return{nat:pNat(),n:"Ваш «"+(sh.cn||sh.n)+"»",guns:sh.guns,crew:S.crew,crewMax:sh.crew,morale:avgMorale(),god:!!SET.god,hull:S.hull,hullMax:Math.max(1,sh.hull),speed:sh.speed*(hT()=="sailor"?1.1:1)}}
function power(f){const gf=Math.min(1,f.crew/Math.max(1,f.crewMax*.6)),eff=f.guns*gf*(.5+.5*Math.max(0,f.hull)/f.hullMax),off=eff*(.5+f.morale*.08),crw=f.crew*(.55+.05*f.morale);return Math.round(5*Math.pow(Math.max(.1,off),.35)*Math.pow(Math.max(1,Math.min(f.hull,crw*3)),.65))}
function fleeChance(me,f){return Math.max(.15,Math.min(.9,0.55+(me.speed-f.speed)/80))}
function mkLoot(cap){const n=1+Math.floor(Math.random()*2),out=[];for(let k=0;k<n;k++){const j=rndGood();out.push([j,Math.max(2,Math.round(cap*rnd(.25,.6)/n))])}return out}
function mkPirate(){const t=ship().tier||0,r=Math.random(),tier=Math.max(0,Math.min(2,t+(r<.25?-1:r>.8?1:0))),b=BASET[tier],hull=Math.round(b.hull*rnd(.65,.95)),crew=Math.max(4,Math.round(b.crew*rnd(.8,1.05)));
 const name=PIRN[Math.floor(Math.random()*PIRN.length)];
 const pnat=Object.keys(SHIPDB)[Math.floor(Math.random()*Object.keys(SHIPDB).length)],pdef=Object.assign({},SHIPDB[pnat][tier]);
 return{kind:"pirate",def:pdef,name:"«"+name+"»",company:null,hostile:true,f:{n:"«"+name+"»",guns:Math.max(1,Math.round(b.guns*rnd(0.5,0.9))),crew,crewMax:crew,morale:rnd(2,4.2),hull,hullMax:hull,speed:Math.round(b.speed*rnd(.85,1.1))},cargo:mkLoot(b.cap*.7),gold:Math.round(rnd(150,500)*(1+tier*.7)),look:tier}}
function startEncounter(e,now){if(!SAIL)return;sfx.horn();ENC=e;SAIL.pause=1e15;SAIL.fx="enc";renderStatus();encDialog()}
function encDialog(){const e=ENC,me=ruEdge(pFighter(),e.f),f=ruEdge(e.f,pFighter()),pm=power(me),pe=power(f),r=pm/Math.max(1,pe);
 const v=r>1.5?["Мы заметно сильнее противника","good"]:r>1.15?["Мы сильнее","good"]:r>.85?["Силы примерно равны",""]:r>.6?["Противник сильнее","bad"]:["Противник намного сильнее — лучше уйти","bad"];
 const fl=Math.round(100*fleeChance(me,f));
 const title=e.kind=="pirate"?"☠ Пираты нападают!":e.war?"⚠ Корабль враждебной державы атакует!":e.hostile?"⚠ Враждебная вам компания атакует!":"⛵ Встреча в море";
 const who=e.kind=="pirate"?`Пиратский корабль ${e.name} идёт на абордаж.`:`${e.name?e.name+" · ":""}${f.n}, ${NATN[e.nat]}. Компания: <b>${e.company}</b>.${e.war?(pNat()=="PI"?" На пиратов нападают все — они атакуют.":" Ваши страны воюют — они нападают."):e.hostile?" Вы враг этой компании — они нападают.":" Судно идёт мирно."}`;
 const rows=[["Пушки",me.guns,f.guns],["Матросы",`${me.crew}/${me.crewMax}`,`${f.crew}/${f.crewMax}`],["Дух матросов",moraleStars(me.morale),moraleStars(f.morale)],["Корпус",`${Math.round(me.hull)}/${me.hullMax}`,`${Math.round(f.hull)}/${f.hullMax}`],["Скорость",Math.round(me.speed),Math.round(f.speed)],["<b>МОЩЬ</b>",`<b>${pm}</b>`,`<b>${pe}</b>`]];
 const bar=`<div style="display:flex;height:12px;border-radius:6px;overflow:hidden;margin:6px 0"><div style="width:${100*pm/(pm+pe)}%;background:#4a9"></div><div style="flex:1;background:#c55"></div></div>`;
 const btn=e.hostile?`<button class="go" onclick="encFight(false,false)">⚔ Сражаться</button><button onclick="encFlee()">⛵ Уплыть (шанс ${fl}%)</button>${e.kind=="pirate"?`<button onclick="encRansom()">💰 Откупиться (${SET.god?0:Math.round(S.gold*.3)} + 25% груза)</button>`:""}`:`<button onclick="encFight(false,true)">⚔ Напасть</button><button class="go" onclick="encLeave()">⛵ Отплыть</button>`;
 const d=document.getElementById("dlg");d.style.display="flex";
 d.innerHTML=`<div class="dbox" style="max-width:560px;width:96vw"><h3>${title}</h3><p>${who}</p><table><tr><th></th><th>Мы</th><th>Противник</th></tr>${rows.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</table>${bar}<div class="${v[1]}"><b>${v[0]}</b> (мощь ${pm} против ${pe}).</div><p class="hint">Исход зависит от числа пушек, матросов и их духа, целостности корпуса. Если дух матросов низок, они сдаются при больших потерях. ${e.hostile?"":"Нападение на торговца сделает его компанию вашим врагом."}</p>${btn}</div>`}
function closeEnc(){ENC=null;closeDlg();if(SAIL){SAIL.pause=0;SAIL.fx=null}ENC_CD=performance.now()+6000;render()}
function encLeave(){const e=ENC;if(e&&e.npc!=null&&NPC[e.npc])NPC[e.npc].met=true;log("Вы разошлись мирно с судном "+(e.name||"")+".");closeEnc()}
function encRansom(){const e=ENC;if(!e)return;if(Math.random()<.8){const c=SET.god?0:Math.round(S.gold*.3);S.gold-=c;if(!SET.god)S.cargo=S.cargo.map(x=>x-Math.floor(x*.25));log(`Вы откупились от пиратов: отдано ${c} золота и четверть груза.`,"bad");closeEnc()}else{log("Пираты отвергли выкуп и атакуют!","bad");encFight(true,false)}}
function encFlee(){const e=ENC,me=pFighter(),ch=fleeChance(me,e.f);if(Math.random()<ch){log("Вам удалось уйти от погони.","good");if(e.npc!=null&&NPC[e.npc])NPC[e.npc].met=true;closeEnc()}else{log("Оторваться не удалось — противник догнал вас!","bad");encFight(true,false)}}
function simulate(A,B,firstB){const log_=[],A0=A.crew,B0=B.crew;let out=null,how="";
 const volley=(x,y)=>{const gf=Math.min(1,x.crew/Math.max(1,x.crewMax*.6)),acc=.5+x.morale*.08,eff=x.guns*gf*(.5+.5*Math.max(0,x.hull)/x.hullMax),dmg=Math.round(eff*acc*rnd(.7,1.3)*2.4),cl=Math.min(y.crew,Math.round(eff*.18*rnd(.4,1.4)));if(!y.god){y.hull-=dmg;y.crew-=cl}return `${x.n}: залп — корпус противника −${dmg}, потери экипажа −${cl}`};
 if(firstB)log_.push("Противник открыл огонь первым! "+volley(B,A));
 for(let r=1;r<=6&&!out;r++){log_.push(`— Раунд ${r} —`);log_.push(volley(A,B));log_.push(volley(B,A));
  if(A.hull<=0||B.hull<=0){out=(A.hull<=0&&B.hull<=0)?(A.hull>=B.hull?"win":"lose"):A.hull<=0?"lose":"win";how="sunk";log_.push(out=="win"?`${B.n} идёт ко дну!`:`${A.n} тонет!`);break}
  const sa=!A.god&&(A.crew<=A0*(.45-A.morale*.05)||A.crew<=0),sb=B.crew<=B0*(.45-B.morale*.05)||B.crew<=0;
  if(sa||sb){out=(sa&&!sb)?"lose":(sb&&!sa)?"win":(A.crew<B.crew?"lose":"win");how="surrender";log_.push(out=="win"?`Экипаж ${B.n} теряет дух и сдаётся!`:"Ваши матросы падают духом и сдаются...");break}
  if(r>=3&&(A.hull<A.hullMax*.5||B.hull<B.hullMax*.5||r>=5)){const x=A.crew*(.6+A.morale*.14)*rnd(.85,1.15)*(A.god?100:1),y=B.crew*(.6+B.morale*.14)*rnd(.85,1.15);log_.push("Абордаж!");
   if(x>=y){out="win";how="board";A.crew=Math.max(1,Math.round(A.crew-B.crew*(y/x)*.8));B.crew=0;log_.push("Вы одолели противника в рукопашной!")}
   else{out="lose";how="board";B.crew=Math.max(1,Math.round(B.crew-A.crew*(x/y)*.8));A.crew=0;log_.push("Противник одолел вашу команду.")}break}}
 if(!out){out="draw";log_.push("Корабли расходятся, не добившись победы.")}
 A.crew=Math.max(0,A.crew);B.crew=Math.max(0,B.crew);return{log:log_,out,how,A,B}}
function encFight(firstEnemy,attacker){const e=ENC;if(!e)return;
 if(attacker&&e.kind=="merchant"&&e.company){S.enemies=S.enemies||{};S.enemies[e.company]=S.day+365;log(`Вы напали на судно компании «${e.company}». Теперь она ваш враг: её корабли будут нападать на вас.`,"bad")}
 const me=ruEdge(pFighter(),e.f),res=simulate(Object.assign({},me),Object.assign({},ruEdge(e.f,pFighter())),firstEnemy);playBattle(res);let sum="",title="";
 let btns=null;
 if(res.out=="win"){const k=res.how=="sunk"?.4:1;S.hull=Math.max(1,Math.round(res.A.hull));setCrew(Math.max(1,res.A.crew));
  const canCap=res.how!="sunk"&&e.def&&(S.prizes||[]).length<2&&!ship().none;
  if(canCap){PEND={e,res,k};const pc=prizeCrew(e.def),cl=e.cargo.map(([j,q])=>`${Math.round(q*k)} ${GOODS[j][0]}`).join(", ")||"—",ok=S.crew-pc>=1,hh=Math.min(e.def.hull,Math.max(5,Math.round(Math.max(1,res.B.hull)*e.def.hull/e.f.hullMax)));
   title="🏆 Победа!";sum=`Противник сдался. Можно захватить корабль «${e.def.n}» (трюм ${e.def.cap}, корпус ${hh}/${e.def.hull}, цена около ${Math.round(e.def.price*.5)}). В его трюме: ${cl}; золото: ${Math.round(e.gold*k)}. Призовая команда: ${pc} матр.${ok?"":" Не хватает матросов для призовой команды."} Если груз не поместится в ваш трюм, он останется на захваченном корабле, и вы отбуксируете его в порт.`;
   btns=`<button class="go" ${ok?"":"disabled"} onclick="takePrize(true)">⚓ Захватить корабль</button><button onclick="takePrize(false)">Забрать только добычу</button>`;log("🏆 Противник сдался: можно захватить корабль.","good")}
  else{const g=Math.round(e.gold*k);S.gold+=g;let free=ship().cap-load();const got=[];
   e.cargo.forEach(([j,q])=>{const n=Math.min(Math.round(q*k),free);if(n>0){S.paid[j]=(S.paid[j]*S.cargo[j]+GOODS[j][1]*.6*n)/(S.cargo[j]+n);S.cargo[j]+=n;free-=n;got.push(`${n} ${GOODS[j][0]}`)}});
   title="🏆 Победа!";sum=`Добыча: ${g} золота${got.length?", "+got.join(", "):""}. Корпус ${S.hull}/${ship().hull}, команда ${S.crew}.`+(res.how=="sunk"?" Корабль противника затонул — часть добычи ушла на дно.":"");
   log(title+" "+sum,"good");if(e.npc!=null)NPC[e.npc]=newNPC(SEAN[Math.floor(Math.random()*SEAN.length)])}} else if(res.out=="lose"){const surv=res.A.crew>0?res.A.crew:Math.max(1,Math.round(me.crew*.6));setCrew(surv);const d=playerDefeated();title="💀 Поражение";
  sum=`${e.kind=="pirate"?"Пираты":"Победители"} забрали груз, золото и сам корабль. Вас высадили в порту ${PORTS[d.near].n}. Вам оставили ${d.sum} золота — на самый дешёвый корабль местной верфи («${d.ch.n}»). Матросы (${S.crew}) остались с вами.`;
  log(title+": "+sum,"bad")}
 else{S.hull=Math.max(1,Math.round(res.A.hull));setCrew(Math.max(1,res.A.crew));title="🤝 Корабли разошлись";sum=`Корпус ${S.hull}/${ship().hull}, команда ${S.crew}.`;log(title+". "+sum)}
 const d=document.getElementById("dlg");d.style.display="flex";const lost=res.out=="lose";
 d.innerHTML=`<div class="dbox" style="max-width:620px;width:96vw"><h3>${title}</h3><div style="max-height:34vh;overflow:auto;font-size:12px;background:#10202ecc;padding:6px;border-radius:6px">${res.log.map(x=>`<div>${x}</div>`).join("")}</div><p>${sum}</p>${btns||`<button class="go" onclick="${lost?"endDefeat()":"closeEnc()"}">Продолжить</button>`}</div>`}
function playerDefeated(){let near=SEAN[0],bd=1e9;const sp=pointAt(SAIL.r,SAIL.d),lon=lonOf(sp.x),lat=latOf(sp.y),cand=SAIL.r.river?[SAIL.from,SAIL.to]:SEAN;
 cand.forEach(i=>{const p=PORTS[i],d=Math.hypot((p.lon-lon)*Math.cos(lat*Math.PI/180),p.lat-lat);if(d<bd){bd=d;near=i}});
 const list=SHIPDB[PORTS[near].nat],ch=list.reduce((a,b)=>a.price<b.price?a:b),sum=Math.max(600,ch.price)+300;
 S.prizes=[];S.cargo=GOODS.map(_=>0);S.paid=GOODS.map(_=>0);S.gold=sum;S.ship=NOSHIP;S.hull=0;S.port=near;SAIL=null;S.wx="ясно";return{near,sum,ch}}
function endDefeat(){ENC=null;closeDlg();ENC_CD=performance.now()+6000;render();openWin("yard")}
function checkEncounters(now){if(ENC||!SAIL||SAIL.pause||SAIL.r.river||now<ENC_CD||S.over)return;const s=SAIL;if(s.vd<25||s.vd>s.r.len-25)return;const sp=pointAt(s.r,s.vd);
 for(let i=0;i<NPC.length;i++){const n=NPC[i];if(n.met)continue;const p=pointAt(n.r,n.d);if(Math.hypot(p.x-sp.x,p.y-sp.y)<22){n.met=true;
  startEncounter({kind:"merchant",def:n.def,npc:i,name:n.name,company:n.company,nat:n.nat,hostile:isEnemy(n.company)||warBetween(pNat(),n.nat),war:warBetween(pNat(),n.nat),f:{nat:n.nat,n:n.def.n,guns:n.def.guns,crew:n.crew,crewMax:n.def.crew,morale:n.morale,hull:n.hull,hullMax:n.def.hull,speed:n.def.speed},cargo:mkLoot(n.def.cap),gold:Math.round(rnd(100,350)*(1+n.def.tier*.6)),look:n.type},now);return}}}


/* ---------- ЗВУК ---------- */
const SND={ctx:null,master:null,sfxg:null,amb:null,cur:null,key:"",last:0};
function audioInit(){if(SND.ctx){if(SND.ctx.state=="suspended")SND.ctx.resume();return}
 try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const c=SND.ctx=new AC();SND.master=c.createGain();SND.master.gain.value=SET.sound?SET.vol:0;SND.master.connect(c.destination);
  SND.sfxg=c.createGain();SND.sfxg.gain.value=1;SND.sfxg.connect(SND.master);SND.amb=c.createGain();SND.amb.gain.value=.8;SND.amb.connect(SND.master);
  SND.white=mkNoise(2,false);SND.pink=mkNoise(5,true);SND.key=""}catch(e){SND.ctx=null}}
function setVol(){if(SND.ctx)SND.master.gain.setTargetAtTime(SET.sound?SET.vol:0,SND.ctx.currentTime,.05)}
function mkNoise(sec,pink){const c=SND.ctx,n=Math.floor(c.sampleRate*sec),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let b0=0,b1=0,b2=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;if(pink){b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.2}else d[i]=w}return b}
function tone(f,dur,type,vol,slide,delay,dest){const c=SND.ctx;if(!c)return;const t=c.currentTime+(delay||0),o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(dest||SND.sfxg);o.start(t);o.stop(t+dur+.05)}
function burst(dur,ft,freq,vol,q,delay,dest,sweep){const c=SND.ctx;if(!c)return;const t=c.currentTime+(delay||0),s=c.createBufferSource();s.buffer=SND.white;const f=c.createBiquadFilter();f.type=ft;f.frequency.setValueAtTime(freq,t);if(sweep)f.frequency.exponentialRampToValueAtTime(sweep,t+dur);f.Q.value=q||1;
 const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(dest||SND.sfxg);s.start(t,Math.random()*1.2);s.stop(t+dur+.05)}
const sfx={
 click(){tone(900,.05,"square",.03,600)},
 coin(){const f=1700+Math.random()*700;tone(f,.28,"sine",.1);tone(f*1.5,.22,"sine",.06,0,.05)},
 cannon(d){burst(.55,"lowpass",450,.9,.8,d||0,null,70);tone(80,.5,"sine",.7,32,d||0)},
 clash(d){tone(2100+Math.random()*600,.35,"square",.045,0,d||0);burst(.1,"highpass",3200,.22,1,d||0)},
 splash(d){burst(.9,"lowpass",900,.35,.5,d||0,null,200)},
 thunder(){burst(2.8,"lowpass",300,.9,.6,0,null,55)},
 horn(){tone(130,.9,"sawtooth",.1,118);tone(196,.9,"sawtooth",.07,180,.05)},
 bell(){bellS(null,420)},
 sailup(){burst(1.2,"bandpass",500,.2,.7,0,null,1600)},
 win(d){[523,659,784,1046].forEach((f,i)=>tone(f,.5,"triangle",.12,0,(d||0)+i*.14))},
 lose(d){[392,330,262,196].forEach((f,i)=>tone(f,.7,"triangle",.12,0,(d||0)+i*.22))}};
function bellS(dest,base){[1,2.4,3,4.2].forEach((m,i)=>tone(base*m,2.4-i*.4,"sine",.1/(i+1),0,0,dest))}
function gongS(dest){[110,165,233,311].forEach((f,i)=>tone(f,3.2,"sine",.12/(i+1),f*.97,0,dest))}
function drumS(dest){tone(110,.25,"sine",.4,55,0,dest);burst(.06,"bandpass",900,.15,1,0,dest)}
function gull(d){const f=1400+Math.random()*500;tone(f,.18,"sine",.05,f*1.35,0,d);tone(f*1.2,.22,"sine",.05,f*.8,.2,d)}
function creak(d){const f=170+Math.random()*120;tone(f,.7,"triangle",.06,f*1.7,0,d)}
function coinS(d){const f=1800+Math.random()*900;tone(f,.25,"sine",.08,0,0,d);tone(f*1.5,.2,"sine",.05,0,.05,d)}
function hammerS(d){burst(.08,"bandpass",1100,.35,2,0,d);tone(170,.12,"sine",.25,90,0,d)}
function pluck(d){const f=[261.6,293.7,329.6,392,440,523.3,587.3][Math.floor(Math.random()*7)];tone(f,.9,"triangle",.12,0,0,d);tone(f*2,.4,"sine",.04,0,0,d)}
function thump(d){tone(90,.25,"sine",.3,50,0,d);burst(.12,"lowpass",300,.2,1,0,d)}
function startScene(key,def){const c=SND.ctx;if(!c)return;const old=SND.cur;if(old){old.dead=true;old.timers.forEach(clearTimeout);old.g.gain.setTargetAtTime(0,c.currentTime,.35);setTimeout(()=>old.stop(),2200)}
 const g=c.createGain();g.gain.value=0;g.connect(SND.amb);g.gain.setTargetAtTime(1,c.currentTime,.7);
 const sc={g,srcs:[],timers:[],dead:false,stop(){this.srcs.forEach(s=>{try{s.stop()}catch(e){}});try{g.disconnect()}catch(e){}}};SND.cur=sc;SND.key=key;def(sc)}
function loopN(sc,buf,ft,freq,q,gain,lfoHz,lfoDepth){const c=SND.ctx,s=c.createBufferSource();s.buffer=buf;s.loop=true;const f=c.createBiquadFilter();f.type=ft;f.frequency.value=freq;f.Q.value=q||.7;const gn=c.createGain();gn.gain.value=gain;s.connect(f);f.connect(gn);gn.connect(sc.g);s.start();sc.srcs.push(s);
 if(lfoHz){const o=c.createOscillator(),og=c.createGain();o.frequency.value=lfoHz;og.gain.value=lfoDepth;o.connect(og);og.connect(gn.gain);o.start();sc.srcs.push(o)}return gn}
function every(sc,min,max,fn){const run=()=>{if(sc.dead)return;try{fn()}catch(e){}sc.timers.push(setTimeout(run,min+Math.random()*(max-min)))};sc.timers.push(setTimeout(run,200+min*Math.random()))}
const ocean=(sc,l)=>loopN(sc,SND.pink,"lowpass",520,.7,l,.13,l*.6),windL=(sc,l,f)=>loopN(sc,SND.pink,"bandpass",f||700,.8,l,.09,l*.5),rainL=(sc,l)=>{loopN(sc,SND.white,"highpass",2500,.5,l*.5);loopN(sc,SND.pink,"bandpass",4500,.4,l*.5)},murm=(sc,l,f)=>{loopN(sc,SND.pink,"bandpass",f,.5,l,.7,l*.5);loopN(sc,SND.pink,"bandpass",f*1.8,.6,l*.5,.4,l*.3)},room=(sc,l)=>loopN(sc,SND.pink,"lowpass",260,.5,l);
function regional(sc,reg){every(sc,16000,32000,()=>{if(reg=="C")gongS(sc.g);else if(reg=="A"||reg=="W"||reg=="I"){drumS(sc.g);setTimeout(()=>drumS(sc.g),260);setTimeout(()=>drumS(sc.g),520)}else bellS(sc.g,320+Math.random()*60)})}
const SCENES={
 menu:sc=>{ocean(sc,.25);windL(sc,.05,500);every(sc,8000,16000,()=>gull(sc.g))},
 sea:sc=>{ocean(sc,.3);windL(sc,.12,700);every(sc,3500,8000,()=>creak(sc.g));every(sc,9000,18000,()=>gull(sc.g))},
 storm:sc=>{ocean(sc,.55);windL(sc,.5,420);rainL(sc,.3);every(sc,5000,11000,()=>sfx.thunder());every(sc,1800,4000,()=>creak(sc.g))},
 combat:sc=>{ocean(sc,.35);windL(sc,.2,600);every(sc,700,900,()=>drumS(sc.g));every(sc,3000,6000,()=>creak(sc.g))},
 port:(sc,reg)=>{ocean(sc,.2);murm(sc,.05,600);every(sc,5000,12000,()=>gull(sc.g));regional(sc,reg)},
 market:(sc,reg)=>{murm(sc,.35,750);every(sc,3500,8000,()=>coinS(sc.g));every(sc,6000,12000,()=>thump(sc.g));every(sc,9000,18000,()=>gull(sc.g));regional(sc,reg)},
 yard:(sc,reg)=>{ocean(sc,.15);room(sc,.04);every(sc,450,1100,()=>hammerS(sc.g));every(sc,6000,10000,()=>burst(1.2,"bandpass",1500,.12,1,0,sc.g,3200));regional(sc,reg)},
 tavern:(sc,reg)=>{murm(sc,.4,420);every(sc,1000,2600,()=>pluck(sc.g));every(sc,4000,8000,()=>{tone(1500,.18,"sine",.07,0,0,sc.g);tone(2100,.14,"sine",.05,0,.04,sc.g)})},
 bank:sc=>{room(sc,.06);every(sc,1500,4000,()=>coinS(sc.g));every(sc,5000,9000,()=>burst(.5,"highpass",4500,.05,1,0,sc.g))},
 ware:sc=>{room(sc,.14);every(sc,3000,7000,()=>thump(sc.g));every(sc,6000,12000,()=>creak(sc.g))},
 co:sc=>{room(sc,.05);every(sc,1000,1000,()=>burst(.02,"bandpass",2200,.1,2,0,sc.g));every(sc,4000,8000,()=>burst(.35,"highpass",3500,.06,1,0,sc.g));every(sc,25000,40000,()=>bellS(sc.g,500))},
 caravan:sc=>{windL(sc,.2,500);every(sc,5000,9000,()=>{for(let k=0;k<6;k++)setTimeout(()=>{if(!sc.dead)thump(sc.g)},k*230)});every(sc,2000,4500,()=>tone(1250,.35,"sine",.05,0,0,sc.g));every(sc,6000,12000,()=>gull(sc.g))}};
function sceneKey(){if(typeof MENU!="undefined"&&MENUUP()||!S)return"menu";const wx=S.wx||"";let base;
 if(ENC)base="combat";else if(SAIL||(WIN.open&&WIN.sea))base=((SAIL&&SAIL.fx=="storm")||wx.includes("шторм"))?"storm":"sea";else if(WIN.open)base=WIN.tab;else base="port";
 const rain=wx.includes("дожд")&&base!="storm",reg=PORTS[S.port]?PORTS[S.port].r:"E";return base+"|"+(rain?1:0)+"|"+(["sea","storm","combat","menu"].includes(base)?"":reg)}
function updateAudio(now){if(!SND.ctx||now-SND.last<400)return;SND.last=now;const k=sceneKey();if(k==SND.key)return;const[base,rain,reg]=k.split("|");
 startScene(k,sc=>{(SCENES[base=="refit"?"yard":base]||SCENES.port)(sc,reg);if(rain=="1")rainL(sc,.22)})}
function playBattle(res){if(!SND.ctx)return;let t=0;res.log.forEach(l=>{if(l.includes("залп")){sfx.cannon(t);t+=.32}else if(l.includes("Абордаж")){for(let k=0;k<6;k++)sfx.clash(t+k*.18);t+=1.2}});
 if(res.how=="sunk")sfx.splash(t);if(res.out=="win")sfx.win(t+.3);else if(res.out=="lose")sfx.lose(t+.3)}
if(typeof document!="undefined")document.addEventListener("click",e=>{audioInit();const b=e.target&&e.target.closest?e.target.closest("button"):null;if(b&&SND.ctx)sfx.click()},true);

/* ---------- МЕНЮ, НАСТРОЙКИ, ЧИТ ---------- */
let MENU=false;
const MENUUP=()=>MENU||document.getElementById("start").style.display=="flex";
const PAUSED=()=>MENUUP()||PAUSEMAN;
function cycleSpeed(){const q=[1,2,5,10];GSPEED=q[(q.indexOf(GSPEED)+1)%q.length];PAUSEMAN=false;renderStatus()}
function togglePause(){PAUSEMAN=!PAUSEMAN;renderStatus()}
if(typeof window!="undefined")window.addEventListener("keydown",e=>{if(e.code=="Space"&&SAIL&&!ENC&&document.getElementById("dlg").style.display!="flex"){e.preventDefault();togglePause()}});
const goldTxt=()=>SET.god?"∞":S.gold;
function godTick(){if(!SET.god||!S||!S.ship)return;S.gold=Math.max(S.gold,1e9);if(S.co)S.co.gold=Math.max(S.co.gold,1e9);if(!S.ship.none)S.hull=Math.max(S.hull,S.ship.hull)}
function buildHud(){const h=document.getElementById("hud");if(!h)return;
 h.innerHTML=`<span class="logo">⚓</span><div id="status"></div><div id="hbtn"><button id="bport" onclick="openWin()" title="Войти в порт">🏠 Порт</button><button onclick="locateShip()" title="Найти свой корабль">🎯</button><button onclick="openSaves()" title="Сохранения">💾</button><button id="bco" style="display:none" onclick="openCompany()" title="Компания">🏢</button><button id="brail" style="display:none" onclick="openRails()" title="Железные дороги">🚂</button><button onclick="openChronicle()" title="Хроника">🗓</button><button onclick="openAch()" title="Достижения">🏆</button><button onclick="openShipMenu()" title="Корабль">🚢</button><button id="blbl" style="display:none" onclick="cycleLabels()" title="Подписи портов">🏷 ${TX(LBLN[LBL]).replace(/^[^:]*: /,"")}</button><button onclick="toggleLog()" title="Журнал событий">📖</button><button id="bspd" onclick="cycleSpeed()" title="Скорость времени в море" style="display:none">⏩ ×1</button><button id="bpause" onclick="togglePause()" title="Пауза (пробел)" style="display:none">⏸</button><button onclick="openSettings()" title="Настройки">⚙</button></div>`;
 {const z=document.getElementById("zoombox");if(z)z.innerHTML=`<button onclick="zoomBtn(1.4)" title="Приблизить">＋</button><button onclick="zoomBtn(1/1.4)" title="Отдалить">－</button>`}
 document.getElementById("rotate").innerHTML=`<div class="ic">📱</div>Поверните устройство горизонтально<br><button onclick="document.getElementById('rotate').classList.add('skip')">Играть всё равно</button>`;if(typeof S!="undefined"&&S&&S.hero)renderStatus()}
function toggleSound(){SET.sound=!SET.sound;saveSettings();setVol();buildHud()}
function buildLegend(){document.getElementById("legend").innerHTML=Object.values(REG).map(r=>`<span><i style="background:${r.c}"></i>${r.n}</span>`).join("")+`<span>▭ город на реке</span><span style="color:#7fd0ff">━ река</span><span style="color:#c08a50">┅ дорога</span>`}
function renderLog(){const l=document.getElementById("log");l.innerHTML=LOGS.map(x=>`<div class="${x.c}">${x.t}</div>`).join("");l.scrollTop=l.scrollHeight}
function showMenu(){MENU=true;const m=document.getElementById("menu"),last=lastSave();m.style.display="flex";document.getElementById("start").style.display="none";
 m.innerHTML=`<div class="mbox"><div class="mtitle">⚓ Путь Торговца</div><div class="msub">Торговые пути 1640 года</div><button class="mbtn go" onclick="menuNew()">Начать новую игру</button><button class="mbtn" ${last?"":"disabled"} onclick="menuContinue()">Продолжить${last?`<div class="hint">${last.meta.hero} · ${last.meta.date} · ${last.meta.where}</div>`:""}</button><button class="mbtn" onclick="openSettings()">Настройки</button>${last?`<button class="mlink" onclick="openSaves()">Все сохранения…</button>`:""}</div>`}
function hideMenu(){MENU=false;document.getElementById("menu").style.display="none"}
function menuNew(){audioInit();hideMenu();initStart()}
function menuContinue(){audioInit();const d=lastSave();if(!d)return;try{loadData(d)}catch(e){alert(e.message)}}
function toMenu(){autosave();closeDlg();showMenu()}
function setLang(l){SET.lang=l;LANG=l;buildTR();saveSettings();document.documentElement.lang=l;document.title=TX("Путь Торговца");buildHud();buildLegend();try{buildBase()}catch(e){}refreshAll()}
function refreshAll(){renderLog();const d=document.getElementById("dlg");if(document.getElementById("menu").style.display=="flex")showMenu();if(document.getElementById("start").style.display=="flex")renderStart();if(d.dataset&&d.dataset.kind=="settings")openSettings();if(S&&S.hero){render();if(WIN.open)renderWin()}}
function openSettings(){const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="settings";
 d.innerHTML=`<div class="dbox" style="min-width:min(440px,92vw)"><h3>⚙ Настройки</h3>
 <div class="srow"><b>Язык / Language:</b> ${Object.entries(LANGS).map(([k,n])=>`<button class="${LANG==k?"on":""}" onclick="setLang('${k}')">${n}</button>`).join("")}</div>
 <div class="srow"><label><input type="checkbox" ${SET.sound?"checked":""} onchange="SET.sound=this.checked;saveSettings();setVol();buildHud()"> Звук включён</label></div>
 <div class="srow">Громкость: <input type="range" min="0" max="100" value="${Math.round(SET.vol*100)}" oninput="SET.vol=this.value/100;saveSettings();setVol()"></div>
 ${document.documentElement.classList.contains("ipad")?`<div class="hint">iPad: откройте «Поделиться» → «На экран Домой» — игра запустится на весь экран, а сохранения не будут стираться Safari.</div>`:""}<div class="srow"><b>Чит-код:</b> <input id="cheat" type="text" placeholder="код" style="width:120px"> <button onclick="applyCheat()">Применить</button> <span id="cheatmsg" class="${SET.god?"good":"bad"}">${SET.god?"Режим бога включён: бесконечные деньги, корабль не портится.":""}</span> </div>
 ${(typeof GAMEON!="undefined"&&GAMEON)?`<div class="srow"><button onclick="toMenu()">В главное меню</button></div>`:""}
 <button class="go" onclick="closeDlg()">Закрыть</button></div>`}
function cheat101(){if(!S||!S.offices)return false;let n=0;for(const k in S.offices){const o=S.offices[k];o.stock.forEach((st,j)=>{if(!goodOn(j))return;const old=st.q;st.q+=1000;st.cost=(st.cost*old+GOODS[j][1]*1000)/st.q;st.target=st.target||GOODS[j][1]*1.25});o.cap=Math.max(o.cap,officeLoad(o));n++}log(`🎁 Чит 101: на ${n} складов добавлено по 1000 единиц каждого товара.`,"good");render();return n>0}
function applyCheat(){const el=document.getElementById("cheat"),v=((el&&el.value)||"").trim().toLowerCase();const msg=(t,c)=>{const m=document.getElementById("cheatmsg");if(m){m.className=c;m.textContent=TX(t)}};
 if(v=="деньги"||v=="money"){if(!S||!S.hero){msg("Сначала начните игру.","bad");return}S.gold+=1000000;try{sfx.coin()}catch(e){}render();msg("Получено 1 000 000 золота.","good");return}
 if(v=="товар"||v=="goods"){if(!cheat101())msg("Нет ни одного склада.","bad");else msg("Склады пополнены.","good");return}
 if(v=="бог"||v=="god"){SET.god=!SET.god;saveSettings();if(SET.god)godTick();if(S&&S.hero)render();openSettings();return}
 msg("Неверный код.","bad")}


/* ---------- ПРИЗЫ ---------- */
let PEND=null;
const prizeCrew=d=>Math.max(1,Math.min(3,Math.round(d.crew*.25)));
const prizeValue=p=>Math.round(p.def.price*.5*(.4+.6*p.hull/p.def.hull));
const towMul=()=>Math.max(.6,1-.2*(S.prizes||[]).length);
function takePrize(cap){const P=PEND;if(!P)return;PEND=null;const{e,res,k}=P;const g=Math.round(e.gold*k);S.gold+=g;let free=ship().cap-load();const got=[],left=GOODS.map(()=>0);
 e.cargo.forEach(([j,q])=>{q=Math.round(q*k);const n=Math.min(q,free);if(n>0){S.paid[j]=(S.paid[j]*S.cargo[j]+GOODS[j][1]*.6*n)/(S.cargo[j]+n);S.cargo[j]+=n;free-=n;got.push(`${n} ${GOODS[j][0]}`)}left[j]+=q-n});
 let msg=`Добыча: ${g} золота${got.length?", "+got.join(", "):""}.`;
 if(cap){const pc=prizeCrew(e.def),hull=Math.min(e.def.hull,Math.max(5,Math.round(Math.max(1,res.B.hull)*e.def.hull/e.f.hullMax)));
  S.prizes=S.prizes||[];S.prizes.push({id:++S.pid,name:e.name||e.def.n,def:Object.assign({},e.def),hull,cargo:left,crew:pc,nat:e.nat||null});setCrew(Math.max(1,S.crew-pc));
  const lt=left.reduce((a,b)=>a+b,0);msg+=` Корабль «${e.name||e.def.n}» захвачен и идёт на буксире${lt?` с грузом (${lt} ед.)`:""}. Призовая команда: ${pc}.`}
 log("🏆 "+msg,"good");if(e.npc!=null)NPC[e.npc]=newNPC(SEAN[Math.floor(Math.random()*SEAN.length)]);closeEnc()}
function repairPrize(i){if(busy())return;const p=S.prizes[i];if(!p)return;const need=Math.round(p.def.hull-p.hull),cost=need*5;if(need<=0)return;if(S.gold<cost){log("Не хватает золота.","bad");return}S.gold-=cost;p.hull=p.def.hull;log(`Захваченный корабль «${p.name}» починен за ${cost}.`);render()}
function sellPrize(i){if(busy())return;const p=S.prizes[i];if(!p)return;let net=0;p.cargo.forEach((q,j)=>{if(q>0){net+=sellUnits(S.port,j,q,false,sellMul()).net;p.cargo[j]=0}});const v=prizeValue(p);S.gold+=v+net;S.prizes.splice(i,1);if(p.crew)setCrew(S.crew+p.crew);sfx.coin();log(`Захваченный корабль «${p.name}» продан за ${v}${net?` (груз — ещё ${net})`:""}.`,"good");render()}
function prizeCargo(i,mode){if(busy())return;const p=S.prizes[i];if(!p)return;let free=ship().cap-load(),sold=0,moved=0;
 p.cargo.forEach((q,j)=>{if(q<=0)return;if(mode=="sell"){sold+=sellUnits(S.port,j,q,false,sellMul()).net;p.cargo[j]=0}
  else if(mode=="hold"){const n=Math.min(q,free);if(n>0){S.paid[j]=(S.paid[j]*S.cargo[j]+GOODS[j][1]*.6*n)/(S.cargo[j]+n);S.cargo[j]+=n;p.cargo[j]-=n;free-=n;moved+=n}}
  else if(mode=="ware"){const o=S.offices[S.port];if(o){const n=storeOffice(S.port,j,q,GOODS[j][1]*.6,GOODS[j][1]*1.2);p.cargo[j]-=n;moved+=n}}});
 if(sold){S.gold+=sold;sfx.coin()}log(mode=="sell"?`Груз захваченного корабля продан за ${sold}.`:`Перегружено ${moved} ед. груза.`);render()}
function prizeBlock(){const L=S.prizes||[];if(!L.length)return "";
 return `<h3>Захваченные корабли</h3><table><tr><th>Корабль</th><th>Корпус</th><th>Груз</th><th>Оценка</th><th></th></tr>`+L.map((p,i)=>{const cg=p.cargo.map((q,j)=>q>0?`${GOODS[j][0]} ${q}`:"").filter(Boolean).join(", ")||"пусто";
  return `<tr><td>${p.name} (${p.def.n})</td><td>${Math.round(p.hull)}/${p.def.hull}</td><td>${cg}</td><td>${prizeValue(p)}</td><td><button onclick="repairPrize(${i})">Починить (${Math.round(p.def.hull-p.hull)*5})</button><button onclick="sellPrize(${i})">Продать корабль</button><button onclick="prizeCargo(${i},'sell')">Продать груз</button><button onclick="prizeCargo(${i},'hold')">Груз в трюм</button>${S.offices[S.port]?`<button onclick="prizeCargo(${i},'ware')">Груз на склад</button>`:""}</td></tr>`}).join("")+`</table><div class="hint">Захваченные корабли идут за вами на буксире, поэтому вы плывёте медленнее. Здесь их можно починить, продать вместе с грузом или разгрузить.</div>`}


/* ---------- МАСТЕРСКАЯ ---------- */
const UPG=[["guns","Пушки",5],["hull","Усиление корпуса",5],["cap","Расширение трюма",4],["sail","Паруса и такелаж",4],["crew","Кубрик",4]];
const HULLC=["#8a5a2b","#6b4a2a","#3a3a3a","#7a2a22","#2b4a6b","#2f5a3a","#c9a227"],SAILC=["#f4efe0","#fff5d8","#d8ecff","#e8c4c4","#262626","#c8553a","#c9a227"],FLAGC=["#d22","#2a6fd0","#e8c33a","#3a9a4a","#ffffff","#7a2a9a","#111111"];
function ensureBase(sh){if(!sh.base)sh.base={guns:sh.guns,hull:sh.hull,cap:sh.cap,speed:sh.speed,crew:sh.crew};if(!sh.upg)sh.upg={guns:0,hull:0,cap:0,sail:0,crew:0};if(sh.spent==null)sh.spent=0}
function recalcShip(sh){ensureBase(sh);const b=sh.base,u=sh.upg,gs=[1,1,2,3][sh.tier||0];sh.guns=b.guns+u.guns*gs;sh.hull=Math.round(b.hull*(1+.1*u.hull));sh.cap=b.cap+u.cap*Math.max(2,Math.round(b.cap*.1));sh.speed=Math.round(b.speed*(1+.04*u.sail));sh.crew=b.crew+u.crew*Math.max(1,Math.round(b.crew*.1))}
const upgCost=(sh,l)=>Math.max(150,Math.round(sh.price*.07*(1+.5*l)));
function upgEffect(sh,k){const b=sh.base,gs=[1,1,2,3][sh.tier||0];return k=="guns"?`+${gs} пушки за уровень`:k=="hull"?"+10% прочности за уровень":k=="cap"?`+${Math.max(2,Math.round(b.cap*.1))} ед. трюма за уровень`:k=="sail"?"+4% скорости за уровень":`+${Math.max(1,Math.round(b.crew*.1))} мест для команды за уровень`}
function buyUpg(k){if(busy())return;const sh=ship();if(sh.none||PORTS[S.port].inland)return;ensureBase(sh);const d=UPG.find(u=>u[0]==k),l=sh.upg[k];if(l>=d[2])return;if(k=="guns"&&atWar(PORTS[S.port].nat)){log("В стране идёт война: пушки здесь не продаются.","bad");return}const c=SET.god?0:upgCost(sh,l);if(S.gold<c){log("Не хватает золота.","bad");return}
 S.gold-=c;sh.spent+=c;const oh=sh.hull;sh.upg[k]++;recalcShip(sh);S.hull=Math.min(sh.hull,S.hull+Math.max(0,sh.hull-oh));sfx.coin();log(`Корабль улучшен: ${d[1]}, уровень ${sh.upg[k]}.`,"good");render()}
function shade(h){const n=parseInt(h.slice(1),16),r=(n>>16)*.5|0,g=((n>>8)&255)*.5|0,b=(n&255)*.5|0;return"#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function setCol(part,c){const sh=ship();if(sh.none)return;sh.col=Object.assign({},sh.col);if(part=="hull"){sh.col.hull=c;sh.col.hull2=shade(c)}else if(part=="flag"){if(!sh.natc)sh.natc=sh.col.nat;sh.col.flag=c;sh.col.mark=c;sh.col.nat=null}else sh.col.sail=c;renderWin()}

const FLAGN=["EN","NL","ES","PT","FR","RU","SE","DK","HA","IT","OT","AR","IN","SEA","CN","JP","US","BR","LA","PI"],FLAGU={};
function flagUrl(n){if(FLAGU[n]!==undefined)return FLAGU[n];let u="";try{const cv=document.createElement("canvas");cv.width=44;cv.height=28;const c=cv.getContext("2d");c.scale(4,4);drawFlag(c,{nat:n,flag:"#999"},11,0,0);u=cv.toDataURL("image/png")}catch(e){u=""}return FLAGU[n]=u}
function setFlag(n){const sh=ship();if(sh.none)return;ensureBase(sh);if(!sh.natc)sh.natc=sh.col.nat||null;sh.col=Object.assign({},sh.col,{nat:n});log(n=="PI"?"🏴 Вы подняли пиратский флаг: на вас будут нападать все державы, заходить можно только в пиратские порты.":`🏳 Вы подняли флаг: ${NATN[n]}.`,n=="PI"?"bad":"good");renderWin();render()}
function natFlag(){const sh=ship();if(sh.none)return;sh.col=Object.assign({},sh.col,{nat:sh.natc||sh.col.nat});renderWin()}
function renameShip(){const el=document.getElementById("shipname"),sh=ship();if(!el||sh.none)return;sh.cn=(el.value||"").trim().slice(0,24);log(sh.cn?`Корабль переименован: «${sh.cn}».`:"Название корабля сброшено.");render()}
function drawPrev(){const cv=document.getElementById("shipprev");if(!cv||!cv.getContext)return;const c=cv.getContext("2d"),sh=ship();c.clearRect(0,0,260,140);c.fillStyle="#2a6f9c";c.fillRect(0,0,260,140);if(!sh.none)drawShip(c,130,82,2.7,1,sh.look,sh.col,performance.now()/1000,false)}
function tabRefit(){const sh=ship();if(sh.none)return"<p>У вас нет корабля.</p>";if(PORTS[S.port].inland)return"<p>В этом городе нет мастерской.</p>";ensureBase(sh);
 const sw=(arr,part)=>arr.map(c=>`<span class="sw" style="background:${c}" onclick="setCol('${part}','${c}')"></span>`).join("");
 let h=warBanner()+`<h3>Мастерская: ${sh.cn||sh.n}</h3><div style="display:flex;gap:14px;flex-wrap:wrap"><canvas id="shipprev" width="260" height="140" style="border-radius:8px;border:1px solid #6b8299"></canvas><div>Трюм ${sh.cap} · пушки ${sh.guns} · корпус ${S.hull}/${sh.hull} · скорость ${sh.speed} · команда до ${sh.crew}<br><span class="hint">Улучшения остаются с кораблём. При продаже корабля часть потраченного возвращается.</span></div></div>`;
 h+=`<h3>Улучшения</h3><table><tr><th>Улучшение</th><th>Уровень</th><th>Эффект</th><th>Цена</th><th></th></tr>`;
 UPG.forEach(([k,n,mx])=>{const l=sh.upg[k];h+=`<tr><td>${n}</td><td>${"▮".repeat(l)+"▯".repeat(mx-l)}</td><td>${upgEffect(sh,k)}</td><td>${l>=mx?"—":SET.god?0:upgCost(sh,l)}</td><td>${l>=mx?"Максимум":(k=="guns"&&atWar(PORTS[S.port].nat))?"Война — нет в продаже":`<button onclick="buyUpg('${k}')">Улучшить</button>`}</td></tr>`});
 h+=`</table>${sh.upg.guns>0?`<div class="srow"><button onclick="sellGun()">Продать пушку (+${gunRefund(sh)})</button></div>`:""}<h3>Внешний вид</h3><div class="srow">Корпус: ${sw(HULLC,"hull")}</div><div class="srow">Паруса: ${sw(SAILC,"sail")}</div><div class="srow">Флаг: ${FLAGL().map(n=>`<img class="fl ${sh.col.nat==n?"on":""}" src="${flagUrl(n)}" title="${NATN[n]}" onclick="setFlag('${n}')">`).join("")} <button onclick="natFlag()">Флаг страны</button><div class="hint">Под флагом другой державы вас считают её кораблём: её враги нападают на вас. На пиратский флаг нападают все.</div></div>`;
 h+=`<div class="srow">Название: <input id="shipname" value="${(sh.cn||"").replace(/"/g,"")}" placeholder="${sh.n}" maxlength="24" style="width:200px"> <button onclick="renameShip()">Назвать</button></div>`;
 return h}



/* ---------- СТИЛИ КАРТЫ, ЖЕЛЕЗНЫЕ ДОРОГИ, КОНТРАКТЫ, АВИАГРУЗ ---------- */
const LG0=[[0,"#f0ead6"],[.1,"#e2dcbf"],[.2,"#cfc99e"],[.3,"#b4bb86"],[.4,"#c3c78e"],[.5,"#d6c98e"],[.62,"#bcc088"],[.75,"#a9b87c"],[.9,"#cfc28a"],[1,"#b7bd86"]];
const PALS=[
{n:"Пергамент",y:1640,sea:["#d9cfa9","#cfc6a0","#c4bc94"],wave:"rgba(70,95,120,.3)",grid:"rgba(110,80,50,.17)",halo:"75,112,135",land:"#e8dcb5",lsh:"rgba(120,90,50,.55)",lg:LG0,mt:["#7a5c3a","#cdb283"],river:"rgba(70,110,140,.85)",sea1:"#cdc49c",coast:"rgba(58,36,16,.92)",ll:"rgba(75,42,16,.62)",ls:"rgba(45,70,100,.85)",cs:"rgba(90,55,25,.9)",cf:"rgba(90,55,25,.15)",ca:"rgba(150,40,30,.92)",cb:"rgba(90,55,25,.65)",ct:"#4a2c12",vig:"rgba(110,70,30,.5)",paper:1,cart:1,fr:["#4a2c12","#c9a24a"],bg:"#cdc49c"},
{n:"Гравюра",y:1750,sea:["#e6dfc6","#ddd6bb","#d3ccb0"],wave:"rgba(80,90,100,.22)",grid:"rgba(90,80,70,.12)",halo:"100,120,135",land:"#f0e9d0",lsh:"rgba(120,100,70,.4)",lg:[[0,"#f6f1e0"],[.1,"#ebe5cb"],[.2,"#dcd6b0"],[.3,"#c6cb98"],[.4,"#d0d4a0"],[.5,"#e0d6a2"],[.62,"#c9cf9a"],[.75,"#b9c88e"],[.9,"#d8cf9c"],[1,"#c5cb98"]],mt:["#6d5a45","#d6c4a0"],river:"rgba(80,110,140,.8)",sea1:"#ddd6bb",coast:"rgba(40,30,25,.9)",ll:"rgba(60,45,30,.6)",ls:"rgba(50,70,95,.8)",cs:"rgba(60,45,35,.9)",cf:"rgba(60,45,35,.12)",ca:"rgba(140,40,30,.9)",cb:"rgba(60,45,35,.6)",ct:"#2f2a24",vig:"rgba(100,80,50,.35)",paper:1,cart:1,fr:["#2f2a24","#b99b55"],bg:"#ddd6bb"},
{n:"Атлас",y:1850,sea:["#c4dbe6","#b3cfdd","#a3c3d4"],wave:"rgba(70,110,140,.25)",grid:"rgba(70,100,130,.15)",halo:"90,140,170",land:"#f3ecd0",lsh:"rgba(90,80,60,.35)",lg:[[0,"#f6f1e0"],[.1,"#ece6c8"],[.2,"#d9dfb0"],[.3,"#bfd59a"],[.4,"#cbdfa2"],[.5,"#e6dca4"],[.62,"#c4d99c"],[.75,"#b2d092"],[.9,"#dcd49a"],[1,"#c3d79e"]],mt:["#8c7a64","#d8ccb0"],river:"rgba(60,120,170,.9)",sea1:"#b3cfdd",coast:"rgba(50,70,90,.9)",ll:"rgba(70,50,40,.6)",ls:"rgba(30,70,110,.8)",cs:"rgba(40,60,80,.9)",cf:"rgba(40,60,80,.12)",ca:"rgba(160,50,40,.9)",cb:"rgba(60,80,100,.6)",ct:"#27384a",vig:"rgba(60,80,100,.25)",paper:0,cart:0,fr:["#27384a","#9aaec0"],bg:"#b3cfdd"},
{n:"Современная карта",y:1920,sea:["#9ec6df","#8bb9d6","#79abcc"],wave:"rgba(255,255,255,.12)",grid:"rgba(40,80,120,.14)",halo:"60,130,170",land:"#e6efc8",lsh:"rgba(60,80,60,.3)",lg:[[0,"#f2f4ea"],[.1,"#e3ead2"],[.2,"#cfe0a8"],[.3,"#a9d08a"],[.4,"#b8d98f"],[.5,"#e0d89a"],[.62,"#a8d48a"],[.75,"#8fc67a"],[.9,"#c9d68c"],[1,"#a6d08a"]],mt:["#8a7f6a","#cfc7b3"],river:"rgba(70,140,200,.9)",sea1:"#8bb9d6",coast:"rgba(60,90,70,.8)",ll:"rgba(40,50,45,.65)",ls:"rgba(20,60,100,.75)",cs:"rgba(30,50,60,.9)",cf:"rgba(30,50,60,.12)",ca:"rgba(190,50,40,.9)",cb:"rgba(40,60,70,.6)",ct:"#1f2f3d",vig:"rgba(40,70,100,.18)",paper:0,cart:0,fr:["#1f2f3d","#8fa8bf"],bg:"#8bb9d6"},
{n:"Цифровая карта",y:1990,sea:["#1f5f8b","#184f7a","#123f66"],wave:"rgba(160,210,240,.12)",grid:"rgba(200,230,255,.10)",halo:"120,190,230",land:"#7aa35c",lsh:"rgba(0,0,0,.35)",lg:[[0,"#e8eef2"],[.1,"#c6d3c0"],[.2,"#8fb07a"],[.3,"#5f9a52"],[.4,"#76ad58"],[.5,"#b3b060"],[.62,"#6aa84f"],[.75,"#4d9a46"],[.9,"#a0b062"],[1,"#7aa860"]],mt:["#5a4f45","#b0a592"],river:"rgba(120,200,255,.9)",sea1:"#184f7a",coast:"rgba(10,30,40,.8)",ll:"rgba(20,30,20,.7)",ls:"rgba(210,235,255,.8)",cs:"rgba(230,240,250,.9)",cf:"rgba(230,240,250,.15)",ca:"rgba(255,120,100,.95)",cb:"rgba(230,240,250,.65)",ct:"#e8f0f8",vig:"rgba(0,10,30,.4)",paper:0,cart:0,fr:["#0e1822","#5d7f9c"],bg:"#184f7a"}];
const UIS=[null,null,{bg:"#2b3a49",bd:"#a9bed1",b1:"#5b7a96",b2:"#3a566f",pn:"#1e2b38ee"},{bg:"#25323a",bd:"#9fb8c4",b1:"#4f7f8f",b2:"#34606e",pn:"#18262cee"},{bg:"#10171d",bd:"#4fa3c7",b1:"#1f6f93",b2:"#154d66",pn:"#0b1218ee"}];
let PAL=PALS[0];
function styleOf(y){let k=0;PALS.forEach((p,i)=>{if(y>=p.y)k=i});return k}
function styleSync(announce){const k=styleOf(dateOf(S.day).y);if(S.sty===k)return;S.sty=k;PAL=PALS[k];buildBase();let st=document.getElementById("stylex");if(!st){st=document.createElement("style");st.id="stylex";document.head.appendChild(st)}const u=UIS[k];st.textContent=u?`#win,.dbox,#sbox{background:${u.bg}!important;border-color:${u.bd}!important}button{background:linear-gradient(${u.b1},${u.b2})!important;border-color:${u.bd}!important}#detail,#log,#legend,#toast{background:${u.pn}!important;border-color:${u.bd}!important}#whead,#wfoot{border-color:${u.bd}!important}`:"";if(announce&&k>0)log(`🗺 Меняется стиль карт и книг: ${PAL.n}.`,"hist")}


/* ---------- ЖЕЛЕЗНЫЕ ДОРОГИ, КОНТРАКТЫ, АВИАГРУЗ ---------- */
const railEra=y=>y<1860?1:y<1900?2:y<1950?4:8;
function railState(){S.rail=S.rail||{offers:[],lines:[],id:0};S.contracts=S.contracts||[];S.cid=S.cid||0;S.air=S.air||[];S.pax=S.pax||[];S.paxT=S.paxT||{};S.fleet=S.fleet||[];S.jobs=S.jobs||[];S.terms=S.terms||[];S.apts=S.apts||[];S.vid=S.vid||0}
function railTick(){railState();const t=dateOf(S.day),R=S.rail;R.offers=R.offers.filter(o=>o.exp>S.day);
 if(t.y>=1830&&t.d==1&&R.offers.length<4&&Math.random()<.4){const ns=[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!="PI").map(p=>p.nat))],n=ns[Math.floor(Math.random()*ns.length)],ps=PORTS.map((p,i)=>i).filter(i=>PORTS[i].nat==n&&!PORTS[i].off);
  if(ps.length>1){for(let k=0;k<12;k++){const a=ps[Math.floor(Math.random()*ps.length)],b=ps[Math.floor(Math.random()*ps.length)];if(a==b)continue;const d=Math.hypot(px(PORTS[a])-px(PORTS[b]),py(PORTS[a])-py(PORTS[b]));if(d<35||d>170)continue;if(R.lines.concat(R.offers).some(o=>(o.a==a&&o.b==b)||(o.a==b&&o.b==a)))continue;
   const cost=Math.round(d*120*railEra(t.y)/100)*100;R.offers.push({id:++R.id,nat:n,a,b,cost,exp:S.day+180});log(`🚂 Правитель страны «${NATN[n]}» просит денег на железную дорогу ${PORTS[a].n} — ${PORTS[b].n}. Подробности: кнопка «🚂».`,"hist");break}}}
 if(t.d==1&&t.y>=1830)R.lines.forEach(l=>{const traffic=Math.min(3,1+(t.y-1830)/80);let rev=l.cost*3*traffic/12;if(atWar(l.nat))rev*=.5;const inc=Math.round(rev*l.rate/100);S.gold+=inc;l.total=(l.total||0)+inc});
 if(t.d==1&&R.lines.length&&t.m%3==0){const tot=R.lines.reduce((s,l)=>s+(l.total||0),0);log(`🚂 Дивиденды железных дорог: всего получено ${tot}.`,"good")}}
function railFund(id,fr){railState();const R=S.rail,o=R.offers.find(x=>x.id==id);if(!o)return;const amt=Math.round(o.cost*fr);if(S.gold<amt&&!SET.god){log("Не хватает золота для вклада.","bad");return}if(!SET.god)S.gold-=amt;
 const rate=+(1+24*fr).toFixed(2);R.lines.push({id:o.id,nat:o.nat,a:o.a,b:o.b,cost:o.cost,invest:amt,rate,since:S.day,total:0});R.offers=R.offers.filter(x=>x.id!=id);log(`🚂 Вы вложили ${amt} в дорогу ${PORTS[o.a].n} — ${PORTS[o.b].n} и получаете ${rate}% с перевозок.`,"good");sfx.coin();openRails();render()}
function railDecline(id){railState();S.rail.offers=S.rail.offers.filter(x=>x.id!=id);openRails()}
function openRails(){railState();const d=document.getElementById("dlg");d.style.display="flex";const R=S.rail;
 d.innerHTML=`<div class="dbox" style="max-width:760px;width:96vw"><h3>🚂 Железные дороги</h3><div class="hint">Правители просят денег на стройку. Чем больше вы вложите, тем выше ваша доля от перевозок: от 1% (малый вклад) до 25% (полное финансирование).</div><h3>Предложения</h3>`+(R.offers.length?R.offers.map(o=>`<div class="debt">«${NATN[o.nat]}»: дорога ${PORTS[o.a].n} — ${PORTS[o.b].n}, стоимость ${o.cost}, предложение до ${dateStr(o.exp)}.<br>`+[.25,.5,.75,1].map(f=>`<button onclick="railFund(${o.id},${f})">${Math.round(f*100)}% (${Math.round(o.cost*f)}) → ${(1+24*f).toFixed(1)}%</button>`).join("")+`<button onclick="railDecline(${o.id})">Отказать</button></div>`).join(""):"<div class='hint'>Сейчас предложений нет.</div>")+`<h3>Ваши дороги</h3>`+(R.lines.length?`<table>${R.lines.map(l=>`<tr><td>${PORTS[l.a].n} — ${PORTS[l.b].n}</td><td>${NATN[l.nat]}</td><td>вклад ${l.invest}</td><td>доля ${l.rate}%</td><td>получено ${l.total||0}</td></tr>`).join("")}</table>`:"<div class='hint'>Пока вы не вкладывались.</div>")+`<br><button onclick="closeDlg()">Закрыть</button></div>`}
function contractFill(id){railState();const c=S.contracts.find(x=>x.id==id);if(!c||S.port!=c.port||busy())return;if((S.cargo[c.j]||0)<c.q){log("Не хватает груза для контракта.","bad");return}S.cargo[c.j]-=c.q;const sum=c.q*c.pr;S.gold+=sum;c.done=1;log(`Контракт выполнен: получено ${sum} золотых.`,"good");sfx.coin();render()}
const AIRS={to:null,load:null};
function airLoad(j,dq){if(!AIRS.load)AIRS.load=GOODS.map(_=>0);AIRS.load[j]=Math.max(0,Math.min((S.cargo[j]||0)+__wq(j),AIRS.load[j]+dq));renderWin()}
function airFee(){const P=S.port;if(AIRS.to==null)return 0;const d=dist(P,AIRS.to),q=(AIRS.load||[]).reduce((s,x)=>s+x,0);return SET.god?0:Math.round(q*(8+d/15))}
function airSend(){railState();if(busy()||AIRS.to==null||!AIRS.load)return;const q=AIRS.load.reduce((s,x)=>s+x,0);if(!q)return;const fee=airFee();if(S.gold<fee){log("Не хватает золота на авиаперевозку.","bad");return}S.gold-=fee;const d=dist(S.port,AIRS.to),day=S.day+Math.max(1,Math.round(1+d/250));
 AIRS.load.forEach((n,j)=>{if(n>0){const k=__take(j,n);if(k>0)S.air.push({to:AIRS.to,j,q:k,day})}});AIRS.load=GOODS.map(_=>0);log(`✈ Груз отправлен самолётом в ${PORTS[AIRS.to].n}.`,"good");sfx.coin();render()}
function airTick(){railState();S.air=S.air.filter(a=>{if(a.day>S.day)return true;const r=sellUnits(a.to,a.j,a.q,true),net=Math.round(r.net*.97);S.gold+=net;log(`✈ Авиагруз прибыл в ${PORTS[a.to].n}: продано ${a.q} ед. «${GOODS[a.j][0]}» за ${net}.`,"co");return false})}
function tabAirCharter(){railState();if(!AIRS.load)AIRS.load=GOODS.map(_=>0);const P=S.port;let h=`<h3>✈ Авиагруз</h3><div class="hint">Груз с корабля отправляется самолётом в другой порт и продаётся там по цене в день прибытия. Цена перевозки растёт с расстоянием, срок от 1 до 7 дней.</div>`;
 const list=PORTS.map((p,i)=>i).filter(i=>i!==P&&!PORTS[i].off&&!PORTS[i].pirate).sort((a,b)=>PORTS[a].n.localeCompare(PORTS[b].n));
 h+=`<div>Куда: <select onchange="AIRS.to=+this.value;renderWin()"><option value="">—</option>${list.map(i=>`<option value="${i}" ${AIRS.to===i?"selected":""}>${PORTS[i].n}</option>`).join("")}</select></div>`;
 h+=`<table><tr><th>Товар</th><th>Корабль / склад</th>${AIRS.to!=null?`<th>Цена в ${PORTS[AIRS.to].n}</th>`:""}<th>В самолёт</th><th></th></tr>`;
 GOODS.forEach((g,j)=>{if(!(S.cargo[j]>0||__wq(j)>0))return;h+=`<tr><td>${g[0]}</td><td>${S.cargo[j]} / ${__wq(j)}</td>${AIRS.to!=null?`<td>${Math.round(priceOf(AIRS.to,j))}</td>`:""}<td>${AIRS.load[j]}</td><td><button onclick="airLoad(${j},-10)">−10</button><button onclick="airLoad(${j},-1)">−1</button><button onclick="airLoad(${j},1)">+1</button><button onclick="airLoad(${j},10)">+10</button></td></tr>`});
 h+=`</table><div style="margin-top:6px">Стоимость перевозки: <b>${airFee()}</b> <button class="go" ${AIRS.to!=null&&AIRS.load.some(x=>x>0)?"":"disabled"} onclick="airSend()">Отправить</button></div>`;
 if(S.air.length)h+=`<h3>В пути</h3><table>${S.air.map(a=>`<tr><td>${PORTS[a.to].n}</td><td>${a.q} ед. ${GOODS[a.j][0]}</td><td>прибытие ${dateStr(a.day)}</td></tr>`).join("")}</table>`;return h}
const RU_PROD={"Москва":[[G.arms,2.8],[G.powder,2.8]],"Нижний Новгород":[[G.arms,2.8],[G.powder,1.8]],"Вологда":[[G.powder,2.8]],"Архангельск":[[G.powder,1.8]],"Санкт-Петербург":[[G.arms,2.8],[G.powder,2.8]],"Казань":[[G.powder,1.8]],"Холмогоры":[[G.arms,1.8]],"Ярославль":[[G.arms,1.8]]};
PORTS.forEach(p=>{(RU_PROD[p.n]||[]).forEach(([g,r])=>{p.p=p.p.filter(a=>a[0]!=g);p.p.push([g,r])})});


/* ---------- ПАССАЖИРЫ, СОСТАВЫ, САМОЛЁТЫ ---------- */
const TRAINS=[[1830,"Паровоз с вагонами",30,40,60,4000],[1880,"Товарно-пассажирский состав",70,120,100,9000],[1930,"Тепловозный состав",150,300,160,20000],[1965,"Электропоезд",300,600,260,45000],[1995,"Скоростной поезд",200,800,500,90000]];
const PLANES=[[1920,"Биплан-почтовик",6,4,400,6000],[1936,"Дуглас",25,28,600,15000],[1958,"Реактивный лайнер",70,120,1500,60000],[1972,"Широкофюзеляжный лайнер",150,350,2000,150000]];
const pxd=(a,b)=>Math.hypot(px(PORTS[a])-px(PORTS[b]),py(PORTS[a])-py(PORTS[b]));
const curY=()=>dateOf(S.day).y,paxMul=()=>curY()<1830?1:Math.sqrt(railEra(curY()));
const fareOf=d=>Math.round((8+d*.35)*paxMul());
function paxOffers(){railState();const P=S.port,b=Math.floor(S.day/15),r=mulberry(P*131+b*7+1),L=[],m=curY()<1830?1:railEra(curY());for(let k=0;k<5;k++){const to=SEAN[Math.floor(r()*SEAN.length)];if(to==P||L.some(o=>o.to==to))continue;const key=P+"_"+to+"_"+b,n=Math.max(0,Math.round(PORTS[P].wealth/5*(.5+r()))*m-(S.paxT[key]||0));L.push({to,n,key,fare:fareOf(pxd(P,to)*.75)})}return L}
function paxBoard(to,key,k){railState();if(busy())return;const o=paxOffers().find(x=>x.key==key);if(!o)return;k=Math.min(k,o.n,ship().cap-load());if(k<=0){log("Нет места на корабле для пассажиров.","bad");return}S.paxT[key]=(S.paxT[key]||0)+k;const e=S.pax.find(p=>p.to==to&&p.fare==o.fare);if(e)e.n+=k;else S.pax.push({to,n:k,fare:o.fare});sfx.coin();render();renderWin()}
function paxArrive(t){railState();const l=S.pax.filter(p=>p.to==t);if(!l.length)return;const tot=l.reduce((s,p)=>s+p.n*p.fare,0),n=l.reduce((s,p)=>s+p.n,0);S.gold+=tot;S.pax=S.pax.filter(p=>p.to!=t);log(`🧳 Пассажиры (${n}) сошли в порту ${PORTS[t].n}: плата ${tot}.`,"good")}
function tabPax(){railState();let h=`<h3>🧳 Пассажиры</h3><div class="hint">Каждый пассажир занимает одну единицу трюма и платит при высадке. Свободно мест: ${ship().cap-load()}.</div>`;const L=paxOffers();
 h+=L.length?`<table><tr><th>Куда</th><th>Ждут</th><th>Плата за человека</th><th></th></tr>${L.map(o=>`<tr><td>${PORTS[o.to].n}</td><td>${o.n}</td><td>${o.fare}</td><td>${[1,5,10].map(k=>`<button ${o.n?"":"disabled"} onclick="paxBoard(${o.to},'${o.key}',${k})">+${k}</button>`).join("")}</td></tr>`).join("")}</table>`:"<p>Желающих плыть сейчас нет.</p>";
 if(S.pax.length)h+=`<h3>На борту</h3><table>${S.pax.map(p=>`<tr><td>${PORTS[p.to].n}</td><td>${p.n} чел.</td><td>по ${p.fare}</td></tr>`).join("")}</table>`;return h}
const availVeh=l=>{const y=curY();let k=-1;l.forEach((v,i)=>{if(y>=v[0])k=i});return k<0?[]:l.slice(Math.max(0,k-1),k+1)};
const termCost=()=>5000*railEra(Math.max(1830,curY())),aptCost=()=>8000*(curY()<1940?1:curY()<1970?2:4);
const termOK=()=>{railState();const P=S.port;return curY()>=1830&&(S.terms.includes(P)||S.rail.lines.some(l=>l.a==P||l.b==P))};
function buildTerm(){railState();const c=termCost();if(S.gold<c&&!SET.god){log("Не хватает золота.","bad");return}if(!SET.god)S.gold-=c;S.terms.push(S.port);log(`🚆 В порту ${PORTS[S.port].n} построен грузовой терминал.`,"good");sfx.coin();render();renderWin()}
function buildApt(){railState();const c=aptCost();if(S.gold<c&&!SET.god){log("Не хватает золота.","bad");return}if(!SET.god)S.gold-=c;S.apts.push(S.port);log(`✈ В порту ${PORTS[S.port].n} построен аэропорт.`,"good");sfx.coin();render();renderWin()}
function buyVeh(kind,k){railState();const l=availVeh(kind=="train"?TRAINS:PLANES),d=l[k];if(!d)return;if(S.gold<d[5]&&!SET.god){log("Не хватает золота.","bad");return}if(!SET.god)S.gold-=d[5];S.fleet.push({id:++S.vid,kind,name:d[1],cap:d[2],pax:d[3],speed:d[4],price:d[5],at:S.port,free:S.day});log(`Куплено: ${d[1]}.`,"good");sfx.coin();render();renderWin()}
function sellVeh(id){railState();const v=S.fleet.find(x=>x.id==id);if(!v||v.at!=S.port||v.free>S.day)return;S.gold+=Math.round(v.price*.5);S.fleet=S.fleet.filter(x=>x.id!=id);log(`${v.name} продан.`);render();renderWin()}
const VD={vid:null,to:null,load:null};
function vdLoad(j,dq){const v=S.fleet.find(x=>x.id==VD.vid);if(!v)return;if(!VD.load)VD.load=GOODS.map(_=>0);const used=VD.load.reduce((s,x)=>s+x,0)-VD.load[j];VD.load[j]=Math.max(0,Math.min((S.cargo[j]||0)+__wq(j),v.cap-used,VD.load[j]+dq));renderWin()}
function vdDem(){const P=S.port,w=Math.floor(S.day/7);S.vdU=S.vdU||{};return Math.max(0,Math.round(PORTS[P].wealth/4*(.6+mulberry(P*77+w)()))*Math.max(1,railEra(Math.max(1830,curY()))/2)-(S.vdU[P+"_"+w]||0))}
function vdDests(v){const P=S.port;if(v.kind=="train")return S.rail.lines.filter(l=>l.a==P||l.b==P).map(l=>l.a==P?l.b:l.a);return PORTS.map((p,i)=>i).filter(i=>i!==P&&!PORTS[i].off&&!PORTS[i].pirate)}
function sendVeh(){railState();if(busy())return;const v=S.fleet.find(x=>x.id==VD.vid);if(!v||v.at!=S.port||v.free>S.day||VD.to==null)return;if(!vdDests(v).includes(VD.to))return;const d=pxd(S.port,VD.to),days=Math.max(1,Math.round(d/v.speed)),n=Math.min(v.pax,vdDem()),load=[];{const wk_=S.port+"_"+Math.floor(S.day/7);S.vdU[wk_]=(S.vdU[wk_]||0)+n}
 (VD.load||[]).forEach((q,j)=>{if(q>0){const k=__take(j,q);if(k>0)load.push([j,k])}});S.jobs.push({vid:v.id,to:VD.to,load,n,fare:fareOf(d),day:S.day+days});v.at=VD.to;v.free=S.day+days;VD.load=null;log(`${v.kind=="train"?"🚆":"✈"} ${v.name} отправлен в ${PORTS[VD.to].n}: пассажиров ${n}, прибытие ${dateStr(S.day+days)}.`,"good");render();renderWin()}
function vehTick(){railState();S.jobs=S.jobs.filter(j=>{if(j.day>S.day)return true;let tot=j.n*j.fare;j.load.forEach(([g,q])=>{const r=sellUnits(j.to,g,q,true);tot+=r.net});S.gold+=Math.round(tot);const v=S.fleet.find(x=>x.id==j.vid);log(`${v&&v.kind=="train"?"🚆":"✈"} Рейс в ${PORTS[j.to].n} завершён: выручка ${Math.round(tot)} (пассажиров ${j.n}).`,"co");return false})}
function fleetUI(kind){railState();const P=S.port,list=availVeh(kind=="train"?TRAINS:PLANES);let h=`<h3>Купить</h3>`+(list.length?`<table><tr><th>Тип</th><th>Груз</th><th>Пассажиров</th><th>Скорость</th><th>Цена</th><th></th></tr>${list.map((d,k)=>`<tr><td>${d[1]}</td><td>${d[2]}</td><td>${d[3]}</td><td>${d[4]}</td><td>${d[5]}</td><td><button onclick="buyVeh('${kind}',${k})">Купить</button></td></tr>`).join("")}</table>`:"<p>Пока нет в продаже.</p>");
 const mine=S.fleet.filter(v=>v.kind==kind);h+=`<h3>Ваш парк</h3>`+(mine.length?`<table>${mine.map(v=>`<tr><td>${v.name}</td><td>${v.at==P?(v.free<=S.day?"здесь":"прибудет "+dateStr(v.free)):(v.free<=S.day?"в порту "+PORTS[v.at].n:"в пути в "+PORTS[v.at].n+" до "+dateStr(v.free))}</td><td>${v.at==P&&v.free<=S.day?`<button onclick="VD.vid=${v.id};VD.load=null;VD.to=null;renderWin()">Выбрать</button><button onclick="sellVeh(${v.id})">Продать</button>`:""}</td></tr>`).join("")}</table>`:"<p>Парк пуст.</p>");
 const v=S.fleet.find(x=>x.id==VD.vid&&x.kind==kind&&x.at==P&&x.free<=S.day);if(v){if(!VD.load)VD.load=GOODS.map(_=>0);const ds=vdDests(v);h+=`<h3>Рейс: ${v.name}</h3>`;
  h+=ds.length?`<div>Куда: <select onchange="VD.to=this.value===''?null:+this.value;renderWin()"><option value="">—</option>${ds.sort((a,b)=>PORTS[a].n.localeCompare(PORTS[b].n)).map(i=>`<option value="${i}" ${VD.to===i?"selected":""}>${PORTS[i].n}</option>`).join("")}</select></div>`:"<p>Нет направлений: для составов нужна ваша железная дорога от этого порта.</p>";
  h+=`<table><tr><th>Товар</th><th>Корабль / склад</th><th>В рейс</th><th></th></tr>${GOODS.map((g,j)=>(S.cargo[j]>0||__wq(j)>0)?`<tr><td>${g[0]}</td><td>${S.cargo[j]} / ${__wq(j)}</td><td>${VD.load[j]}</td><td><button onclick="vdLoad(${j},-10)">−10</button><button onclick="vdLoad(${j},-1)">−1</button><button onclick="vdLoad(${j},1)">+1</button><button onclick="vdLoad(${j},10)">+10</button></td></tr>`:"").join("")}</table>`;
  if(VD.to!=null){const d=pxd(P,VD.to);h+=`<div>В пути ~${Math.max(1,Math.round(d/v.speed))} дн. Пассажиров: до ${Math.min(v.pax,vdDem())} по ${fareOf(d)}.</div>`}
  h+=`<button class="go" ${VD.to!=null?"":"disabled"} onclick="sendVeh()">Отправить</button>`}
 return h}
function tabTerm(){railState();const P=S.port;if(!S.terms.includes(P))return `<h3>🚆 Грузовой терминал</h3><div class="hint">Терминал нужен, чтобы держать здесь составы и отправлять грузы и пассажиров по вашим железным дорогам.</div><button class="go" onclick="buildTerm()">Построить терминал (${termCost()})</button>`;return `<h3>🚆 Грузовой терминал</h3>`+fleetUI("train")}
function tabAir(){railState();const P=S.port;if(!S.apts.includes(P))return `<h3>✈ Аэропорт</h3><div class="hint">Аэропорт позволяет покупать самолёты, возить грузы и пассажиров и заказывать чартерные рейсы.</div><button class="go" onclick="buildApt()">Построить аэропорт (${aptCost()})</button>`;return `<h3>✈ Аэропорт</h3>`+fleetUI("plane")+tabAirCharter()}


/* ---------- ТОВАРЫ ПО ЭПОХАМ И КОНТРАКТЫ ---------- */
const goodOn=j=>{const y=GOODS[j][2];return!y||(typeof S!="undefined"&&S&&S.day!=null?dateOf(S.day).y>=y:false)};
const rndGood=()=>{let j,g=0;do{j=Math.floor(Math.random()*GOODS.length)}while(!goodOn(j)&&g++<50);return j};
const NGP={"cocoa": {"Картахена": 2.8, "Баия": 1.8, "Гавана": 1.8, "Санто-Доминго": 1.8, "Веракрус": 1.8, "Рио-де-Жанейро": 1.8}, "potato": {"Гамбург": 2.8, "Данциг": 2.8, "Москва": 1.8, "Ревель": 1.8, "Рига": 1.8, "Санкт-Петербург": 1.8, "Копенгаген": 1.8, "Амстердам": 1.8, "Бостон": 1.8, "Квебек": 1.8, "Нарва": 1.8}, "coal": {"Лондон": 2.8, "Гамбург": 1.8, "Кёльн": 2.8, "Сидней": 2.8, "Новый Амстердам": 2.8, "Филадельфия": 2.8, "Галифакс": 1.8, "Нагасаки": 1.8, "Магдебург": 1.8, "Ванкувер": 1.8, "Владивосток": 1.8}, "rubber": {"Малакка": 2.8, "Сингапур": 2.8, "Батавия": 1.8, "Бантам": 1.8, "Баия": 2.8, "Ресифи": 1.8, "Рио-де-Жанейро": 1.8, "Дакар": 1.8, "Аютия": 1.8}, "steel": {"Лондон": 2.8, "Гамбург": 2.8, "Стокгольм": 2.8, "Кёльн": 2.8, "Филадельфия": 2.8, "Магдебург": 1.8, "Москва": 1.8, "Санкт-Петербург": 1.8, "Нагасаки": 1.8, "Бостон": 1.8}, "oil": {"Басра": 2.8, "Бендер-Аббас": 2.8, "Астрахань": 2.8, "Новый Орлеан": 2.8, "Веракрус": 1.8, "Багдад": 1.8, "Мокка": 1.8, "Севастополь": 1.8}, "cars": {"Новый Амстердам": 2.8, "Кёльн": 2.8, "Гамбург": 1.8, "Нагасаки": 2.8, "Лондон": 1.8, "Бордо": 1.8, "Москва": 1.8, "Чарльстон": 1.8}, "elec": {"Нагасаки": 2.8, "Шанхай": 2.8, "Гонконг": 2.8, "Сингапур": 1.8, "Сан-Франциско": 2.8, "Нинбо": 1.8, "Стокгольм": 1.8, "Амстердам": 1.8}};
PORTS.forEach(p=>{for(const k in NGP){const r=NGP[k][p.n];if(r){p.p=p.p.filter(a=>a[0]!=G[k]);p.p.push([G[k],r])}}
 if(!p.pirate){if(p.w0>=30){[G.coal,G.oil].forEach(g=>p.c.push([g,.8]));if(p.w0>=35){[G.steel,G.cars,G.elec].forEach(g=>p.c.push([g,.8]))}}if("EBNM".includes(p.r)){[G.cocoa,G.potato].forEach(g=>p.c.push([g,.8]))}else if(p.w0>=30)p.c.push([G.cocoa,.8]);if(p.w0>=40)p.c.push([G.rubber,.8])}});
const NGG={"rye": {"Рига": 2.8, "Ревель": 2.8, "Нарва": 1.8, "Данциг": 2.8, "Кёнигсберг": 2.8, "Торунь": 2.8, "Варшава": 2.8, "Краков": 1.8, "Москва": 1.8, "Нижний Новгород": 1.8, "Ярославль": 2.8, "Вологда": 1.8, "Казань": 2.8, "Полоцк": 1.8, "Гамбург": 1.8, "Магдебург": 2.8, "Санкт-Петербург": 1.8, "Прага": 1.8}, "wheat": {"Одесса": 2.8, "Севастополь": 2.8, "Кафа": 2.8, "Килия": 2.8, "Александрия": 2.8, "Каир": 2.8, "Асуан": 1.8, "Неаполь": 2.8, "Марсель": 1.8, "Бордо": 2.8, "Вена": 2.8, "Франкфурт": 1.8, "Тунис": 2.8, "Алжир": 2.8, "Филадельфия": 2.8, "Новый Амстердам": 2.8, "Квебек": 1.8, "Буэнос-Айрес": 2.8, "Монтевидео": 2.8, "Вальпараисо": 2.8, "Сан-Франциско": 2.8, "Сидней": 2.8, "Ванкувер": 1.8, "Астрахань": 1.8, "Лондон": 1.8, "Белград": 1.8, "Бейрут": 1.8, "Багдад": 1.8}, "millet": {"Москва": 2.8, "Астрахань": 2.8, "Нижний Новгород": 1.8, "Казань": 2.8, "Ярославль": 1.8, "Полоцк": 1.8, "Пекин": 2.8, "Ханчжоу": 1.8, "Нанкин": 1.8, "Асуан": 2.8, "Сен-Луи": 2.8, "Дакар": 1.8, "Сурат": 1.8, "Патна": 1.8, "Хугли": 1.8, "Каир": 1.8, "Аютия": 1.8, "Массауа": 1.8}, "rice": {"Хугли": 2.8, "Патна": 2.8, "Дакка": 2.8, "Калькутта": 2.8, "Каликут": 2.8, "Кочин": 1.8, "Коломбо": 1.8, "Аютия": 2.8, "Малакка": 1.8, "Бантам": 2.8, "Батавия": 2.8, "Манила": 2.8, "Сингапур": 1.8, "Гуанчжоу": 2.8, "Сямэнь": 2.8, "Нинбо": 2.8, "Ханчжоу": 2.8, "Нанкин": 1.8, "Нагасаки": 2.8, "Венеция": 2.8, "Генуя": 1.8, "Каир": 2.8, "Александрия": 1.8, "Чарльстон": 2.8, "Саванна": 2.8, "Новый Орлеан": 2.8, "Баия": 1.8, "Рио-де-Жанейро": 1.8, "Сен-Луи": 1.8, "Мозамбик": 1.8}, "maize": {"Веракрус": 2.8, "Мехико": 2.8, "Акапулько": 1.8, "Картахена": 1.8, "Панама": 1.8, "Баия": 1.8, "Рио-де-Жанейро": 1.8, "Буэнос-Айрес": 1.8, "Бостон": 1.8, "Джеймстаун": 2.8, "Филадельфия": 1.8, "Новый Амстердам": 1.8, "Чарльстон": 1.8, "Новый Орлеан": 2.8, "Саванна": 2.8, "Монтевидео": 2.8, "Луанда": 2.8, "Мозамбик": 1.8, "Лиссабон": 1.8, "Севилья": 1.8, "Белград": 2.8, "Вена": 1.8}};
PORTS.forEach(p=>{for(const k in NGG){const r=NGG[k][p.n];if(r){p.p=p.p.filter(a=>a[0]!=G[k]);p.p.push([G[k],r])}}
 if(p.pirate)return;const has=g=>p.c.some(a=>a[0]==g),add=g=>{if(!has(g))p.c.push([g,.8])},r=p.r,w=p.w0>=30;
 if("NB".includes(r)||p.nat=="HA"||p.nat=="SE"||p.nat=="DK"||(r=="E"&&w))add(G.rye);
 if(w||"EM".includes(r))add(G.wheat);
 if("NAC".includes(r))add(G.millet);
 if("IWCAZ".includes(r)||(r=="M"&&w))add(G.rice);
 if("ZA".includes(r)||p.nat=="PT"||p.nat=="ES")add(G.maize)});
function goodsSync(announce){if(!ECON||!ECON[0])return;for(let j=0;j<GOODS.length;j++){if(!GOODS[j][2])continue;const on=goodOn(j),row0=ECON[0][j];if(!row0)continue;if(on&&row0.off){for(let i=0;i<ECON.length;i++){const k=ECON[i][j];if(!k)continue;k.off=false;k.s=(k.t!=null?k.t:qTarget(i,j)*QS)*rnd(.85,1.15);k.prev=priceOf(i,j)}if(announce)log(`🆕 В торговле появился новый товар: ${GOODS[j][0]}.`,"hist")}else if(!on&&!row0.off){for(let i=0;i<ECON.length;i++)if(ECON[i][j])ECON[i][j].off=true}}}
const CTYPES=[
{k:"war",t:"Военный заказ",ic:"⚔",w:3,cond:n=>atWar(n),g:()=>[G.arms,G.powder],m:[1.6,2.4],q:[10,40],d:120},
{k:"ration",t:"Провиант для армии",ic:"🍞",w:2,cond:n=>atWar(n),g:()=>[G.grain,G.rye,G.wheat,G.rice,G.maize,G.salt,G.fish],m:[1.5,2.2],q:[30,100],d:90},
{k:"fleet",t:"Нужды флота",ic:"⚓",w:2,cond:n=>atWar(n),g:()=>[G.wood,G.iron,G.cloth,G.salt],m:[1.5,2.1],q:[25,80],d:100},
{k:"court",t:"Заказ королевского двора",ic:"👑",w:2,cond:(n,i)=>PORTS[i].w0>=30,g:()=>[G.silk,G.porc,G.spice,G.wine,G.coffee,G.tea],m:[1.5,2.2],q:[6,20],d:150},
{k:"build",t:"Большая стройка",ic:"🏗",w:2,cond:()=>true,g:()=>[G.wood,G.iron,G.steel,G.coal],m:[1.4,2],q:[20,80],d:120},
{k:"colony",t:"Снабжение колонии",ic:"🏝",w:2,cond:(n,i)=>"ZIA".includes(PORTS[i].r),g:()=>[G.cloth,G.iron,G.grain,G.rice,G.maize,G.wine,G.rum],m:[1.4,2.1],q:[15,50],d:160},
{k:"famine",t:"Голод в городе",ic:"🌾",w:1,cond:()=>true,g:()=>[G.grain,G.rye,G.wheat,G.millet,G.rice,G.maize,G.potato],m:[2,3],q:[40,120],d:70},
{k:"tech",t:"Промышленный заказ",ic:"🏭",w:2,cond:()=>curY()>=1840,g:()=>[G.steel,G.coal,G.rubber,G.oil,G.cars,G.elec],m:[1.4,2],q:[15,60],d:120}];
function contractTick(){railState();const t=dateOf(S.day);S.contracts=S.contracts.filter(c=>c.due>S.day&&!c.done);
 if(t.d==1)for(let rep=0;rep<2&&S.contracts.length<12;rep++){if(Math.random()>.65)continue;
  for(let tr=0;tr<25;tr++){const i=SEAN[Math.floor(Math.random()*SEAN.length)];if(PORTS[i].inland)continue;const n=PORTS[i].nat,ok=CTYPES.filter(ct=>ct.cond(n,i)&&ct.g().some(j=>j!=null&&goodOn(j)));if(!ok.length)continue;
   let w=ok.reduce((s,c)=>s+c.w,0),r=Math.random()*w,ct=ok[0];for(const c of ok){r-=c.w;if(r<=0){ct=c;break}}
   const gl=ct.g().filter(j=>j!=null&&goodOn(j)),j=gl[Math.floor(Math.random()*gl.length)],q=Math.round((ct.q[0]+Math.random()*(ct.q[1]-ct.q[0]))*Math.max(1,vol())),pr=Math.max(Math.round(GOODS[j][1]*1.3),Math.round(priceOf(i,j)*(ct.m[0]+Math.random()*(ct.m[1]-ct.m[0]))));
   S.contracts.push({id:++S.cid,k:ct.k,t:ct.t,ic:ct.ic,nat:n,port:i,j,q,pr,due:S.day+ct.d});log(`${ct.ic} ${ct.t}: страна «${NATN[n]}» заказывает ${q} ед. товара «${GOODS[j][0]}» в порту ${PORTS[i].n}: ${pr} за единицу.`,ct.k=="war"||ct.k=="ration"||ct.k=="fleet"?"war":"co");break}}}
function contractBlock(){railState();const l=S.contracts.filter(c=>c.port==S.port&&!c.done&&c.due>S.day);let h="";if(l.length)h+=`<h3>📜 Контракты</h3>`+l.map(c=>`<div class="debt">${c.ic||"⚔"} <b>${c.t||"Военный заказ"}</b>: «${NATN[c.nat]}» заказывает ${c.q} ед. ${GOODS[c.j][0]} по ${c.pr} за ед. (всего ${c.q*c.pr}), срок до ${dateStr(c.due)}. У вас: ${S.cargo[c.j]||0}. <button onclick="contractFill(${c.id})">Выполнить</button></div>`).join("");return h}
function contractList(){railState();const l=S.contracts.filter(c=>!c.done&&c.due>S.day);return(l.length?`<h3>Заказы и контракты</h3><table>${l.map(c=>`<tr><td>${c.ic||"⚔"} ${c.t||"Военный заказ"}</td><td>${PORTS[c.port].n}</td><td>${c.q} ед. ${GOODS[c.j][0]}</td><td>${c.pr} за ед.</td><td>до ${dateStr(c.due)}</td></tr>`).join("")}</table>`:"")+((S.cour||[]).length?`<h3>Почта на борту</h3><table>${S.cour.map(c=>`<tr><td>📮 ${PORTS[c.to].n}</td><td>награда ${c.fee}</td><td>до ${dateStr(c.due)}</td></tr>`).join("")}</table>`:"")}
function courierOffers(){railState();S.courT=S.courT||{};const P=S.port,b=Math.floor(S.day/10),r=mulberry(P*313+b*11+5),L=[],k=Math.floor(r()*3);for(let n=0;n<k;n++){const to=SEAN[Math.floor(r()*SEAN.length)];if(to==P||L.some(o=>o.to==to))continue;const d=pxd(P,to);L.push({key:P+"_"+to+"_"+b,to,fee:Math.round((60+d*.9)*wageK()),days:Math.max(5,Math.round(d/Math.max(1,pxDay())*1.3)+4)})}return L.filter(o=>!S.courT[o.key])}
function courierTake(key){railState();const o=courierOffers().find(x=>x.key==key);if(!o||busy())return;S.courT[key]=1;S.cour=S.cour||[];S.cour.push({to:o.to,fee:o.fee,due:S.day+o.days});log(`📮 Вы взяли почту для порта ${PORTS[o.to].n}.`,"good");render();renderWin()}
function courierArrive(t){S.cour=S.cour||[];const l=S.cour.filter(c=>c.to==t);if(!l.length)return;l.forEach(c=>{const pay=S.day<=c.due?c.fee:Math.round(c.fee/2);S.gold+=pay;log(`📮 Почта доставлена в ${PORTS[t].n}: награда ${pay}${S.day<=c.due?"":" (с опозданием)"}.`,"good")});S.cour=S.cour.filter(c=>c.to!=t)}
function courierBlock(){const L=courierOffers();if(!L.length||PORTS[S.port].inland)return"";return `<h3>📮 Курьерская почта</h3>`+L.map(o=>`<div class="debt">Доставить письма в ${PORTS[o.to].n}, срок ${o.days} дн., награда ${o.fee} (место в трюме не занимает). <button onclick="courierTake('${o.key}')">Взять</button></div>`).join("")}

/* ---------- ВОЙНЫ И ХРОНИКА ---------- */
const WARS=[{"id": "tyw", "n": "Тридцатилетняя война", "a": ["ES", "HA"], "b": ["FR", "SE"], "vs": "", "s": [1618, 5], "e": [1648, 10]}, {"id": "ey", "n": "Восьмидесятилетняя война", "a": ["ES"], "b": ["NL"], "vs": "", "s": [1568, 5], "e": [1648, 1]}, {"id": "fs", "n": "Франко-испанская война", "a": ["FR"], "b": ["ES"], "vs": "", "s": [1635, 5], "e": [1659, 11]}, {"id": "prw", "n": "Война за независимость Португалии", "a": ["PT"], "b": ["ES"], "vs": "", "s": [1640, 12], "e": [1668, 2]}, {"id": "dpw", "n": "Голландско-португальская война", "a": ["NL"], "b": ["PT"], "vs": "", "s": [1602, 1], "e": [1663, 12]}, {"id": "tor", "n": "Датско-шведская война Торстенсона", "a": ["SE"], "b": ["DK"], "vs": "", "s": [1643, 12], "e": [1645, 8]}, {"id": "cre", "n": "Критская война", "a": ["OT"], "b": ["IT"], "vs": "", "s": [1645, 6], "e": [1669, 9]}, {"id": "ad1", "n": "Первая англо-голландская война", "a": ["EN"], "b": ["NL"], "vs": "", "s": [1652, 7], "e": [1654, 4]}, {"id": "as1", "n": "Англо-испанская война", "a": ["EN"], "b": ["ES"], "vs": "", "s": [1654, 10], "e": [1660, 5]}, {"id": "rp", "n": "Русско-польская война", "a": ["RU"], "b": [], "vs": "Речь Посполитая", "s": [1654, 5], "e": [1667, 1]}, {"id": "nw1", "n": "Северная война Карла X Густава", "a": ["SE"], "b": ["DK", "RU"], "vs": "", "s": [1655, 7], "e": [1660, 6]}, {"id": "msw", "n": "Моголо-сефевидская война за Кандагар", "a": ["IN"], "b": ["AR"], "vs": "", "s": [1649, 1], "e": [1653, 6]}, {"id": "omp", "n": "Оманцы против португальцев: Маскат", "a": ["AR"], "b": ["PT"], "vs": "", "s": [1650, 1], "e": [1650, 12]}, {"id": "qing", "n": "Падение Мин и завоевание Китая маньчжурами", "a": ["CN"], "b": [], "vs": "маньчжурские войска", "s": [1644, 4], "e": [1683, 8]}, {"id": "zel", "n": "Осада Форта Зеландия", "a": ["CN"], "b": ["NL"], "vs": "", "s": [1661, 4], "e": [1662, 2]}, {"id": "ott1", "n": "Австро-турецкая война", "a": ["OT"], "b": ["HA"], "vs": "", "s": [1663, 4], "e": [1664, 8]}, {"id": "ad2", "n": "Вторая англо-голландская война", "a": ["EN"], "b": ["NL", "DK", "FR"], "vs": "", "s": [1665, 3], "e": [1667, 7]}, {"id": "dev", "n": "Деволюционная война", "a": ["FR"], "b": ["ES"], "vs": "", "s": [1667, 5], "e": [1668, 5]}, {"id": "mak", "n": "Макассарская война", "a": ["NL"], "b": ["SEA"], "vs": "", "s": [1666, 7], "e": [1669, 11]}, {"id": "ad3", "n": "Третья англо-голландская война", "a": ["EN", "FR"], "b": ["NL", "DK"], "vs": "", "s": [1672, 3], "e": [1674, 2]}, {"id": "fd", "n": "Франко-голландская война", "a": ["FR"], "b": ["NL", "ES", "HA"], "vs": "", "s": [1672, 5], "e": [1678, 9]}, {"id": "sca", "n": "Сканская война", "a": ["SE", "FR"], "b": ["DK", "NL", "HA"], "vs": "", "s": [1675, 12], "e": [1679, 9]}, {"id": "rt1", "n": "Русско-турецкая война за Чигирин", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1676, 8], "e": [1681, 1]}, {"id": "dec", "n": "Деканские войны Аурангзеба", "a": ["IN"], "b": [], "vs": "маратхи и султанаты Декана", "s": [1681, 1], "e": [1707, 3]}, {"id": "ban", "n": "Голландско-бантамская война", "a": ["NL"], "b": ["SEA"], "vs": "", "s": [1682, 1], "e": [1684, 1]}, {"id": "gt", "n": "Великая Турецкая война", "a": ["OT"], "b": ["HA", "IT"], "vs": "", "s": [1683, 3], "e": [1699, 1]}, {"id": "rt2", "n": "Русско-турецкая война: Азовские походы", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1686, 5], "e": [1700, 7]}, {"id": "nyw", "n": "Девятилетняя война", "a": ["FR"], "b": ["EN", "NL", "HA", "ES"], "vs": "", "s": [1688, 9], "e": [1697, 9]}, {"id": "sb", "n": "Бирмано-сиамская война", "a": ["SEA"], "b": [], "vs": "Бирма", "s": [1662, 1], "e": [1664, 12]}, {"id": "mom", "n": "Осада Форта Иисус в Момбасе", "a": ["AR"], "b": ["PT"], "vs": "", "s": [1696, 12], "e": [1698, 12]}, {"id": "sp", "n": "Война за испанское наследство", "a": ["FR", "ES"], "b": ["EN", "NL", "HA"], "vs": "", "s": [1701, 5], "e": [1714, 3]}, {"id": "gnw", "n": "Великая Северная война", "a": ["RU", "DK"], "b": ["SE"], "vs": "", "s": [1700, 8], "e": [1721, 9]}, {"id": "rt3", "n": "Русско-турецкая война (Прутский и Белградский походы)", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1735, 5], "e": [1739, 9]}, {"id": "aus", "n": "Война за австрийское наследство", "a": ["FR", "ES"], "b": ["EN", "NL"], "vs": "", "s": [1740, 12], "e": [1748, 10]}, {"id": "sy", "n": "Семилетняя война", "a": ["RU", "FR", "ES"], "b": ["EN"], "vs": "", "s": [1756, 5], "e": [1763, 2]}, {"id": "rt4", "n": "Русско-турецкая война Екатерины", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1768, 10], "e": [1774, 7]}, {"id": "rev", "n": "Война за независимость США", "a": ["EN"], "b": ["US", "FR", "ES", "NL"], "vs": "", "s": [1775, 4], "e": [1783, 9]}, {"id": "rt5", "n": "Русско-турецкая война за Очаков", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1787, 8], "e": [1792, 1]}, {"id": "frw", "n": "Французские революционные войны", "a": ["FR"], "b": ["EN", "HA", "RU", "ES"], "vs": "", "s": [1792, 4], "e": [1802, 3]}, {"id": "nap", "n": "Наполеоновские войны", "a": ["FR"], "b": ["EN", "RU", "HA", "ES"], "vs": "", "s": [1803, 5], "e": [1815, 6]}, {"id": "w12", "n": "Англо-американская война", "a": ["US"], "b": ["EN"], "vs": "", "s": [1812, 6], "e": [1815, 2]}, {"id": "op1", "n": "Первая опиумная война", "a": ["EN"], "b": ["CN"], "vs": "", "s": [1839, 9], "e": [1842, 8]}, {"id": "cri", "n": "Крымская война", "a": ["RU"], "b": ["OT", "EN", "FR"], "vs": "", "s": [1853, 10], "e": [1856, 3]}, {"id": "op2", "n": "Вторая опиумная война", "a": ["EN", "FR"], "b": ["CN"], "vs": "", "s": [1856, 10], "e": [1860, 10]}, {"id": "fp", "n": "Франко-прусская война", "a": ["FR"], "b": ["HA"], "vs": "", "s": [1870, 7], "e": [1871, 5]}, {"id": "rt6", "n": "Русско-турецкая война за Балканы", "a": ["RU"], "b": ["OT"], "vs": "", "s": [1877, 4], "e": [1878, 3]}, {"id": "sj", "n": "Китайско-японская война", "a": ["JP"], "b": ["CN"], "vs": "", "s": [1894, 8], "e": [1895, 4]}, {"id": "sa", "n": "Испано-американская война", "a": ["US"], "b": ["ES"], "vs": "", "s": [1898, 4], "e": [1898, 8]}, {"id": "rj", "n": "Русско-японская война", "a": ["RU"], "b": ["JP"], "vs": "", "s": [1904, 2], "e": [1905, 9]}, {"id": "ww1", "n": "Первая мировая война", "a": ["EN", "FR", "RU", "IT", "JP", "US"], "b": ["HA", "OT"], "vs": "", "s": [1914, 7], "e": [1918, 11]}, {"id": "ww2", "n": "Вторая мировая война", "a": ["EN", "FR", "RU", "US", "CN"], "b": ["HA", "IT", "JP"], "vs": "", "s": [1939, 9], "e": [1945, 9]}, {"id": "kor", "n": "Корейская война", "a": ["US"], "b": ["CN"], "vs": "", "s": [1950, 6], "e": [1953, 7]}, {"id": "vn", "n": "Война во Вьетнаме", "a": ["US"], "b": ["SEA"], "vs": "", "s": [1965, 3], "e": [1975, 4]}, {"id": "flk", "n": "Фолклендская война", "a": ["EN"], "b": ["LA"], "vs": "", "s": [1982, 4], "e": [1982, 6]}],HIST=[{"y": 1640, "m": 12, "t": "Португалия провозгласила независимость от Испании: королём стал Иоанн IV Браганса.", "ev": [], "nat": [], "stock": []}, {"y": 1641, "m": 1, "t": "Голландцы с союзниками из Джохора взяли Малакку у португальцев.", "ev": [], "nat": [["Малакка", "NL"]], "stock": []}, {"y": 1641, "m": 5, "t": "Голландцев переселили на остров Дэдзима: Япония закрылась для остальных иностранцев.", "ev": [["Нагасаки", "silk", "cons", 1.5, 180]], "nat": [], "stock": []}, {"y": 1642, "m": 5, "t": "Основан Виль-Мари (Монреаль) — французский форпост на Святом Лаврентии.", "ev": [], "nat": [], "stock": [], "on": ["Монреаль"], "canal": ""}, {"y": 1642, "m": 8, "t": "В Англии началась гражданская война между королём и парламентом.", "ev": [["Лондон", "iron", "cons", 1.6, 180], ["Лондон", "cloth", "prod", 0.7, 150]], "nat": [], "stock": []}, {"y": 1643, "m": 1, "t": "Французы основали поселение Кайенна в Гвиане.", "ev": [], "nat": [], "stock": [], "on": ["Кайенна"], "canal": ""}, {"y": 1643, "m": 5, "t": "Людовик Четырнадцатый стал королём Франции: начинается эпоха Короля-Солнца.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1644, "m": 4, "t": "Повстанцы взяли Пекин, династия Мин пала. Маньчжуры идут на юг.", "ev": [["Гуанчжоу", "silk", "prod", 0.7, 200], ["Нинбо", "silk", "prod", 0.7, 200], ["Нанкин", "silk", "prod", 0.6, 200]], "nat": [], "stock": []}, {"y": 1647, "m": 1, "t": "Основан Охотск: русские выходят к Тихому океану.", "ev": [], "nat": [], "stock": [], "on": ["Охотск"], "canal": ""}, {"y": 1648, "m": 6, "t": "Восстание Хмельницкого охватило Украину: хлебная торговля на Балтике нарушена.", "ev": [["Данциг", "grain", "prod", 0.6, 240]], "nat": [], "stock": []}, {"y": 1648, "m": 10, "t": "Вестфальский мир закончил Тридцатилетнюю войну; торговля в Германии оживает.", "ev": [["Гамбург", "cloth", "cons", 1.4, 200], ["Гамбург", "grain", "prod", 1.3, 200]], "nat": [], "stock": []}, {"y": 1649, "m": 1, "t": "Основан Анадырский острог на крайнем северо-востоке.", "ev": [], "nat": [], "stock": [], "on": ["Анадырск"], "canal": ""}, {"y": 1649, "m": 2, "t": "В Англии казнён Карл I, страна стала республикой.", "ev": [], "nat": [], "stock": []}, {"y": 1651, "m": 10, "t": "Английский Навигационный акт ударил по голландскому посредничеству в торговле.", "ev": [["Амстердам", "cloth", "cons", 0.8, 200]], "nat": [], "stock": []}, {"y": 1652, "m": 4, "t": "Ян ван Рибек основал в Кейптауне станцию снабжения для кораблей ВОК.", "ev": [["Кейптаун", "grain", "prod", 1.5, 300]], "nat": [], "stock": []}, {"y": 1654, "m": 1, "t": "Голландцы потеряли Бразилию: Ресифи взяли португальцы.", "ev": [], "nat": [["Ресифи", "PT"]], "stock": []}, {"y": 1655, "m": 5, "t": "Англичане захватили Ямайку у испанцев: в Карибском море множатся корсары.", "ev": [["Санто-Доминго", "arms", "cons", 1.8, 240]], "nat": [], "stock": []}, {"y": 1655, "m": 5, "t": "Англичане взяли Ямайку: Порт-Ройал становится базой флота и корсаров.", "ev": [], "nat": [], "stock": [], "on": ["Порт-Ройал"], "canal": ""}, {"y": 1656, "m": 5, "t": "Голландцы взяли Коломбо и вытеснили португальцев с Цейлона.", "ev": [], "nat": [["Коломбо", "NL"]], "stock": []}, {"y": 1659, "m": 1, "t": "Французы основали Сен-Луи в устье Сенегала.", "ev": [], "nat": [], "stock": [], "on": ["Сен-Луи"], "canal": ""}, {"y": 1660, "m": 5, "t": "Реставрация: Карл Второй вернулся на английский престол.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1661, "m": 3, "t": "Людовик Четырнадцатый взял власть в свои руки: Франция становится сильнейшей державой Европы.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1661, "m": 5, "t": "Бомбей перешёл к Англии как приданое Екатерины Браганса.", "ev": [], "nat": [["Бомбей", "EN"]], "stock": [], "on": [], "canal": ""}, {"y": 1662, "m": 2, "t": "Колонга изгнал голландцев с Тайваня: Форт Зеландия перешёл к Китаю.", "ev": [], "nat": [["Форт Зеландия", "CN"]], "stock": []}, {"y": 1663, "m": 1, "t": "Голландцы взяли Кочин: португальское владычество на Малабаре рухнуло.", "ev": [], "nat": [["Кочин", "NL"]], "stock": []}, {"y": 1664, "m": 1, "t": "Шиваджи разграбил Сурат: торговля в городе нарушена.", "ev": [["Сурат", "cotton", "prod", 0.4, 200]], "nat": [], "stock": [["Сурат", "cotton", 0.3]]}, {"y": 1664, "m": 9, "t": "Англичане захватили Новый Амстердам и назвали его Нью-Йорком.", "ev": [], "nat": [["Новый Амстердам", "EN"]], "stock": []}, {"y": 1664, "m": 9, "t": "Основана Французская Ост-Индская компания.", "ev": [["Бордо", "spice", "prod", 1.3, 200]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1665, "m": 6, "t": "В Лондоне бушует Великая чума: торговля замерла.", "ev": [["Лондон", null, "prod", 0.4, 180], ["Лондон", null, "cons", 0.6, 180]], "nat": [], "stock": []}, {"y": 1666, "m": 9, "t": "Великий лондонский пожар уничтожил склады и пол-города.", "ev": [["Лондон", "wood", "cons", 2, 150], ["Лондон", "cloth", "cons", 2, 150]], "nat": [], "stock": [["Лондон", "cloth", 0.2], ["Лондон", "wood", 0.2]]}, {"y": 1667, "m": 1, "t": "Андрусовское перемирие: Россия вернула Смоленск и получила Киев.", "ev": [], "nat": [], "stock": []}, {"y": 1668, "m": 7, "t": "Генри Морган разграбил Портобело.", "ev": [], "nat": [], "stock": [["Портобело", "silver", 0.2], ["Портобело", "gold", 0.2]]}, {"y": 1669, "m": 9, "t": "Османы взяли Кандию: Крит потерян для Венеции.", "ev": [], "nat": [], "stock": []}, {"y": 1670, "m": 4, "t": "Англичане основали Чарльстон в Каролине.", "ev": [], "nat": [], "stock": [], "on": ["Чарльстон"], "canal": ""}, {"y": 1670, "m": 5, "t": "Основана Компания Гудзонова залива: англичане идут за мехами на север.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1670, "m": 5, "t": "Английская Компания Гудзонова залива получила хартию.", "ev": [["Лондон", "fur", "cons", 1.3, 200]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1671, "m": 1, "t": "Морган взял и разорил Панаму.", "ev": [], "nat": [], "stock": [["Панама", "silver", 0.2], ["Панама", "gold", 0.2]]}, {"y": 1672, "m": 1, "t": "Мангазея пришла в упадок и покинута жителями.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1674, "m": 1, "t": "Французская компания основала Пондишери в Индии.", "ev": [], "nat": [], "stock": [], "on": ["Пондишери"], "canal": ""}, {"y": 1674, "m": 6, "t": "Шиваджи коронован: поднимается Маратхская держава.", "ev": [], "nat": [], "stock": []}, {"y": 1681, "m": 1, "t": "Бахчисарайский мир: Россия закрепила за собой Левобережную Украину.", "ev": [], "nat": [], "stock": []}, {"y": 1682, "m": 4, "t": "Пётр Первый стал царём России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1682, "m": 10, "t": "Уильям Пенн основал Филадельфию.", "ev": [], "nat": [], "stock": [], "on": ["Филадельфия"], "canal": ""}, {"y": 1683, "m": 9, "t": "Османы разбиты под Веной: начинается их отступление.", "ev": [], "nat": [], "stock": []}, {"y": 1685, "m": 2, "t": "Яков Второй взошёл на английский престол.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1686, "m": 9, "t": "Габсбурги освободили Буду от османов.", "ev": [], "nat": [["Буда", "HA"]], "stock": [], "on": [], "canal": ""}, {"y": 1688, "m": 11, "t": "Славная революция: Вильгельм Оранский стал королём Англии.", "ev": [], "nat": [], "stock": []}, {"y": 1689, "m": 8, "t": "Нерчинский договор установил границу России и Китая.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1690, "m": 8, "t": "Англичане основали Калькутту на реке Хугли.", "ev": [], "nat": [], "stock": [], "on": ["Калькутта"], "canal": ""}, {"y": 1694, "m": 7, "t": "Основан Банк Англии.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1696, "m": 7, "t": "Русские войска взяли Азов: Россия выходит к южным морям.", "ev": [], "nat": [], "stock": []}, {"y": 1696, "m": 12, "t": "Оманцы осадили Форт Иисус в Момбасе.", "ev": [], "nat": [], "stock": []}, {"y": 1697, "m": 4, "t": "Карл Двенадцатый стал королём Швеции.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1700, "m": 7, "t": "Константинопольский мир: Азов остаётся за Россией.", "ev": [], "nat": [], "stock": []}, {"y": 1700, "m": 11, "t": "Умер Карл II Испанский: Европа готовится к войне за его наследство.", "ev": [], "nat": [], "stock": []}, {"y": 1702, "m": 3, "t": "Анна стала королевой Англии.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1703, "m": 5, "t": "Пётр Первый основал Санкт-Петербург: у России появился порт на Балтике.", "ev": [], "nat": [], "stock": [], "on": ["Санкт-Петербург"], "canal": ""}, {"y": 1707, "m": 5, "t": "Англия и Шотландия объединились в Великобританию.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1714, "m": 8, "t": "Георг Первый Ганноверский стал королём Великобритании.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1715, "m": 9, "t": "Людовик Пятнадцатый стал королём Франции.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1718, "m": 5, "t": "Французы основали Новый Орлеан в устье Миссисипи.", "ev": [], "nat": [], "stock": [], "on": ["Новый Орлеан"], "canal": ""}, {"y": 1721, "m": 1, "t": "Французы заняли Маврикий: основан Порт-Луи.", "ev": [], "nat": [], "stock": [], "on": ["Порт-Луи"], "canal": ""}, {"y": 1721, "m": 10, "t": "Пётр Первый провозглашён императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1726, "m": 1, "t": "Испанцы основали Монтевидео.", "ev": [], "nat": [], "stock": [], "on": ["Монтевидео"], "canal": ""}, {"y": 1731, "m": 6, "t": "Основана Шведская Ост-Индская компания в Гётеборге.", "ev": [["Стокгольм", "tea", "cons", 1.3, 200]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1733, "m": 2, "t": "Основана Саванна: английская колония Джорджия.", "ev": [], "nat": [], "stock": [], "on": ["Саванна"], "canal": ""}, {"y": 1740, "m": 5, "t": "Фридрих Второй стал королём Пруссии.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1749, "m": 6, "t": "Англичане основали Галифакс на берегу Новой Шотландии.", "ev": [], "nat": [], "stock": [], "on": ["Галифакс"], "canal": ""}, {"y": 1755, "m": 1, "t": "Основан Рангун в Бирме.", "ev": [], "nat": [], "stock": [], "on": ["Рангун"], "canal": ""}, {"y": 1760, "m": 10, "t": "Георг Третий стал королём Великобритании.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1762, "m": 7, "t": "Екатерина Вторая взошла на русский престол.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1763, "m": 2, "t": "Парижский мир: Франция уступила Канаду Англии.", "ev": [], "nat": [["Квебек", "EN"]], "stock": [], "on": [], "canal": ""}, {"y": 1774, "m": 5, "t": "Людовик Шестнадцатый стал королём Франции.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1776, "m": 7, "t": "Американские колонии объявили независимость. Испанцы основали Сан-Франциско.", "ev": [], "nat": [], "stock": [], "on": ["Сан-Франциско"], "canal": ""}, {"y": 1782, "m": 4, "t": "Основан Бангкок — новая столица Сиама.", "ev": [], "nat": [], "stock": [], "on": ["Бангкок"], "canal": ""}, {"y": 1783, "m": 4, "t": "Россия присоединила Крым и основала Севастополь.", "ev": [], "nat": [["Кафа", "RU"]], "stock": [], "on": ["Севастополь"], "canal": ""}, {"y": 1783, "m": 9, "t": "Версальский мир: США получили независимость.", "ev": [], "nat": [["Бостон", "US"], ["Новый Амстердам", "US"], ["Джеймстаун", "US"], ["Филадельфия", "US"], ["Чарльстон", "US"], ["Саванна", "US"]], "stock": [], "on": [], "canal": ""}, {"y": 1788, "m": 1, "t": "Англичане основали Сидней: начало колонизации Австралии.", "ev": [], "nat": [], "stock": [], "on": ["Сидней"], "canal": ""}, {"y": 1789, "m": 7, "t": "Взятие Бастилии: началась Французская революция.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1793, "m": 1, "t": "Казнён Людовик Шестнадцатый.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1794, "m": 1, "t": "Основана Одесса.", "ev": [], "nat": [], "stock": [], "on": ["Одесса"], "canal": ""}, {"y": 1796, "m": 2, "t": "Англичане взяли у голландцев Коломбо.", "ev": [], "nat": [["Коломбо", "EN"]], "stock": [], "on": [], "canal": ""}, {"y": 1796, "m": 11, "t": "Павел Первый стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1799, "m": 11, "t": "Наполеон Бонапарт стал первым консулом Франции.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1799, "m": 12, "t": "Основана Российско-Американская компания; распущена Голландская Ост-Индская компания.", "ev": [], "nat": [], "stock": [], "on": ["Новоархангельск"], "canal": ""}, {"y": 1801, "m": 3, "t": "Александр Первый стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1803, "m": 4, "t": "США купили у Франции Луизиану: Новый Орлеан стал американским.", "ev": [], "nat": [["Новый Орлеан", "US"]], "stock": [], "on": [], "canal": ""}, {"y": 1804, "m": 12, "t": "Наполеон провозглашён императором французов.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1805, "m": 10, "t": "Трафальгарское сражение: британский флот разгромил французский и испанский.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1806, "m": 1, "t": "Англичане окончательно заняли Кейптаун.", "ev": [], "nat": [["Кейптаун", "EN"]], "stock": [], "on": [], "canal": ""}, {"y": 1812, "m": 1, "t": "Русские основали Форт Росс в Калифорнии.", "ev": [], "nat": [], "stock": [], "on": ["Форт Росс"], "canal": ""}, {"y": 1812, "m": 6, "t": "Наполеон вторгся в Россию и потерпел крах.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1814, "m": 3, "t": "Падение Наполеона: Людовик Восемнадцатый вернулся на престол.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1815, "m": 6, "t": "Ватерлоо и Венский конгресс переустроили Европу.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1816, "m": 7, "t": "Аргентина провозгласила независимость.", "ev": [], "nat": [["Буэнос-Айрес", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1818, "m": 2, "t": "Чили стало независимым.", "ev": [], "nat": [["Вальпараисо", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1819, "m": 2, "t": "Стамфорд Раффлз основал Сингапур.", "ev": [], "nat": [["Сингапур", "EN"]], "stock": [], "on": ["Сингапур"], "canal": ""}, {"y": 1819, "m": 8, "t": "Колумбия стала независимой.", "ev": [], "nat": [["Картахена", "LA"], ["Портобело", "LA"], ["Панама", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1821, "m": 9, "t": "Мексика стала независимой.", "ev": [], "nat": [["Веракрус", "LA"], ["Акапулько", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1822, "m": 9, "t": "Бразилия провозгласила независимость.", "ev": [], "nat": [["Баия", "BR"], ["Ресифи", "BR"], ["Рио-де-Жанейро", "BR"]], "stock": [], "on": [], "canal": ""}, {"y": 1824, "m": 1, "t": "Англичане основали Дурбан.", "ev": [], "nat": [], "stock": [], "on": ["Дурбан"], "canal": ""}, {"y": 1824, "m": 3, "t": "Англичане взяли Малакку по договору с голландцами.", "ev": [], "nat": [["Малакка", "EN"]], "stock": [], "on": [], "canal": ""}, {"y": 1824, "m": 12, "t": "Битва при Аякучо: Перу стало свободным.", "ev": [], "nat": [["Кальяо", "LA"], ["Арика", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1825, "m": 9, "t": "Открыта первая в мире общественная железная дорога: Стоктон — Дарлингтон.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1825, "m": 12, "t": "Николай Первый стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1830, "m": 7, "t": "Июльская революция: Луи-Филипп стал королём французов.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1830, "m": 9, "t": "Открыта линия Ливерпуль — Манчестер: начался век железных дорог.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1835, "m": 1, "t": "Основан Мельбурн.", "ev": [], "nat": [], "stock": [], "on": ["Мельбурн"], "canal": ""}, {"y": 1836, "m": 1, "t": "Основан Аделаида.", "ev": [], "nat": [], "stock": [], "on": ["Аделаида"], "canal": ""}, {"y": 1837, "m": 6, "t": "Виктория взошла на британский престол.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1840, "m": 1, "t": "Основан Окленд в Новой Зеландии.", "ev": [], "nat": [], "stock": [], "on": ["Окленд"], "canal": ""}, {"y": 1841, "m": 1, "t": "Англичане заняли Гонконг.", "ev": [], "nat": [["Гонконг", "EN"]], "stock": [], "on": ["Гонконг"], "canal": ""}, {"y": 1843, "m": 11, "t": "Шанхай открыт для иностранной торговли.", "ev": [], "nat": [], "stock": [], "on": ["Шанхай"], "canal": ""}, {"y": 1844, "m": 2, "t": "Доминиканская республика стала независимой.", "ev": [], "nat": [["Санто-Доминго", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1848, "m": 2, "t": "Революции охватили Европу.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1848, "m": 2, "t": "Мексика уступила Калифорнию США.", "ev": [], "nat": [["Сан-Франциско", "US"]], "stock": [], "on": [], "canal": ""}, {"y": 1848, "m": 12, "t": "В Калифорнии нашли золото: начинается золотая лихорадка.", "ev": [["Сан-Франциско", "gold", "prod", 2.5, 300]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1851, "m": 11, "t": "Открыта железная дорога Санкт-Петербург — Москва.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1852, "m": 12, "t": "Наполеон Третий провозглашён императором французов.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1855, "m": 3, "t": "Александр Второй стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1857, "m": 12, "t": "Вблизи Дакара основан французский форт: растёт колониальная Африка.", "ev": [], "nat": [], "stock": [], "on": ["Дакар"], "canal": ""}, {"y": 1858, "m": 8, "t": "Индия перешла под власть британской Короны.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1859, "m": 1, "t": "Французы заняли Сайгон.", "ev": [], "nat": [], "stock": [], "on": ["Сайгон"], "canal": ""}, {"y": 1859, "m": 4, "t": "Начато строительство Суэцкого канала.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1860, "m": 7, "t": "Россия основала Владивосток.", "ev": [], "nat": [], "stock": [], "on": ["Владивосток"], "canal": ""}, {"y": 1861, "m": 1, "t": "Британцы заняли Лагос.", "ev": [], "nat": [], "stock": [], "on": ["Лагос"], "canal": ""}, {"y": 1861, "m": 3, "t": "Объединение Италии; в России отменено крепостное право.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1861, "m": 4, "t": "В США началась Гражданская война.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1869, "m": 5, "t": "Построена первая трансконтинентальная железная дорога в США.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1869, "m": 11, "t": "Открыт Суэцкий канал.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1871, "m": 1, "t": "Провозглашена Германская империя.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1876, "m": 3, "t": "Белл изобрёл телефон.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1881, "m": 3, "t": "Александр Третий стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1886, "m": 1, "t": "Карл Бенц запатентовал первый автомобиль.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1886, "m": 5, "t": "Ванкувер вырос у конца Канадской Тихоокеанской железной дороги.", "ev": [], "nat": [], "stock": [], "on": ["Ванкувер"], "canal": ""}, {"y": 1891, "m": 5, "t": "Начато строительство Транссибирской магистрали.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1894, "m": 11, "t": "Николай Второй стал императором России.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1898, "m": 12, "t": "Парижский договор: Манила и Куба вышли из-под власти Испании.", "ev": [], "nat": [["Манила", "US"], ["Гавана", "LA"]], "stock": [], "on": [], "canal": ""}, {"y": 1901, "m": 1, "t": "Умерла королева Виктория: Эдуард Седьмой стал королём.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1903, "m": 12, "t": "Братья Райт совершили первый полёт на самолёте.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1908, "m": 10, "t": "Генри Форд выпустил модель «Т»: начинается эпоха автомобилей и грузовиков.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1910, "m": 5, "t": "Георг Пятый стал королём Великобритании.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1912, "m": 4, "t": "Погиб Титаник.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1914, "m": 8, "t": "Открыт Панамский канал: пути Атлантики и Тихого океана соединены.", "ev": [], "nat": [], "stock": [], "on": [], "canal": "panama"}, {"y": 1917, "m": 3, "t": "В России пала монархия: Николай Второй отрёкся от престола.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1919, "m": 6, "t": "Версальский мир завершил Первую мировую войну.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1919, "m": 8, "t": "Открыты первые регулярные авиалинии: самолёты начинают возить почту и грузы.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1922, "m": 10, "t": "Муссолини пришёл к власти в Италии.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1927, "m": 5, "t": "Линдберг перелетел через Атлантику.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1929, "m": 10, "t": "Крах на нью-йоркской бирже: началась Великая депрессия.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1933, "m": 1, "t": "Гитлер стал канцлером Германии.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1936, "m": 12, "t": "Эдуард Восьмой отрёкся от престола: королём стал Георг Шестой.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1945, "m": 8, "t": "Атомные бомбы упали на Хиросиму и Нагасаки.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1945, "m": 10, "t": "Основана Организация Объединённых Наций.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1947, "m": 8, "t": "Индия и Пакистан обрели независимость.", "ev": [], "nat": [["Сурат", "IN"], ["Хугли", "IN"], ["Каликут", "IN"], ["Кочин", "IN"], ["Калькутта", "IN"]], "stock": [], "on": [], "canal": ""}, {"y": 1949, "m": 10, "t": "Провозглашена Китайская Народная Республика.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1949, "m": 12, "t": "Индонезия получила независимость от Голландии.", "ev": [], "nat": [["Батавия", "SEA"], ["Бантам", "SEA"], ["Амбон", "SEA"]], "stock": [], "on": [], "canal": ""}, {"y": 1952, "m": 2, "t": "Елизавета Вторая стала королевой.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1952, "m": 5, "t": "Начались рейсы первого реактивного авиалайнера.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1957, "m": 10, "t": "Запущен первый искусственный спутник Земли.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1961, "m": 4, "t": "Юрий Гагарин совершил первый полёт в космос.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1961, "m": 12, "t": "Индия присоединила Гоа.", "ev": [], "nat": [["Гоа", "IN"]], "stock": [], "on": [], "canal": ""}, {"y": 1964, "m": 10, "t": "В Японии открыт первый скоростной поезд.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1969, "m": 7, "t": "Люди высадились на Луне.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1970, "m": 1, "t": "Лайнер Боинг открыл эпоху дальних авиаперевозок.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1975, "m": 4, "t": "Закончилась война во Вьетнаме.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1989, "m": 11, "t": "Пала Берлинская стена.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1991, "m": 12, "t": "Распался Советский Союз.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 1997, "m": 7, "t": "Гонконг возвращён Китаю.", "ev": [], "nat": [["Гонконг", "CN"]], "stock": [], "on": [], "canal": ""}, {"y": 2001, "m": 9, "t": "Террористические атаки одиннадцатого сентября потрясли мир.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 2008, "m": 9, "t": "Начался мировой финансовый кризис.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 2016, "m": 6, "t": "Британия проголосовала за выход из Евросоюза.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 2020, "m": 3, "t": "Пандемия остановила мировую торговлю.", "ev": [["Лондон", null, "cons", 0.5, 120], ["Амстердам", null, "cons", 0.5, 120], ["Шанхай", null, "prod", 0.6, 120]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 2021, "m": 3, "t": "Контейнеровоз перегородил Суэцкий канал.", "ev": [["Александрия", null, "prod", 0.6, 30], ["Мокка", null, "prod", 0.6, 30]], "nat": [], "stock": [], "on": [], "canal": ""}, {"y": 2022, "m": 9, "t": "Умерла Елизавета Вторая: королём стал Карл Третий.", "ev": [], "nat": [], "stock": [], "on": [], "canal": ""}];
const wk=(y,m)=>y*12+m-1;
WARS.forEach(w=>{w.sk=wk(w.s[0],w.s[1]);w.ek=wk(w.e[0],w.e[1])});
HIST.forEach(e=>{e.k=wk(e.y,e.m)});
const WARGOODS=[G.arms,G.powder,G.iron];
const RUWIN_GAINS={gnw:[["Нарва","RU"],["Ревель","RU"],["Рига","RU"]],rt4:[["Кафа","RU"]],rt5:[["Килия","RU"]]};
const ruSide=w=>w.a.includes("RU")?"a":w.b.includes("RU")?"b":null;
function ruEdge(a,b){const r=Object.assign({},a);if(a.nat=="RU"&&b.nat&&warBetween("RU",b.nat)){r.guns=Math.round(r.guns*1.25);r.morale=Math.min(5,r.morale+1)}else if(b.nat=="RU"&&a.nat&&warBetween("RU",a.nat)){r.guns=Math.max(1,Math.round(r.guns*.85));r.morale=Math.max(1,r.morale-1)}return r}
const AWC={day:-1,n:-1,t0:-1,list:[],nats:new Set()};
const allWars=()=>altWars(WARS.concat((S&&S.rwars)||[]));
function warsNow(){if(!S)return AWC;const n=(S.rwars||[]).length+((S.alt&&S.alt.ver)||0)*1000;if(AWC.day!==S.day||AWC.n!==n||AWC.t0!==T0){const t=dateOf(S.day),k=t.y*12+t.m-1;AWC.list=allWars().filter(w=>k>=w.sk&&k<w.ek);AWC.nats=new Set();AWC.list.forEach(w=>{w.a.forEach(x=>AWC.nats.add(x));w.b.forEach(x=>AWC.nats.add(x))});AWC.day=S.day;AWC.n=n;AWC.t0=T0}return AWC}
const atWar=nat=>!!nat&&warsNow().nats.has(nat);
function warBetween(x,y){if(!x||!y||x==y)return false;if(x=="PI"||y=="PI")return true;if(S&&S.pw&&S.pw.length&&(S.gov||S.state||S.reign||(S.own&&Object.keys(S.own).length))){const h=homeNat();if(h&&((x==h&&S.pw.includes(y))||(y==h&&S.pw.includes(x))))return true}return warsNow().list.some(w=>(w.a.includes(x)&&w.b.includes(y))||(w.b.includes(x)&&w.a.includes(y)))}
const pNat=()=>{const s=S.ship;return s&&!s.none?((s.col&&s.col.nat)||s.natc||null):null};
const natList=a=>a.map(n=>NATN[n]||n).join(", ");
const wsides=w=>`${natList(w.a)} против ${w.b.length?natList(w.b):(w.vs||"противников")}`;
const shipPrice=(d,pi)=>Math.round(d.price*(atWar(PORTS[pi==null?S.port:pi].nat)?1.5:1));
function startRandomWar(k){const ns=["EN","NL","ES","PT","FR","SE","DK","HA","OT","IT","RU","AR","IN","CN"],a=ns[Math.floor(Math.random()*ns.length)];let b;do{b=ns[Math.floor(Math.random()*ns.length)]}while(b===a);
 S.rwars=S.rwars||[];S.rwars.push({id:"r"+k+a+b,n:`Война: ${NATN[a]} и ${NATN[b]}`,a:[a],b:[b],vs:"",sk:k,ek:k+12+Math.floor(Math.random()*48)})}
function fireHist(e){const ix=HIST.indexOf(e);if(S.alt&&S.alt.cancel&&S.alt.cancel[ix]){log("📜 Событие предотвращено вашим вмешательством: "+e.t,"good");return}log("📜 "+e.t,"hist");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:e.t});
 (e.ev||[]).forEach(([pn,gk,kind,mult,days])=>{const i=PORTS.findIndex(p=>p.n==pn);if(i<0)return;addEv(i,gk?G[gk]:-1,kind,mult,days,"",1)});
 (e.nat||[]).forEach(([pn,nt])=>{if(S.alt&&S.alt.gone&&S.alt.gone[nt])return;const p=PORTS.find(x=>x.n==pn);if(p)p.nat=nt});
 (e.canal?openCanal(e.canal):0);(e.stock||[]).forEach(([pn,gk,f])=>{const i=PORTS.findIndex(p=>p.n==pn);if(i>=0&&ECON[i])ECON[i][G[gk]].s*=f})}
function applyNats(){PORTS.forEach(p=>{if(p.nat0==null)p.nat0=p.nat;p.nat=p.nat0});{const t=dateOf(S.day),kk=t.y*12+t.m-1;allWars().forEach(w=>{if(w.ek<=kk&&RUWIN_GAINS[w.id])RUWIN_GAINS[w.id].forEach(([pn,nt])=>{const p=PORTS.find(x=>x.n==pn);if(p)p.nat=nt})})}for(let k=0;k<(S.hi||0);k++){if(S.alt&&S.alt.cancel&&S.alt.cancel[k])continue;(HIST[k].nat||[]).forEach(([pn,nt])=>{if(S.alt&&S.alt.gone&&S.alt.gone[nt])return;const p=PORTS.find(x=>x.n==pn);if(p)p.nat=nt})}if(S.alt&&S.alt.moved)for(const k in S.alt.moved)PORTS[k].nat=S.alt.moved[k]}
function histInit(){const t=dateOf(S.day),k=t.y*12+t.m-1;let h=0;while(h<HIST.length&&HIST[h].k<=k)h++;S.hi=h;S.chron=[];S.rwars=[];S.era=null;S.sty=null;S.rail=null;S.contracts=[];S.air=[];S.cour=[];railState();goodsSync(false);applyNats();applyPorts();applyCanals();eraSync(false);S.wa=warsNow().list.map(w=>w.id)}
function histFix(){if(S.hi==null){histInit();return}S.rwars=S.rwars||[];S.chron=S.chron||[];railState();S.sty=null;applyNats();applyPorts();applyCanals();eraSync(false);S.wa=S.wa||warsNow().list.map(w=>w.id)}
function histTick(){const t=dateOf(S.day),k=t.y*12+t.m-1;while(S.hi<HIST.length&&HIST[S.hi].k<=k){fireHist(HIST[S.hi]);S.hi++}
 railTick();contractTick();airTick();vehTick();goodsSync(true);applyPorts();eraSync(true);if(t.y>=2026&&t.d==1&&Math.random()<.04)startRandomWar(k);
 const ids=warsNow().list.map(x=>x.id);S.wa=S.wa||[];ids.forEach(id=>{if(!S.wa.includes(id)){const x=allWars().find(q=>q.id==id);if(x)log(`⚔ Началась война: ${x.n} (${wsides(x)}).`,"war")}});
 S.wa.forEach(id=>{if(!ids.includes(id)){const x=allWars().find(q=>q.id==id);if(x){log(`🕊 Война окончена: ${x.n}.`,"good");const sd=ruSide(x);if(sd){const foes=sd=="a"?x.b:x.a;log(`🏆 Россия победила: мир заключён на её условиях.`,"good");PORTS.forEach(p=>{if(p.nat=="RU")p.wealth=Math.min(99,(p.wealth||0)+6);else if(foes.includes(p.nat))p.wealth=Math.max(5,(p.wealth||0)-4)});(RUWIN_GAINS[x.id]||[]).forEach(([pn,nt])=>{const p=PORTS.find(q=>q.n==pn);if(p){p.nat=nt;log(`🇷🇺 Порт ${pn} перешёл к России.`,"good")}})}}}});S.wa=ids}
function warBanner(){const p=PORTS[S.port];if(!atWar(p.nat))return"";return `<div class="debt">⚔ В стране «${NATN[p.nat]}» идёт война: оружие, порох и железо дороже на 80%, корабли — на 50%, пушки не продаются.</div>`}
function openChronicle(){const d=document.getElementById("dlg");d.style.display="flex";const w=warsNow().list;
 d.innerHTML=`<div class="dbox" style="max-width:720px;width:96vw"><h3>🗓 Хроника</h3><h3>Идущие войны</h3>`+(w.length?`<table>${w.map(x=>`<tr><td><b>${x.n}</b></td><td>${wsides(x)}</td><td>с ${MN[x.sk%12]} ${Math.floor(x.sk/12)}${ruSide(x)?" · Россия побеждает":""}</td></tr>`).join("")}</table>`:"<div class='hint'>Сейчас мир.</div>")+`<div class="hint">В портах воюющей страны нельзя купить и улучшить пушки, оружие, порох и железо дороже на 80%, корабли дороже на 50%. Корабли воюющих держав при встрече нападают друг на друга.</div>${contractList()}<h3>Недавние события</h3>`+((S.chron||[]).slice(-12).reverse().map(e=>`<div class="news">${e.d}: ${e.t}</div>`).join("")||"<div class='hint'>Пока тихо.</div>")+`<br><button onclick="closeDlg()">Закрыть</button></div>`}
const rumCost=()=>SET.god?0:Math.round(Math.ceil(S.crew/5)*priceOf(S.port,G.rum)*1.25);
function giveRum(){const need=Math.ceil(S.crew/5);if(busy())return;if((S.cargo[G.rum]||0)>=need)S.cargo[G.rum]-=need;else{const c=rumCost();if(S.gold<c){log("Не хватает золота для рома.","bad");return}S.gold-=c}S.rumUntil=S.day+30;log("Команде выдали ром: дух матросов поднят на месяц.","good");sfx.coin();render()}
function rumBlock(){const need=Math.ceil(S.crew/5),have=S.cargo[G.rum]||0;return `<h3>Ром для команды</h3><div>На борту рома: ${have}. Чарка поднимает дух команды на месяц (нужно ${need} ед.). ${(S.rumUntil||0)>S.day?"Действует до "+dateStr(S.rumUntil)+".":""} ${have>=need?"":`Рома на борту нет: можно купить в таверне за ${rumCost()}.`} <button onclick="giveRum()">${have>=need?"Угостить команду":`Купить ром и угостить (${rumCost()})`}</button></div>`}
const gunRefund=sh=>Math.round(upgCost(sh,sh.upg.guns-1)*.5*(atWar(PORTS[S.port].nat)?1.3:1));
function sellGun(){if(busy())return;const sh=ship();ensureBase(sh);if(sh.none||sh.upg.guns<=0)return;const r=gunRefund(sh);S.gold+=r;sh.upg.guns--;sh.spent=Math.max(0,sh.spent-r);recalcShip(sh);sfx.coin();log(`Пушка продана за ${r}.`);render()}

/* ---------- СОХРАНЕНИЯ ---------- */
let GAMEON=false,autoTog=0;const IS_WV=/; wv\)/.test(navigator.userAgent);
const SKEY=id=>"vt_save_"+id;
function snapshot(){const meta={hero:S.hero.name,date:dateStr(S.day),gold:S.gold,where:SAIL?"в море":PORTS[S.port].n,debt:debtTotal(),ship:ship().n,time:new Date().toLocaleString("ru-RU"),ts:Date.now()};
 const data={v:1,meta,S,SAIL:SAIL?{to:SAIL.to,from:SAIL.from,d:SAIL.d,dp:SAIL.dp,back:SAIL.back,days:SAIL.days,acc:SAIL.acc,river:!!SAIL.r.river}:null,ECON:ECON.map(r=>r.map(k=>[k.off?1:0,Math.round(k.s),Math.round(k.t||0),+(+k.mp).toFixed(3),+(+k.mc).toFixed(3),+(+k.noise).toFixed(3),Math.round(k.prev||0)])),EV,pw:PORTS.map(p=>p.wealth),pt:PORTS.map(p=>p.taxes||0),TAV};
 return JSON.stringify(data,(k,v)=>(k==="route"||k==="r")?undefined:v)}
function loadData(data){if(!data||data.v!==1||!data.S)throw new Error("неверный формат сохранения");
 SAIL=null;ENC=null;S=data.S;T0=S.t0||90;S.prizes=S.prizes||[];S.pid=S.pid||0;histFix();PORTS.forEach((p,i)=>{p.wealth=data.pw[i]!=null?data.pw[i]:p.w0;p.taxes=data.pt[i]||0});ECON=data.ECON.map(r=>r.map(k=>Array.isArray(k)?{off:!!k[0],s:k[1],t:k[2]>0?k[2]:undefined,prod:0,cons:0,mp:k[3],mc:k[4],noise:k[5],prev:k[6]}:k));EV=data.EV||[];TAV=data.TAV||{};padData();
 CV={to:null,load:GOODS.map(_=>0),src:"ship"};YARD={buy:null};
 if(S.co)S.co.ships.forEach(sh=>{sh.route=sh.state=="sail"&&sh.dest!=null?route(sh.at,sh.dest):null;if(sh.state=="sail"&&!sh.route)sh.state="dock"});
 for(const k in S.offices){S.offices[k].cap=Math.max(S.offices[k].cap||0,500)}S.caravans.forEach(cv=>{cv.r=graphPath(cv.from,cv.to,"all")});S.caravans=S.caravans.filter(cv=>cv.r);
 if(data.SAIL){const q=data.SAIL,r=q.river?graphPath(q.from,q.to,"river"):route(q.from,q.to);if(r)SAIL=Object.assign({r,pause:0,fx:null,vd:q.d,dir:1},q)}
 GAMEON=true;WIN.open=false;document.getElementById("winbg").style.display="none";document.getElementById("start").style.display="none";hideMenu();closeDlg();
 LOGS=[];document.getElementById("log").innerHTML="";log(`Игра загружена: ${S.hero.name}, ${dateStr(S.day)}.`,"good");render();
 const pp=PORTS[S.port];if(!SAIL){const s=scr(pp);V.ox+=V.W/2-s.x;V.oy+=V.H/2-s.y;clampView()}}
function saveSlot(id){if(!GAMEON)return;try{localStorage.setItem(SKEY(id),snapshot());log("Игра сохранена.","good")}catch(e){log("Не удалось сохранить: "+e.message,"bad")}openSaves()}
function autosave(){if(!GAMEON||S.over)return;try{localStorage.setItem(SKEY("auto0"),snapshot());localStorage.removeItem(SKEY("auto1"))}catch(e){}}
try{const a1=localStorage.getItem(SKEY("auto1"));if(a1){const a0=localStorage.getItem(SKEY("auto0")),x=JSON.parse(a1),y=a0?JSON.parse(a0):null;if(!y||(x.meta&&y.meta&&x.meta.ts>y.meta.ts))localStorage.setItem(SKEY("auto0"),a1);localStorage.removeItem(SKEY("auto1"))}}catch(e){}
setInterval(()=>{try{if(GAMEON&&S&&!S.over)autosave()}catch(e){}},180000);
setInterval(()=>{try{if(typeof S!="undefined"&&S&&S.mayor&&GAMEON&&!S.over&&!SAIL&&!WIN.open&&!document.hidden&&!PAUSEMAN&&document.getElementById("dlg").style.display!="flex"&&document.getElementById("menu").style.display!="flex"){for(let k=0;k<Math.max(1,GSPEED);k++){const p=PORTS[S.port],w=rollWeather(p.lon,p.lat,0);S.wx=w.label;dayTick()}renderStatus()}}catch(e){}},2000);

function readSlot(id){try{const r=localStorage.getItem(SKEY(id));return r?JSON.parse(r):null}catch(e){return null}}
function loadSlot(id){const d=readSlot(id);if(!d){return}try{loadData(d)}catch(e){alert("Не удалось загрузить: "+e.message)}}
function delSlot(id){try{localStorage.removeItem(SKEY(id))}catch(e){}openSaves()}
function exportSlot(id){const raw=id==="cur"?snapshot():localStorage.getItem(SKEY(id));if(!raw)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([raw],{type:"application/json"}));a.download="vek-torgovtsev-"+id+".json";document.body.appendChild(a);a.click();a.remove()}
function importFile(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{loadData(JSON.parse(rd.result))}catch(e){alert("Не удалось загрузить файл: "+e.message)}};rd.readAsText(f)}
function openSaves(){const d=document.getElementById("dlg");d.style.display="flex";const ids=["auto0",1,2,3,4,5];
 const rows=ids.map(id=>{const x=readSlot(id),m=x&&x.meta,auto=String(id).startsWith("auto"),name=auto?"Автосохранение (каждые 3 мин)":"Слот "+id;
  return `<tr><td><b>${name}</b></td><td>${m?`${m.hero} · ${m.date} · ${m.where} · 💰${m.gold} · долг ${m.debt}<br><span class="hint">${m.ship} · сохранено ${m.time}</span>`:"<span class='hint'>пусто</span>"}</td><td style="white-space:nowrap">${auto?"":`<button ${GAMEON?"":"disabled"} onclick="saveSlot(${id})">Сохранить</button>`}${m?`<button onclick="loadSlot('${id}')">Загрузить</button>${IS_WV?"":`<button onclick="exportSlot('${id}')" title="Скачать файлом">⬇</button>`}${auto?"":`<button onclick="delSlot(${id})">✖</button>`}`:""}</td></tr>`}).join("");
 d.innerHTML=`<div class="dbox" style="max-width:760px;width:96vw"><h3>💾 Сохранения</h3><div class="hint">Автосохранение делается каждые 3 минуты, а также при отплытии и прибытии, всегда в один слот. Сохранения хранятся в браузере этого устройства.</div><table>${rows}</table><br>${IS_WV?"":`${GAMEON?`<button onclick="exportSlot('cur')">⬇ Скачать текущую игру файлом</button> `:""}<label class="hint">Загрузить из файла: <input type="file" accept=".json" onchange="importFile(this)"></label><br><br>`}<button onclick="closeDlg()">Закрыть</button></div>`}
function lastSave(){let best=null;["auto0",1,2,3,4,5].forEach(id=>{const x=readSlot(id);if(x&&(!best||x.meta.ts>best.meta.ts))best=x});return best}

/* ---------- СОЗДАНИЕ ПЕРСОНАЖА ---------- */
const TRAITS={trader:["💰 Торговец","Покупает на 4% дешевле, продаёт на 4% дороже."],sailor:["🧭 Мореход","Корабль идёт на 10% быстрее, шторма наносят на 25% меньше урона."],warrior:["⚔ Воин","Сильнее в бою с пиратами (+30% к огневой мощи)."]};
let ST={name:"",gender:"m",trait:"trader",nat:null,port:null};
const NAMES_M=["Пётр Орлов","Ян ван Дейк","Джон Бейкер","Диего Мартинес","Жан Лаваль","Олаф Андерсон","Али Рейс","Фёдор Строганов"],NAMES_F=["Анна Орлова","Мария ван Дейк","Элизабет Бейкер","Исабель Мартинес","Жанна Лаваль","Ингрид Андерсон","Лейла Рейс","Евдокия Строганова"];
function initStart(){ST.name=NAMES_M[Math.floor(Math.random()*NAMES_M.length)];document.getElementById("start").style.display="flex";renderStart()}
function stSet(k,v){ST[k]=v;if(k=="nat")ST.port=null;if(k=="gender"&&(NAMES_M.includes(ST.name)||NAMES_F.includes(ST.name)))ST.name=(v=="f"?NAMES_F:NAMES_M)[Math.floor(Math.random()*8)];renderStart()}
function renderStart(){const nm=document.getElementById("hname");if(nm&&typeof nm.value=="string"&&document.activeElement===nm)ST.name=nm.value;
 const nats=Object.keys(NATN).filter(n=>n!="PI"&&SEA.some(i=>!PORTS[i].off&&(PORTS[i].nat0||PORTS[i].nat)==n));
 let h=`<h2>⚓ Путь Торговца — создание персонажа</h2><div class="srow"><label>Имя: <input id="hname" value="${ST.name}" oninput="ST.name=this.value" style="width:220px"></label>
 <span>Пол: <button class="${ST.gender=="m"?"on":""}" onclick="stSet('gender','m')">🧔 Мужчина</button><button class="${ST.gender=="f"?"on":""}" onclick="stSet('gender','f')">👩 Женщина</button></span></div>
 <div class="srow"><b>Склонность:</b> ${Object.entries(TRAITS).map(([k,v])=>`<button class="${ST.trait==k?"on":""}" onclick="stSet('trait','${k}')">${v[0]}</button>`).join("")}<span class="hint">${TRAITS[ST.trait][1]}</span></div>
 <div class="srow"><b>Сложность:</b> ${[["Лёгкая",0],["Обычная",1],["Трудная",2]].map(([n,k])=>`<button class="${(ST.diff==null?1:ST.diff)==k?"on":""}" onclick="stSet('diff',${k})">${n}</button>`).join("")}</div>
 <div class="srow"><b>Государство, где начнётся игра:</b><br>${nats.map(n=>`<button class="${ST.nat==n?"on":""}" onclick="stSet('nat','${n}')">${NATN[n]}</button>`).join("")}</div>`;
 if(ST.nat){const cities=SEA.filter(i=>PORTS[i].nat==ST.nat);h+=`<div class="srow"><b>Город:</b> ${cities.map(i=>`<button class="${ST.port===i?"on":""}" onclick="stSet('port',${i})">${PORTS[i].n}</button>`).join("")}</div>`;
}
 h+=`<br><button class="go" ${ST.nat&&ST.port!=null?"":"disabled"} onclick="startGame()">Начать игру</button> <button onclick="document.getElementById('start').style.display='none';showMenu()">← В меню</button>`+(lastSave()?` <button onclick="loadData(lastSave())">▶ Продолжить (${lastSave().meta.hero}, ${lastSave().meta.date})</button>`:"");
 document.getElementById("sbox").innerHTML=h}
function startGame(){const nm=document.getElementById("hname");if(nm&&typeof nm.value=="string")ST.name=nm.value;if(!ST.name||!ST.name.trim())ST.name="Капитан";if(ST.port==null)return;
 GAMEON=true;hideMenu();document.getElementById("start").style.display="none";const hero={name:ST.name.trim(),gender:ST.gender,trait:ST.trait,port:ST.port};newGame(hero,true);S.diff=(ST.diff==null?1:ST.diff);centerOnPort();
 S.pathSkip=1;log(`${hero.name} начинает торговлю в порту ${PORTS[hero.port].n} на корабле «${S.ship.n}». `,"good");openWin("market")}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T=now/1000;godTick();if(!PAUSED()){stepSail(dt,now);if(!ENC)stepNPC(dt);checkEncounters(now)}updateAudio(now);drawScene(now);requestAnimationFrame(frame)}
function goFull(){const e=document.documentElement;(e.requestFullscreen?e.requestFullscreen():Promise.reject()).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape")).catch(()=>{})}
const cvEl=document.getElementById("map");
const PTR=new Map();let PINCH=null;
cvEl.addEventListener("pointerdown",e=>{PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});try{cvEl.setPointerCapture(e.pointerId)}catch(_){}
 if(PTR.size==2){const[a,b]=[...PTR.values()];PINCH={d:Math.hypot(a.x-b.x,a.y-b.y)||1,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2};DRAG=null}
 else if(PTR.size==1){MS={x:e.clientX,y:e.clientY};DRAG={x:e.clientX,y:e.clientY,ox:V.ox,oy:V.oy,moved:false}}});
cvEl.addEventListener("pointermove",e=>{MS={x:e.clientX,y:e.clientY};if(PTR.has(e.pointerId))PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(PINCH&&PTR.size>=2){const[a,b]=[...PTR.values()],nd=Math.hypot(a.x-b.x,a.y-b.y)||1,cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;V.ox+=cx-PINCH.cx;V.oy+=cy-PINCH.cy;zoomAt(cx,cy,nd/PINCH.d);PINCH={d:nd,cx,cy};return}
 if(DRAG){const dx=e.clientX-DRAG.x,dy=e.clientY-DRAG.y;if(Math.hypot(dx,dy)>6)DRAG.moved=true;if(DRAG.moved){V.ox=DRAG.ox+dx;V.oy=DRAG.oy+dy;clampView()}}});
const upH=e=>{PTR.delete(e.pointerId);if(PINCH){if(PTR.size<2)PINCH=null;DRAG=null;return}const d=DRAG;DRAG=null;if(d&&!d.moved&&e.type=="pointerup"){const i=findPort(e.clientX,e.clientY);if(i>=0)onPortClick(i)}};
cvEl.addEventListener("pointerup",upH);cvEl.addEventListener("pointercancel",upH);
cvEl.addEventListener("pointerleave",()=>{if(!DRAG)MS={x:-1,y:-1}});
cvEl.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
window.addEventListener("resize",resize);window.addEventListener("orientationchange",()=>setTimeout(resize,200));if(window.visualViewport)window.visualViewport.addEventListener("resize",resize);

loadSettings();buildHud();buildLegend();resize();buildMask();SNAP=PORTS.map(snapPort);buildBase();buildOverlays();buildGraph();initNPC();newGame(null,true);showMenu();requestAnimationFrame(frame);


/* ============================================== */


/* ===== ВСТУПЛЕНИЕ: история в картинках, ролик, озвучка ===== */

/* вступительный ролик с озвучкой удалён */

/* ===== МОРСКИЕ БОИ И ПЛЕННЫЕ ===== */

(function(){
 if(window.__seaBattle)return;window.__seaBattle=1;
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(ru,e)=>en()?e:ru,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const D=Math.PI/180,ARC=42*D,RNG=290;
 const wrapA=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
 const snd=(n,d)=>{try{if(typeof sfx!=="undefined"&&sfx[n])sfx[n](d)}catch(e){}};
 let B=null;
 function mkShip(f,def,player,x,y,ang){const guns=Math.max(2,Math.round(f.guns||2)),look=(def&&def.look)||f.look||0,hullM=f.hullMax||f.hull||60;
  const col=(def&&def.col)||{sail:"#f4efe0",hull:"#6b4a2a",hull2:"#3a2410",flag:"#d22"};
  return{f,player,x,y,ang,spd:0,lvl:2,turn:0,hull:f.hull,hullMax:hullM,crew:f.crew,crewMax:f.crewMax||f.crew,crew0:f.crew,morale:f.morale||3,guns,side:Math.max(1,Math.round(guns/2)),
   rl:[0,0],flash:[0,0],delay:0,look,col,len:clamp(76+hullM*.35+look*7,84,150),beam:0,vmax:clamp(46+(f.speed||70)*.55,70,130),god:!!f.god,smoke:0};}
 function dims(s){s.beam=s.len*.27;return s}
 function pts(s){const c=Math.cos(s.ang),n=Math.sin(s.ang),h=s.len*.45;return[[s.x,s.y],[s.x+c*h,s.y+n*h],[s.x-c*h,s.y-n*h]]}
 function inArc(a,side,t){const dir=a.ang+(side?1:-1)*90*D;let best=1e9,ok=false;pts(t).forEach(([px,py])=>{const dx=px-a.x,dy=py-a.y,d=Math.hypot(dx,dy);if(d<=RNG&&d>10&&Math.abs(wrapA(Math.atan2(dy,dx)-dir))<=ARC){ok=true;best=Math.min(best,d)}});return ok?best:0}
 function addLog(m){B.log.push(m)}
 function fire(a,side,t){if(a.rl[side]>0||a.hull<=0||B.over)return false;const d=inArc(a,side,t);if(!d)return false;
  const gf=Math.min(1,a.crew/Math.max(1,a.crewMax*.6)),eff=a.side*gf*(.5+.5*Math.max(0,a.hull)/a.hullMax),acc=clamp((.5+a.morale*.08)*(1-.45*d/RNG),.15,.95);
  const dmg=Math.round(eff*acc*rnd(.7,1.3)*2.4*3*(a.player&&typeof window.__gunB==="function"?window.__gunB():1)),cl=Math.min(t.crew,Math.round(eff*.2*rnd(.4,1.4)*(acc>.6?1.2:.9)));
  a.rl[side]=a.player?4.2:5.2;a.flash[side]=.35;a.smoke=1;
  if(!t.god){t.hull-=dmg;t.crew-=cl}
  const dir=a.ang+(side?1:-1)*90*D;for(let i=0;i<a.side;i++){const off=(i-(a.side-1)/2)*(a.len*.55/Math.max(1,a.side)),sx=a.x+Math.cos(a.ang)*off+Math.cos(dir)*a.beam*.5,sy=a.y+Math.sin(a.ang)*off+Math.sin(dir)*a.beam*.5,hit=Math.random()<acc;
   const tx=t.x+rnd(-1,1)*t.len*.3+(hit?0:Math.cos(dir)*rnd(30,70)),ty=t.y+rnd(-1,1)*t.len*.3+(hit?0:Math.sin(dir)*rnd(30,70));B.balls.push({x0:sx,y0:sy,x1:tx,y1:ty,t:-i*.07,dur:.55+d/RNG*.4,hit})}
  snd("cannon");addLog(`${a.player?L("Ваш","Your"):L("Вражеский","Enemy")} ${side?L("правый","starboard"):L("левый","port")} ${L("борт","broadside")}: ${L("корпус","hull")} −${dmg}, ${L("потери экипажа","crew losses")} −${cl}`);
  checkEnd();return true}
 function surrender(s){return s.crew<=0||s.crew<=s.crew0*(.45-s.morale*.05)}
 function checkEnd(){if(B.over)return;const P=B.p,E=B.e;
  if(P.hull<=0||E.hull<=0){const pw=E.hull<=0&&(P.hull>0||P.hull>=E.hull);end(pw?"win":"lose","sunk",pw?L("Корабль противника идёт ко дну!","The enemy ship sinks!"):L("Ваш корабль тонет!","Your ship is sinking!"));return}
  const sp=!P.god&&surrender(P),se=surrender(E);if(sp||se){const w=(se&&!sp)||(se&&sp&&P.crew>=E.crew);end(w?"win":"lose","surrender",w?L("Экипаж противника теряет дух и сдаётся!","The enemy crew loses heart and surrenders!"):L("Ваши матросы падают духом и сдаются...","Your sailors lose heart and surrender..."))}}
 function board(by){if(B.over)return;const P=B.p,E=B.e,d=Math.hypot(P.x-E.x,P.y-E.y);if(d>(P.len+E.len)*.5)return;const Aa=by?E:P,Dd=by?P:E;
  const x=Aa.crew*(.6+Aa.morale*.14)*rnd(.85,1.15)*(Aa.god?100:1),y=Dd.crew*(.6+Dd.morale*.14)*rnd(.85,1.15)*(Dd.god?100:1),aw=x>=y;snd("clash");
  const wn=aw?Aa:Dd,ls=aw?Dd:Aa,ratio=aw?y/x:x/y,lc=ls.crew;wn.crew=Math.max(1,Math.round(wn.crew-lc*ratio*.8));ls.crew=0;
  const pw=wn===P;if(pw)B.sur=Math.max(0,lc);
  end(pw?"win":"lose","board",pw?(by?L("Абордаж отбит! Вы одолели нападавших в рукопашной!","Boarders repelled! You overpower the attackers in hand-to-hand fighting!"):L("Абордаж! Вы одолели противника в рукопашной!","Boarding! You overpower the enemy in hand-to-hand fighting!")):(by?L("Абордаж! Противник одолел вашу команду.","Boarding! The enemy overcame your crew."):L("Абордаж не удался: противник одолел вашу команду.","The boarding failed: the enemy overcame your crew.")))}
 function end(out,how,msg){if(B.over)return;B.over=true;B.out=out;B.how=how;addLog(msg);B.endT=0}
 function disengage(){if(B.over)return;const d=Math.hypot(B.p.x-B.e.x,B.p.y-B.e.y);if(d<RNG*1.7)return;end("draw","","Корабли расходятся, не добившись победы.")}
 function result(){const P=B.p,E=B.e,A=Object.assign({},B.me,{hull:Math.max(0,P.hull),crew:Math.max(0,Math.round(P.crew))}),Bf=Object.assign({},B.foe,{hull:Math.max(0,E.hull),crew:Math.max(0,Math.round(E.crew))});
  const pr=B.out==="win"&&B.how==="surrender"?Math.max(0,Math.round(E.crew)):B.out==="win"&&B.how==="board"?Math.round((B.sur||0)*rnd(.6,.9)):0;
  if(B.out==="win"&&B.how==="surrender")Bf.crew=Math.max(0,Math.round(E.crew));return{log:B.log.slice(-40),out:B.out,how:B.how||"",A,B:Bf,prisoners:pr}}
 function ai(dt){const P=B.p,E=B.e;if(E.hull<=0)return;const dx=P.x-E.x,dy=P.y-E.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),flee=B.flee;let tgt;
  if(flee){tgt=ang+Math.PI;E.lvl=2}else if(d>RNG*1.15){tgt=ang+(Math.random()<.5?1:-1)*0;tgt=ang;E.lvl=2}
  else{const cand=[ang+90*D,ang-90*D].sort((a,b)=>Math.abs(wrapA(a-E.ang))-Math.abs(wrapA(b-E.ang)));tgt=cand[0];E.lvl=d<RNG*.55?1:2}
  if(!flee&&E.boarder&&B.time>18&&P.hull>0){tgt=ang;E.lvl=2}const df=wrapA(tgt-E.ang);E.turn=clamp(df*2,-1,1);
  if(E.delay>0)E.delay-=dt;else for(let s=0;s<2;s++){if(E.rl[s]<=0&&inArc(E,s,P)){E.delay=rnd(.3,1.1);fire(E,s,P);break}}
  if(!flee&&E.boarder&&B.time>18&&d<(P.len+E.len)*.5)board(1)}
 function move(s,dt){const hf=.55+.45*clamp(s.hull/s.hullMax,0,1),vt=s.vmax*hf*(s.lvl===0?0:s.lvl===1?.5:1);s.spd+=(vt-s.spd)*clamp(dt*.8,0,1);
  const tr=(.7+.3*(120/ s.len))*(.25+.75*s.spd/Math.max(1,s.vmax))*hf;s.ang=wrapA(s.ang+s.turn*tr*dt);s.x+=Math.cos(s.ang)*s.spd*dt;s.y+=Math.sin(s.ang)*s.spd*dt;
  const r=Math.hypot(s.x,s.y);if(r>1000&&!s.player){}else if(r>1000){const back=Math.atan2(-s.y,-s.x);s.ang=wrapA(s.ang+clamp(wrapA(back-s.ang),-1,1)*dt*1.2)}
  for(let k=0;k<2;k++){if(s.rl[k]>0)s.rl[k]-=dt;if(s.flash[k]>0)s.flash[k]-=dt}s.smoke=Math.max(0,s.smoke-dt*1.4)}
 function autopilot(){const P=B.p,E=B.e;if(E.hull<=0)return;const dx=E.x-P.x,dy=E.y-P.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);let tgt;
  if(B.goBoard){tgt=ang;P.lvl=2;if(d<=(P.len+E.len)*.5){B.goBoard=false;board(0);return}}
  else if(d>RNG*1.05){tgt=ang;P.lvl=2}else{const c=[ang+90*D,ang-90*D];let k=Math.abs(wrapA(c[0]-P.ang))<=Math.abs(wrapA(c[1]-P.ang))?0:1;if(P.ap!==undefined&&Math.abs(wrapA(c[P.ap]-P.ang))<100*D)k=P.ap;P.ap=k;tgt=c[k];P.lvl=d<RNG*.5?1:2}
  P.turn=clamp(wrapA(tgt-P.ang)*2,-1,1)}
 function steerTgt(){const P=B.p,t=B.tgt,dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy);if(d<40&&!B.drag){P.lvl=0;P.turn=0;B.tgt=null;return}P.turn=clamp(wrapA(Math.atan2(dy,dx)-P.ang)*2,-1,1);P.lvl=d>140?2:1}
 function autoFire(){const P=B.p,E=B.e;for(let k=0;k<2;k++)if(P.rl[k]<=0&&inArc(P,k,E)){fire(P,k,E);break}}
 function fireAny(){const P=B.p,E=B.e;for(let k=0;k<2;k++)if(P.rl[k]<=0&&inArc(P,k,E))return fire(P,k,E);return false}
 function step(dt){if(!B)return;dt=Math.min(.05,dt);if(B.over){B.endT+=dt;if(B.endT>1.6&&!B.closed){B.closed=true;finish();return}particles(dt);return}
  B.time+=dt;ai(dt);if(B.tgt)steerTgt();else if(B.auto||B.goBoard)autopilot();if(B.af)autoFire();move(B.p,dt);move(B.e,dt);particles(dt);
  if(B.flee&&Math.hypot(B.e.x,B.e.y)>1000){end("draw","","Судно скрылось из виду.")}
  if(B.time>180)end("draw","","Корабли расходятся, не добившись победы.");checkEnd()}
 function particles(dt){if(!B)return;B.balls.forEach(b=>{b.t+=dt;if(!b.done&&b.t>=b.dur){b.done=true;B.fx.push({x:b.x1,y:b.y1,t:0,hit:b.hit});if(!b.hit)snd("splash")}});B.balls=B.balls.filter(b=>!b.done);B.fx.forEach(f=>f.t+=dt);B.fx=B.fx.filter(f=>f.t<.9);
  B.puffs.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt});B.puffs=B.puffs.filter(p=>p.t<2.2);[B.p,B.e].forEach(s=>{if(s.smoke>.5&&Math.random()<.6){const dir=s.ang+(s.flash[1]>s.flash[0]?1:-1)*90*D;B.puffs.push({x:s.x+Math.cos(dir)*s.beam*.6,y:s.y+Math.sin(dir)*s.beam*.6,vx:rnd(-8,8),vy:rnd(-8,8),t:0,r:rnd(6,12)})}
   if(s.hull/s.hullMax<.35&&Math.random()<.25)B.puffs.push({x:s.x+rnd(-1,1)*s.len*.25,y:s.y+rnd(-1,1)*s.len*.25,vx:rnd(-6,6),vy:-12,t:0,r:rnd(5,9),dark:true})})}
 function finish(){const res=result();const cb=B.cb;stop();cb(res)}
 /* ---------- рисование ---------- */
 function drawShip(g,s,t){g.save();g.translate(s.x,s.y);g.rotate(s.ang);const Ln=s.len,Bm=s.beam;
  g.fillStyle="rgba(255,255,255,.35)";for(let i=1;i<=3;i++){g.beginPath();g.ellipse(-Ln*.5-i*14,0,6+i*3,Bm*(.18+i*.08),0,0,7);g.fill()}
  g.beginPath();g.moveTo(Ln/2,0);g.bezierCurveTo(Ln*.32,-Bm*.58,-Ln*.1,-Bm*.58,-Ln*.47,-Bm*.4);g.lineTo(-Ln/2,-Bm*.3);g.lineTo(-Ln/2,Bm*.3);g.lineTo(-Ln*.47,Bm*.4);g.bezierCurveTo(-Ln*.1,Bm*.58,Ln*.32,Bm*.58,Ln/2,0);g.closePath();
  g.fillStyle=s.col.hull;g.fill();g.lineWidth=3;g.strokeStyle=s.col.hull2;g.stroke();
  g.beginPath();g.moveTo(Ln*.4,0);g.bezierCurveTo(Ln*.28,-Bm*.4,-Ln*.1,-Bm*.4,-Ln*.42,-Bm*.28);g.lineTo(-Ln*.44,Bm*.28);g.bezierCurveTo(-Ln*.1,Bm*.4,Ln*.28,Bm*.4,Ln*.4,0);g.closePath();g.fillStyle="#b8905a";g.fill();g.strokeStyle="rgba(60,35,15,.6)";g.lineWidth=1;for(let x=-Ln*.4;x<Ln*.38;x+=8){g.beginPath();g.moveTo(x,-Bm*.3);g.lineTo(x,Bm*.3);g.stroke()}
  for(let k=0;k<2;k++){const sg=k?1:-1;for(let i=0;i<s.side;i++){const x=Ln*.3-(i+.5)*(Ln*.56/s.side),y=sg*Bm*.46;g.fillStyle="#1a1008";g.fillRect(x-4,y-(sg>0?0:3),8,3.5);g.fillStyle="#2b2b2b";const ext=s.flash[k]>0?9:4;g.fillRect(x-2,y*1.0+(sg>0?2:-2-ext+2),4,ext)}}
  const masts=s.look<1?2:3,xs=masts==2?[Ln*.18,-Ln*.2]:[Ln*.25,-Ln*.02,-Ln*.28];xs.forEach((x,i)=>{const sw=Bm*(i==0&&masts==3?1.15:1.35);g.fillStyle=s.col.sail;g.strokeStyle="rgba(70,45,20,.7)";g.lineWidth=2;g.beginPath();g.ellipse(x,0,5,sw,0,0,7);g.fill();g.stroke();g.fillStyle="#3b2610";g.beginPath();g.arc(x,0,3.4,0,7);g.fill()});
  g.strokeStyle="#3b2610";g.lineWidth=3;g.beginPath();g.moveTo(Ln/2,0);g.lineTo(Ln/2+Ln*.14,0);g.stroke();g.fillStyle=s.col.flag||"#d22";g.beginPath();g.moveTo(-Ln/2,0);g.lineTo(-Ln/2-16,-5);g.lineTo(-Ln/2-16,5);g.fill();
  g.restore()}
 function drawArcs(g,s,col,ready){for(let k=0;k<2;k++){const dir=s.ang+(k?1:-1)*90*D;g.beginPath();g.moveTo(s.x,s.y);g.arc(s.x,s.y,RNG,dir-ARC,dir+ARC);g.closePath();const hit=s.player&&B.e.hull>0&&inArc(s,k,B.e);g.fillStyle=hit?"rgba(255,80,50,.30)":col[0];g.fill();g.lineWidth=hit?3:1.5;g.strokeStyle=hit?"rgba(255,120,80,.95)":col[1];g.setLineDash(hit?[]:[8,6]);g.stroke();g.setLineDash([]);
   if(s.player&&s.rl[k]>0){g.beginPath();g.moveTo(s.x,s.y);g.arc(s.x,s.y,RNG*.35,dir-ARC,dir-ARC+2*ARC*(1-s.rl[k]/4.2));g.lineTo(s.x,s.y);g.fillStyle="rgba(0,0,0,.28)";g.fill()}}}
 function draw(){const cv=B.cv,g=B.g,w=cv.width,h=cv.height;const P=B.p,E=B.e;
  const cx=(P.x+E.x)/2,cy=(P.y+E.y)/2,dx=Math.abs(P.x-E.x)+300,dy=Math.abs(P.y-E.y)+260,sc=clamp(Math.min(w/dx,h/dy),.38,1.05);B.cam.x+=(cx-B.cam.x)*.1;B.cam.y+=(cy-B.cam.y)*.1;B.cam.s+=(sc-B.cam.s)*.08;
  g.setTransform(1,0,0,1,0,0);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#1f6f93");gr.addColorStop(1,"#0d3550");g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.setTransform(B.cam.s,0,0,B.cam.s,w/2-B.cam.x*B.cam.s,h/2-B.cam.y*B.cam.s);
  g.strokeStyle="rgba(255,255,255,.10)";g.lineWidth=2;const gx=Math.floor((B.cam.x-w/2/B.cam.s)/120)*120,gy=Math.floor((B.cam.y-h/2/B.cam.s)/90)*90;for(let x=gx;x<B.cam.x+w/2/B.cam.s+120;x+=120)for(let y=gy;y<B.cam.y+h/2/B.cam.s+90;y+=90){g.beginPath();g.arc(x+(y/90%2)*60+Math.sin(B.time+y)*6,y,16,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  g.strokeStyle="rgba(255,255,255,.2)";g.lineWidth=6;g.beginPath();g.arc(0,0,1000,0,7);g.stroke();
  drawArcs(g,P,["rgba(120,230,150,.14)","rgba(160,255,190,.7)"]);drawArcs(g,E,["rgba(255,90,70,.06)","rgba(255,120,100,.35)"]);
  drawShip(g,E,B.time);drawShip(g,P,B.time);
  if(B.tgt){g.strokeStyle="#ffe9a8";g.lineWidth=3;g.beginPath();g.arc(B.tgt.x,B.tgt.y,16,0,7);g.moveTo(B.tgt.x-24,B.tgt.y);g.lineTo(B.tgt.x+24,B.tgt.y);g.moveTo(B.tgt.x,B.tgt.y-24);g.lineTo(B.tgt.x,B.tgt.y+24);g.stroke()}
  B.puffs.forEach(p=>{g.fillStyle=p.dark?"rgba(30,30,30,"+(.5-p.t/5)+")":"rgba(235,235,235,"+(.55-p.t/4.5)+")";g.beginPath();g.arc(p.x,p.y,p.r+p.t*7,0,7);g.fill()});
  B.balls.forEach(b=>{if(b.t<0)return;const k=b.t/b.dur;g.fillStyle="#111";g.beginPath();g.arc(b.x0+(b.x1-b.x0)*k,b.y0+(b.y1-b.y0)*k,3.5+Math.sin(k*Math.PI)*2,0,7);g.fill()});
  B.fx.forEach(f=>{const a=1-f.t/.9;g.lineWidth=3;if(f.hit){g.fillStyle="rgba(255,190,60,"+a+")";g.beginPath();g.arc(f.x,f.y,10+f.t*40,0,7);g.fill()}else{g.strokeStyle="rgba(255,255,255,"+a+")";g.beginPath();g.arc(f.x,f.y,6+f.t*34,0,7);g.stroke()}});
  g.setTransform(1,0,0,1,0,0)}
 /* ---------- интерфейс ---------- */
 function bar(id,v,m){const el=document.getElementById(id);if(el)el.style.width=clamp(100*v/Math.max(1,m),0,100)+"%"}
 function ui(){const P=B.p,E=B.e,$=id=>document.getElementById(id),set=(id,t)=>{const el=$(id);if(el)el.textContent=t};
  bar("sbph",P.hull,P.hullMax);bar("sbpc",P.crew,P.crewMax);bar("sbeh",E.hull,E.hullMax);bar("sbec",E.crew,E.crewMax);
  set("sbpt",L("Вы","You")+" · "+L("корпус ","hull ")+Math.max(0,Math.round(P.hull))+"/"+P.hullMax+" · "+L("матросы ","crew ")+Math.max(0,Math.round(P.crew)));set("sbet",(E.f.n||"")+" · "+L("корпус ","hull ")+Math.max(0,Math.round(E.hull))+"/"+E.hullMax+" · "+L("матросы ","crew ")+Math.max(0,Math.round(E.crew)));
  const z=[0,1].map(k=>!!inArc(P,k,E));let any=false;
  for(let k=0;k<2;k++){const b=$(k?"sbfr":"sbfl");if(!b)continue;const ready=P.rl[k]<=0;if(z[k]&&ready)any=true;b.disabled=B.over||!z[k]||!ready;b.style.background=b.disabled?(z[k]?"#6b4a26":"#4a3a2a"):"#b03a22";b.style.opacity=b.disabled?(z[k]?.85:.55):1;b.textContent=(k?L("Правый борт ▶","Starboard ▶"):L("◀ Левый борт","◀ Port"))+(P.rl[k]>0?" · "+Math.ceil(P.rl[k])+L("с","s"):"")}
  const fb=$("sbfire");if(fb){fb.disabled=B.over||!any;fb.style.background=any?"#e0501f":"#4a3a2a";fb.style.opacity=any?1:.6;fb.textContent="🔥 "+L("ОГОНЬ","FIRE")}
  const d=Math.hypot(P.x-E.x,P.y-E.y);let st;if(B.over)st="";else if(any)st=L("🎯 Враг в зоне — ОГОНЬ!","🎯 Enemy in range — FIRE!");else if(z[0]||z[1])st=L("⏳ Перезарядка…","⏳ Reloading…");else if(B.goBoard)st=L("⚔ Идём на абордаж…","⚔ Closing for boarding…");else st=(B.auto?L("🧭 Автопилот ведёт корабль к врагу","🧭 Autopilot is closing in"):L("Враг вне зоны","Enemy out of range"))+" · "+Math.round(d)+" "+L("м","m");
  set("sbstat",st);const hp=$("sbhelp");if(hp)hp.style.display=B.time<10&&!B.over?"block":"none";
  set("sbauto",(B.auto?"🧭 ":"🕹 ")+(B.auto?L("Автопилот: вкл","Autopilot: on"):L("Автопилот: выкл","Autopilot: off")));set("sbaf",(B.af?"🔁 ":"▫ ")+L("Авто-огонь","Auto-fire")+": "+(B.af?L("вкл","on"):L("выкл","off")));set("sbpause",B.paused?"▶":"⏸");
  const bb=$("sbbd");if(bb)bb.disabled=B.over;const ee=$("sbes");if(ee)ee.disabled=B.over||d<RNG*1.7}
 let raf=0,last=0;function loop(now){if(!B)return;try{const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!document.hidden&&!B.paused)step(dt);if(!B)return;resize();draw();ui()}catch(e){if(!B)return;B.errs=(B.errs||0)+1;if(window.console)console.error(e);if(B.errs>30){const cb=B.cb;stop();cb(null);return}}raf=requestAnimationFrame(loop)}
 function resize(){const cv=B.cv,r=cv.parentNode.getBoundingClientRect?cv.parentNode.getBoundingClientRect():{width:900,height:600},dpr=Math.min(2,window.devicePixelRatio||1),w=Math.round((r.width||900)*dpr),h=Math.round((r.height||600)*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
 function stop(){cancelAnimationFrame(raf);const ov=document.getElementById("seabattle");if(ov)ov.remove();document.removeEventListener("keydown",keys);document.removeEventListener("keyup",keyu);B=null}
 const KS={};function setTurn(){if(B){if(KS.l||KS.r){B.auto=false;B.tgt=null;B.goBoard=false}if(!B.auto&&!B.tgt&&!B.goBoard)B.p.turn=(KS.l?-1:0)+(KS.r?1:0)}}
 function keys(e){if(!B)return;const k=e.key;if(k==="ArrowLeft"||k==="a"){KS.l=1;setTurn()}else if(k==="ArrowRight"||k==="d"){KS.r=1;setTurn()}else if(k==="ArrowUp"||k==="w"){B.auto=false;B.tgt=null;B.p.lvl=Math.min(2,B.p.lvl+1)}else if(k==="ArrowDown"||k==="s"){B.auto=false;B.tgt=null;B.p.lvl=Math.max(0,B.p.lvl-1)}else if(k==="q")fire(B.p,0,B.e);else if(k==="e")fire(B.p,1,B.e);else if(k==="f"||k===" ")fireAny();else if(k==="p")B.paused=!B.paused}
 function keyu(e){const k=e.key;if(k==="ArrowLeft"||k==="a")KS.l=0;if(k==="ArrowRight"||k==="d")KS.r=0;setTurn()}
 function hold(id,key){const b=document.getElementById(id);if(!b)return;const on=e=>{e.preventDefault();KS[key]=1;setTurn()},off=e=>{KS[key]=0;setTurn()};b.addEventListener("pointerdown",on);["pointerup","pointerleave","pointercancel"].forEach(t=>b.addEventListener(t,off))}
 function start(ctx,cb){stop();const{e,me,foe,first}=ctx;const def=(typeof ship==="function"?ship():null)||{},P=dims(mkShip(me,def,true,-300,200,-20*D)),E=dims(mkShip(foe,e.def,false,first?100:360,first?-120:-260,160*D));
  E.look=(e.def&&e.def.look)||e.look||0;E.boarder=e.kind==="pirate"||foe.crew>=me.crew*.9;if(first){E.rl=[0,0];P.rl=[1.5,1.5]}
  B={p:P,e:E,me,foe,cb,log:[],balls:[],fx:[],puffs:[],time:0,over:false,cam:{x:0,y:0,s:.7},flee:e.kind==="merchant"&&!e.hostile&&!first,sur:0,auto:true,af:false,tgt:null,paused:false,goBoard:false,drag:false};
  if(first)addLog(L("Противник открыл огонь первым!","The enemy opened fire first!"));
  const ov=document.createElement("div");ov.id="seabattle";ov.style.cssText="position:fixed;inset:0;z-index:80;background:#06121f;display:flex;flex-direction:column;font-family:Georgia,serif;color:#f8ecc8;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none";
  const bt="padding:10px 14px;font-size:17px;min-height:54px;margin:3px;border-radius:10px",big="padding:10px 26px;font-size:22px;min-height:64px;margin:3px;border-radius:14px;font-weight:bold;color:#fff";
  const bar_=(a,b,c)=>`<div style="height:8px;background:#0007;border-radius:4px"><div id="${a}" style="height:8px;width:100%;background:#4a9;border-radius:4px"></div></div><div style="height:5px;background:#0007;border-radius:4px;margin-top:2px"><div id="${b}" style="height:5px;width:100%;background:#e8c36a;border-radius:4px"></div></div>`;
  ov.innerHTML=`<div style="display:flex;gap:12px;padding:6px 10px;font-size:14px"><div style="flex:1"><div id="sbpt"></div>${bar_("sbph","sbpc")}</div><div style="flex:1;text-align:right"><div id="sbet"></div>${bar_("sbeh","sbec").replace("#4a9","#c55")}</div></div>
  <div style="flex:1;position:relative;min-height:0"><canvas id="sbcv" style="position:absolute;inset:0;width:100%;height:100%"></canvas><div id="sbhelp" style="position:absolute;left:50%;top:8px;transform:translateX(-50%);width:min(92%,640px);background:#000b;padding:8px 14px;border-radius:10px;font-size:14px;text-align:center;line-height:1.4">${L("Автопилот ведёт корабль бортом к врагу. Когда враг попадёт в зелёную зону борта — жмите «ОГОНЬ». Коснитесь моря — корабль поплывёт туда. Кнопка «Автопилот» переключает ручное управление.","The autopilot brings your broadside to the enemy. When the enemy enters the green zone, press FIRE. Tap the sea to sail there. The Autopilot button switches to manual control.")}</div><div id="sbstat" style="position:absolute;left:50%;bottom:10px;transform:translateX(-50%);font-size:18px;text-shadow:0 2px 8px #000,0 0 3px #000;white-space:nowrap"></div><button id="sbpause" style="position:absolute;right:8px;top:8px;min-width:48px;min-height:44px;font-size:18px;border-radius:10px">⏸</button></div>
  <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;padding:4px 6px calc(8px + env(safe-area-inset-bottom,0px))"><button id="sbfl" style="${bt}"></button><button id="sbfire" style="${big}"></button><button id="sbfr" style="${bt}"></button><button id="sbauto" style="${bt}"></button><button id="sbaf" style="${bt}"></button><button id="sbtl" style="${bt}">⟲</button><button id="sbtr" style="${bt}">⟳</button><button id="sbsp" style="${bt}">▲</button><button id="sbsm" style="${bt}">▼</button><button id="sbbd" style="${bt}">⚔ ${L("Абордаж","Board")}</button><button id="sbes" style="${bt}">⛵ ${L("Выйти","Leave")}</button><button id="sbau" style="${bt}">⚡ ${L("Авто-расчёт","Quick resolve")}</button></div>`;
  document.body.appendChild(ov);B.cv=document.getElementById("sbcv");B.g=B.cv.getContext("2d");
  const $=id=>document.getElementById(id),manual=()=>{B.auto=false;B.tgt=null;B.goBoard=false};hold("sbtl","l");hold("sbtr","r");
  $("sbsp").onclick=()=>{manual();P.lvl=Math.min(2,P.lvl+1)};$("sbsm").onclick=()=>{manual();P.lvl=Math.max(0,P.lvl-1)};$("sbfl").onclick=()=>fire(P,0,E);$("sbfr").onclick=()=>fire(P,1,E);$("sbfire").onclick=fireAny;
  $("sbauto").onclick=()=>{B.auto=!B.auto;B.tgt=null;B.goBoard=false;if(!B.auto){KS.l=0;KS.r=0;P.turn=0}};$("sbaf").onclick=()=>{B.af=!B.af};$("sbpause").onclick=()=>{B.paused=!B.paused};
  $("sbbd").onclick=()=>{const d=Math.hypot(P.x-E.x,P.y-E.y);if(d<=(P.len+E.len)*.5)board(0);else{B.goBoard=true;B.tgt=null}};$("sbes").onclick=disengage;
  $("sbau").onclick=()=>{const c=B.cb;stop();c(null)};
  const cvPoint=e=>{const r=B.cv.getBoundingClientRect(),px=(e.clientX-r.left)*(B.cv.width/Math.max(1,r.width)),py=(e.clientY-r.top)*(B.cv.height/Math.max(1,r.height));return{x:(px-B.cv.width/2)/B.cam.s+B.cam.x,y:(py-B.cv.height/2)/B.cam.s+B.cam.y}};
  B.cv.addEventListener("pointerdown",e=>{e.preventDefault();B.drag=true;B.tgt=cvPoint(e);B.auto=false;B.goBoard=false});B.cv.addEventListener("pointermove",e=>{if(B.drag&&B.tgt)B.tgt=cvPoint(e)});["pointerup","pointercancel","pointerleave"].forEach(t=>B.cv.addEventListener(t,()=>{B.drag=false}));
  document.addEventListener("keydown",keys);document.addEventListener("keyup",keyu);last=performance.now();raf=requestAnimationFrame(loop)}
 /* ---------- подключение к игре ---------- */
 const oFight=window.encFight,oSim=window.simulate;
 if(typeof oFight==="function"&&typeof oSim==="function"){
  window.simulate=function(){if(window.__tacRes){const r=window.__tacRes;window.__tacRes=null;return r}return oSim.apply(this,arguments)};
  window.encFight=function(firstEnemy,attacker){const self=this,args=arguments,e=typeof ENC!=="undefined"?ENC:null;
   if(!e||B||(typeof SET!=="undefined"&&SET.tactical===false))return oFight.apply(self,args);
   let me,foe;try{me=ruEdge(pFighter(),e.f);foe=ruEdge(e.f,pFighter())}catch(x){return oFight.apply(self,args)}
   try{closeDlg()}catch(x){}
   start({e,me:Object.assign({},me),foe:Object.assign({},foe),first:!!firstEnemy},res=>{
    if(!res){window.__tacRes=null;return oFight.apply(self,args)}
    window.__tacRes=res;const r=oFight.apply(self,args);window.__tacRes=null;afterFight(e,res);return r})};
 }
 /* ---------- пленные ---------- */
 const K=()=>{try{return typeof wageK==="function"?Math.max(1,wageK()):1}catch(e){return 1}};
 const total=()=>{const p=S.prisoners||{};return Object.keys(p).reduce((a,k)=>a+p[k],0)};
 const hold_=()=>{try{return Math.max(6,Math.round(ship().cap/4))}catch(e){return 10}};
 function afterFight(e,res){try{if(res.out!=="win"||!res.prisoners)return;S.prisoners=S.prisoners||{};const nat=e.kind==="pirate"?"PI":(e.f&&e.f.nat)||e.nat||"PI",room=Math.max(0,hold_()-total()),n=Math.min(room,res.prisoners);
   if(n<=0){log(L("⛓ Пленных некуда посадить: трюм переполнен.","⛓ No room for prisoners: the hold is full."),"bad");return}
   S.prisoners[nat]=(S.prisoners[nat]||0)+n;const nm=nat==="PI"?L("пираты","pirates"):(typeof NATN!=="undefined"&&NATN[nat]?(en()&&typeof TX==="function"?TX(NATN[nat]):NATN[nat]):nat);
   log(L("⛓ Взято пленных: ","⛓ Prisoners taken: ")+n+" ("+nm+"). "+L("Их можно выкупить в порту — вкладка «Пленные».","They can be ransomed in port — the “Prisoners” tab."),"good");
   const box=document.querySelector("#dlg .dbox");if(box){const p=document.createElement("p");p.innerHTML="⛓ "+L("Взято пленных: ","Prisoners taken: ")+"<b>"+n+"</b> ("+nm+"). "+L("Выкуп — вкладка «Пленные» в порту.","Ransom in the “Prisoners” tab in port.");const b=box.querySelector("button");box.insertBefore(p,b)}}catch(x){}}
 function priceFor(nat){const P=PORTS[S.port],base=30*K();if(nat==="PI"){return P.pirate?base*1.2:base}
  if(P.nat===nat)return base;if(P.pirate)return 0;try{if(warBetween(P.nat,nat))return 0}catch(x){}return base*.5}
 function pris(){const p=S.prisoners||{},ks=Object.keys(p).filter(k=>p[k]>0);const P=PORTS[S.port];
  let h=`<h3>⛓ ${L("Пленные","Prisoners")}</h3><div class="hint">${L("Выкуп: своя держава платит полную цену, дружественный порт — половину, во вражеском и пиратском порту выкупа не будет (пираты выкупают только своих). За пиратов в любом порту платят награду. Можно взять пленных в команду или отпустить.","Ransom: their own state pays in full, a friendly port pays half; enemy and pirate ports will not pay (pirates ransom only their own). Pirates carry a bounty in any port. You can also take prisoners into your crew or release them.")}</div><div>${L("Трюм","Hold")}: ${total()}/${hold_()}</div>`;
  if(!ks.length)return h+`<p>${L("Пленных нет.","No prisoners.")}</p>`;
  h+=`<table><tr><th>${L("Откуда","From")}</th><th>${L("Человек","People")}</th><th>${L("Цена за человека","Price each")}</th><th></th></tr>`;
  ks.forEach(k=>{const nm=k==="PI"?L("Пираты","Pirates"):(typeof NATN!=="undefined"&&NATN[k]?(en()&&typeof TX==="function"?TX(NATN[k]):NATN[k]):k),pr=Math.round(priceFor(k));
   h+=`<tr><td>${nm}</td><td>${p[k]}</td><td>${pr?pr:L("не берут","not accepted")}</td><td>${pr?`<button onclick="__prisRansom('${k}')">${L("Выкупить всех","Ransom all")} (${pr*p[k]})</button>`:""}<button onclick="__prisCrew('${k}')">${L("В команду","Join crew")}</button><button onclick="__prisFree('${k}')">${L("Отпустить","Release")}</button></td></tr>`});
  return h+`</table>`}
 window.__prisRansom=function(k){const p=S.prisoners||{},n=p[k]||0,pr=Math.round(priceFor(k));if(!n||!pr)return;const g=n*pr;S.gold+=g;delete p[k];log("⛓ "+L("Выкуп получен: ","Ransom received: ")+g,"good");try{sfx.coin()}catch(e){}render()};
 window.__prisCrew=function(k){const p=S.prisoners||{},n=p[k]||0;if(!n)return;let room=0;try{room=ship().crew-S.crew}catch(e){}const m=Math.min(room,n);if(m<=0){log(L("На корабле нет места для новых матросов.","No room for more sailors aboard."),"bad");return}
  try{setCrew(S.crew+m)}catch(e){}p[k]-=m;if(p[k]<=0)delete p[k];log("⛓ "+L("В команду принято: ","Joined the crew: ")+m,"good");render()};
 window.__pris=pris;
 window.__prisFree=function(k){const p=S.prisoners||{};if(!p[k])return;log("⛓ "+L("Пленные отпущены: ","Prisoners released: ")+p[k]);delete p[k];render()};
 const oRW=window.renderWin;
 if(typeof oRW==="function")window.renderWin=function(){const r=oRW.apply(this,arguments);try{if(typeof WIN!=="undefined"&&WIN.open&&!(WIN.sea&&typeof SAIL!=="undefined"&&SAIL)){const t=document.getElementById("wtabs");if(false){const b=document.createElement("button");b.id="tabpris";b.className="tab"+(WIN.tab==="pris"?" on":"");b.textContent="⛓ "+L("Пленные","Prisoners")+(total()?" ("+total()+")":"");b.onclick=()=>{WIN.tab="pris";window.renderWin()};t.appendChild(b)}
   if(WIN.tab==="pris"){const body=document.getElementById("wbody");if(body)body.innerHTML=pris()}}}catch(e){}return r};
 window.__sb={frame:()=>{resize();draw();ui()},fireAny,start,step:dt=>step(dt),state:()=>B,fire:(s)=>B&&fire(B.p,s,B.e),board:(b)=>B&&board(b),ai:()=>B&&B.p,stop};
})();


/* ===== ПОДСКАЗКИ О ВЛАСТИ ===== */
(function(){const oDT=window.dayTick;if(typeof oDT!=="function")return;
 window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero){S.hint=S.hint||{};const K=typeof hallK==="function"?hallK():1,en=typeof LANG!=="undefined"&&LANG==="en";
  if(false){S.hint.a=1;log(en?"💡 Rumour in the ports: an influential merchant can win the post of mayor. Look at the “🏛 Town hall” tab in a city where you have an office.":"💡 Слухи в портах: влиятельный купец может стать мэром. Загляните во вкладку «🏛 Мэрия» в городе, где у вас есть представительство.","good")}
  }}catch(e){}return r}})();

/* ===== БАНК: ВКЛАДЫ (по странам) ===== */
(function(){const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const bk=()=>{const b=S.bank=S.bank||{dep:0,earned:0};if(!b.byN){b.byN={};if(b.dep>0){const n=(typeof pNat==="function"&&pNat())||"EN";b.byN[n]={dep:b.dep,earned:b.earned||0}}}return b};
 const acc=n=>{const b=bk();return b.byN[n]||(b.byN[n]={dep:0,earned:0})};
 const K=()=>{try{return hallK()}catch(e){return 1}};
 window.bankPut=function(n){const b=bk(),bn=bankSel();n=n==="all"?Math.floor(S.gold):Math.round(n);if(!(n>0))return;if(S.gold<n&&!SET.god){log(L("Не хватает золота.","Not enough gold."),"bad");return}if(!SET.god)S.gold-=n;acc(bn).dep+=n;b.dep+=n;log("🏦 "+L("Вклад в банке «"+NATN[bn]+"»: +","Deposit in the bank of "+NATN[bn]+": +")+n+". "+L("Остаток в этом банке: ","Balance here: ")+acc(bn).dep,"good");try{sfx.coin()}catch(e){}render();if(WIN.open)renderWin()};
 window.bkSync=function(f,t){const a=document.getElementById(f),b=document.getElementById(t);if(!a||!b)return;let v=Math.floor(+a.value||0);const mx_=+a.max||0;v=Math.max(0,Math.min(mx_,v));if(+a.value!==v)a.value=v;b.value=v};
 window.bankGet=function(n){const b=bk(),bn=bankSel(),a=acc(bn);n=n==="all"?a.dep:Math.min(a.dep,Math.round(n));if(!(n>0))return;a.dep-=n;b.dep-=n;S.gold+=n;log("🏦 "+L("Со вклада в банке «"+NATN[bn]+"» снято: ","Withdrawn from the bank of "+NATN[bn]+": ")+n+". "+L("Остаток: ","Balance: ")+a.dep,"good");try{sfx.coin()}catch(e){}render();if(WIN.open)renderWin()};
 function block(){const b=bk(),bn=bankSel(),a=acc(bn),k=K(),btn=(f,v,t)=>`<button onclick="${f}(${v})">${t}</button>`,rt=(bankDepRate(bn)*100).toFixed(2).replace(".",",");
  return `<h3>💰 ${L("Вклад в банке «"+NATN[bn]+"»","Deposit in the bank of "+NATN[bn])}</h3><div class="hint">${L("Деньги на вкладе в безопасности: их не заберут пираты и победители в бою. Каждый вклад хранится только в банке той страны, где он сделан, и снимается только там. Доход в этом банке — "+rt+"% в месяц.","Deposited money is safe from pirates and battle victors. Each deposit is kept only in the bank of the country where it was made and can be withdrawn only there. Interest here is "+rt+"% per month.")}</div>
  <p>${L("На вкладе в этом банке","On deposit in this bank")}: <b>${a.dep}</b> · ${L("получено процентов","interest earned")}: ${a.earned||0} · ${L("в кошельке","in purse")}: ${Math.floor(S.gold)}</p>
  <div class="srow">${L("Положить","Deposit")}: ${btn("bankPut",Math.round(500*k),Math.round(500*k))}${btn("bankPut",Math.round(2000*k),Math.round(2000*k))}${btn("bankPut",Math.round(10000*k),Math.round(10000*k))}${btn("bankPut","'all'",L("всё","all"))}</div>
  <div class="srow"><input type="range" id="bkPutR" min="0" max="${Math.floor(S.gold)}" step="1" value="0" style="width:min(300px,60vw)" oninput="bkSync('bkPutR','bkPutN')"> <input type="number" id="bkPutN" min="0" max="${Math.floor(S.gold)}" value="0" style="width:110px" oninput="bkSync('bkPutN','bkPutR')"> <button class="go" onclick="bankPut(+document.getElementById('bkPutN').value)">${L("Положить сумму","Deposit amount")}</button></div>
  ${a.dep>0?`<div class="srow">${L("Снять","Withdraw")}: ${btn("bankGet",Math.round(500*k),Math.round(500*k))}${btn("bankGet",Math.round(2000*k),Math.round(2000*k))}${btn("bankGet",Math.round(10000*k),Math.round(10000*k))}${btn("bankGet","'all'",L("всё","all"))}</div>
  <div class="srow"><input type="range" id="bkGetR" min="0" max="${a.dep}" step="1" value="0" style="width:min(300px,60vw)" oninput="bkSync('bkGetR','bkGetN')"> <input type="number" id="bkGetN" min="0" max="${a.dep}" value="0" style="width:110px" oninput="bkSync('bkGetN','bkGetR')"> <button class="go" onclick="bankGet(+document.getElementById('bkGetN').value)">${L("Снять сумму","Withdraw amount")}</button></div>`:`<div class="hint">${L("В этом банке у вас нет вклада.","You have no deposit in this bank.")}</div>`}`}
 window.__bankBlock=block;
 const oTB=window.tabBank;if(typeof oTB==="function")window.tabBank=function(){const h=oTB.apply(this,arguments);try{if(PORTS[S.port].pirate)return h;return h+block()}catch(e){return h}};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.bank&&S.bank.dep>0&&dateOf(S.day).d==1){const b=bk();let tot=0;Object.keys(b.byN).forEach(n=>{const a=b.byN[n];if(a.dep>0){const i=Math.max(1,Math.round(a.dep*bankDepRate(n)));a.dep+=i;a.earned=(a.earned||0)+i;b.dep+=i;b.earned=(b.earned||0)+i;tot+=i}});if(tot)log("🏦 "+L("Проценты по вкладам: +","Deposit interest: +")+tot+" ("+L("всего во вкладах ","total on deposit ")+b.dep+")","good")}}catch(e){}return r};
})();

/* ===== ЛИЦЕНЗИИ, СВОИ БАНКИ, АДАПТИВНАЯ МЭРИЯ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const st=()=>{S.lic=S.lic||{biz:{},bank:{}};S.banks=S.banks||{}};
 const mayor=i=>{try{return mayorHere(i)}catch(e){return false}};
 const hasBizLic=i=>{st();return !!S.lic.biz[i]||mayor(i)||!!(S.biz&&S.biz[i]&&S.biz[i].length)||Object.keys((S.lic.bz||{})[i]||{}).length>0};
 const hasBankLic=i=>{st();return !!S.lic.bank[i]||mayor(i)};
 const wf=i=>1+PORTS[i].wealth/60;
 const licCost=(k,i)=>Math.round((k==="biz"?4000:9000)*K()*wf(i)/10)*10;
 const bankCost=i=>Math.round(25000*K()*wf(i)/100)*100;
 const income=i=>Math.round((PORTS[i].wealth+10)*35*K());
 window.__lic={hasBiz:i=>hasBizLic(i),hasBank:i=>hasBankLic(i),cost:(k,i)=>licCost(k,i)};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 window.buyLicense=function(kind){st();const i=S.port;if(S.lic[kind][i]||mayor(i))return;const c=licCost(kind,i);if(!payGold(c,i)){log(L("Не хватает золота на лицензию.","Not enough gold for the licence."),"bad");return}
  S.lic[kind][i]=1;log("📜 "+PORTS[i].n+": "+(kind==="biz"?L("куплена лицензия на предприятия","business licence bought"):L("куплена лицензия на банк","bank licence bought"))+" ("+c+").","good");try{sfx.coin()}catch(e){}redraw()};
 window.buildBank=function(){st();const i=S.port,P=PORTS[i];if(S.banks[i])return;if(P.pirate&&!mayor(i)){log(L("В пиратском городе свой банк может открыть только его мэр.","Only the mayor can open a bank in a pirate town."),"bad");return}
  if(!hasBankLic(i)){log(L("Для банка нужна лицензия.","A bank licence is required."),"bad");return}const c=bankCost(i);if(!payGold(c,i)){log(L("Не хватает золота.","Not enough gold."),"bad");return}
  S.banks[i]={since:S.day};log("🏦 "+L("В городе ","Your bank opened in ")+P.n+L(" открыт ваш банк (доход ~"+income(i)+" в месяц).",": ~"+income(i)+" a month."),"good");try{sfx.coin()}catch(e){}redraw()};
 window.__ownBlockFn=i=>ownBlock(i);
 function ownBlock(i){const P=PORTS[i];let h=`<h3>🏛 ${L("Банковские услуги вашей компании","Your company's banking services")}</h3>`;
  if(S.banks[i])return h+`<p class="good">${L("Ваша компания оказывает банковские услуги в этом городе. Доход в месяц:","Your company provides banking services in this city. Monthly income:")} <b>~${income(i)}</b> ${L("(идёт в казну компании). Вклады принимаются и выдаются здесь.","(goes to the company treasury). Deposits are taken and paid out here.")}</p>`;
  if(P.pirate&&!mayor(i))return h+`<div class="hint">${L("В пиратском городе банковские услуги может предоставлять только компания мэра.","In a pirate town only the mayor's company can provide banking.")}</div>`;
  if(!S.co||!S.offices[i])return h+`<div class="hint">${L("Банковские услуги оказывает ваша компания: для этого нужны компания и офис в этом городе, а лицензию выдаёт мэрия (вкладка «Мэрия»).","Banking is provided by your company: it needs a company and an office in this city, and the licence is issued by the city hall (City hall tab).")}</div>`;
  return h+`<div class="hint">${L("Купите лицензию на банковские услуги в мэрии — компания сразу начнёт принимать вклады и приносить доход в казну.","Buy a banking licence at the city hall — the company will start taking deposits and earning for its treasury right away.")}</div><div class="srow">${L("Лицензия","Licence")}: <b>${licCost("bank",i)}</b> <button class="go" onclick="WIN.tab='hall';renderWin()">${L("В мэрию","To the city hall")}</button></div>`}
 const oTB=window.tabBank;if(typeof oTB==="function")window.tabBank=function(){const i=S.port,P=PORTS[i];st();let h;
  if(P.pirate&&S.banks[i])h=`<h3>🏦 ${L("Ваш банк","Your bank")}: ${P.n}</h3>`+(typeof window.__bankBlock==="function"?window.__bankBlock():"");else h=oTB.apply(this,arguments);return h+(window.__ownOn?ownBlock(i):"")};
 const oTBz=window.tabBiz;if(typeof oTBz==="function")window.tabBiz=function(){const i=S.port,h=oTBz.apply(this,arguments);if(!S.offices[i]||hasBizLic(i))return h;
  return `<div class="debt"><b>📜 ${L("Для постройки предприятий нужна лицензия","A licence is required to build enterprises")}</b><div class="srow">${L("Лицензию выдаёт мэрия города "+PORTS[i].n+": цена","The city hall of "+PORTS[i].n+" issues the licence: price")} <b>${licCost("biz",i)}</b> <button class="go" onclick="WIN.tab='hall';renderWin()">${L("В мэрию","To the city hall")}</button></div></div>`+h};
 const oBB=window.buildBiz;if(typeof oBB==="function")window.buildBiz=function(id){if(!(window.__bizLic&&window.__bizLic(S.port,id))){log(L("📜 Для постройки предприятий в этом городе нужна лицензия (вкладка «Производство»).","📜 A licence is required to build enterprises here (Production tab)."),"bad");return}return oBB.apply(this,arguments)};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.banks&&dateOf(S.day).d==1){let sum=0;Object.keys(S.banks).forEach(k=>{sum+=(window.__mbIncome?window.__mbIncome(+k):income(+k))});if(sum>0){if(S.co)S.co.gold+=sum;else S.gold+=sum;log("🏦 "+L("Доход ваших банков за месяц: +","Income of your banks this month: +")+sum+(S.co?L(" (в казну компании)"," (to the company treasury)"):""),"good")}}}catch(e){}return r};
 /* адаптивная мэрия */
 try{const css=document.createElement("style");css.textContent=".hallw{max-width:100%;overflow-x:hidden;word-break:break-word}.hallw table{width:100%;table-layout:auto}.hallw th,.hallw td{white-space:normal;padding:4px 6px}.hallw .srow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.hallw button{margin:2px}.hallw input,.hallw select{max-width:100%}@media (max-width:860px){.hallw table,.hallw tbody,.hallw tr,.hallw td{display:block;width:100%;box-sizing:border-box}.hallw th{display:none}.hallw tr:has(th){display:none}.hallw tr{border:1px solid #d9b66a66;border-radius:8px;margin:6px 0;padding:4px 6px;background:#0002}.hallw td{padding:2px 0;border:0}.hallw td[data-l]::before{content:attr(data-l) \": \";font-weight:bold;color:#e8c36a}}";document.head.appendChild(css)}catch(e){}
 function resp(h){try{const t=document.createElement("div");t.innerHTML=h;t.querySelectorAll("table").forEach(tb=>{const ths=[...tb.querySelectorAll("th")].map(x=>x.textContent.trim());tb.querySelectorAll("tr").forEach(tr=>{[...tr.children].forEach((td,k)=>{if(td.tagName==="TD"&&ths[k])td.setAttribute("data-l",ths[k])})})});return '<div class="hallw">'+t.innerHTML+'</div>'}catch(e){return h}}
 window.__resp=resp;
 ["tabHall","tabGov","tabHist","tabLaw"].forEach(n=>{const o=window[n];if(typeof o==="function")window[n]=function(){return resp(o.apply(this,arguments))}});
})();

/* ===== ИНТЕРФЕЙС: статус, курс, долги, пассажиры, меню корабля, ассасины ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 try{const css=document.createElement("style");css.textContent="#status{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0!important;flex-wrap:nowrap!important;overflow:visible!important}#status .sl1,#status .sl2{display:flex;gap:8px;align-items:center;white-space:nowrap}#status .sl2{opacity:.92}";document.head.appendChild(css)}catch(e){}
 /* --- смена курса нажатием на порт --- */
 function reroute(i){const s=SAIL;if(!s||S.over)return;if(typeof ENC!=="undefined"&&ENC)return;
  if(i===s.to){log(L("Вы уже идёте в "+PORTS[i].n+".","You are already heading to "+PORTS[i].n+"."));return}
  if(s.r.river||PORTS[i].inland){log(L("Здесь курс изменить нельзя: речной маршрут или внутренний город.","The course cannot be changed here: river route or inland town."),"bad");return}
  if(pNat()=="PI"&&!PORTS[i].pirate){log(L("Порт не принимает корабль с пиратским флагом.","The port does not accept a ship under a pirate flag."),"bad");return}
  const pos=pointAt(s.r,s.d),cx=pos.x/CELL,cy=pos.y/CELL;let best=-1,bd=1e9;for(const id of mainCells){const a=id%GW,b=(id/GW)|0,d=(a+.5-cx)**2+(b+.5-cy)**2;if(d<bd){bd=d;best=id}}
  if(best<0)return;let pts=smooth(astar(best,SNAP[i]));pts=[{x:pos.x,y:pos.y},...pts,{x:px(PORTS[i]),y:py(PORTS[i])}];const r=mk(pts),d=daysFor(r),eta=dateOf(S.day+d);
  if(portIced(i,eta.m)){log(L("К прибытию порт "+PORTS[i].n+" будет во льдах.","On arrival "+PORTS[i].n+" will be icebound."),"bad");return}
  if(r.pts.some(p=>latOf(p.y)>68&&lonOf(p.x)>60)&&![7,8,9].includes(curMonth())){log(L("Северный морской путь свободен ото льда только в июле–сентябре.","The Northern Sea Route is ice-free only in July–September."),"bad");return}
  s.r=r;s.to=i;s.d=0;s.dp=0;s.vd=0;s.back=false;s.days=d;log(L("🧭 Курс изменён: идём в "+PORTS[i].n+", ориентировочно "+d+" дн.","🧭 Course changed: heading to "+PORTS[i].n+", about "+d+" days."));try{sfx.sailup()}catch(e){}render()}
 const oPC=window.onPortClick;if(typeof oPC==="function")window.onPortClick=function(i){if(SAIL&&!S.mayor&&!S.over&&!(typeof ENC!=="undefined"&&ENC)){reroute(i);return}return oPC.apply(this,arguments)};
 /* --- долги: показываем в окне порта на любой вкладке --- */
 const oRW=window.renderWin;if(typeof oRW==="function")window.renderWin=function(){if(WIN.tab==="pax")WIN.tab="tavern";const r=oRW.apply(this,arguments);
  try{if(WIN.open&&!(WIN.sea&&SAIL)){const here=S.debts.map((d,k)=>({d,k})).filter(x=>x.d.port===S.port),tabOf={yard:"yard",tavern:"tavern",bank:"bank"},nm={yard:L("верфи","the shipyard"),tavern:L("таверне","the tavern"),bank:L("банке","the bank")};
   const list=here.filter(x=>WIN.tab!==tabOf[x.d.where]);if(list.length){const hd=document.getElementById("whead");if(hd)hd.innerHTML+=list.map(({d,k})=>`<div class="debt" style="margin:4px 0">📜 ${L("Долг в этом порту","Debt in this port")} (${nm[d.where]||""}): <b>${d.name}</b> — <b>${d.amount}</b> ${L("до","until")} ${dateStr(d.due)}${overdue(d)?` <b class="bad">${L("просрочен","overdue")}</b>`:""} <button onclick="payDebt(${k},500)">500</button><button onclick="payDebt(${k},2000)">2000</button><button class="go" onclick="payDebt(${k},99999)">${L("всё, что есть","all I have")}</button></div>`).join("")}}}catch(e){}return r};
 window.debtGo=function(i){closeDlg();try{const s=scr(PORTS[i]);V.ox+=V.W/2-s.x;V.oy+=V.H/2-s.y;clampView()}catch(e){}};
 const oOD=window.openDebts;if(typeof oOD==="function")window.openDebts=function(){const r=oOD.apply(this,arguments);try{const d=document.getElementById("dlg"),box=d.querySelector&&d.querySelector(".dbox");if(box&&S.debts.length){const ports=[...new Set(S.debts.map(x=>x.port))];
   const div=document.createElement("div");div.innerHTML=`<h4>${L("Где платить","Where to pay")}</h4>`+ports.map(p=>{const w=[...new Set(S.debts.filter(x=>x.port===p).map(x=>x.where==="yard"?L("верфь","shipyard"):x.where==="tavern"?L("таверна","tavern"):L("банк","bank")))].join(", ");return `<div class="srow"><b>${PORTS[p].n}</b> — ${w} <button onclick="debtGo(${p})">🎯 ${L("показать на карте","show on map")}</button></div>`}).join("")+`<div class="hint">${L("Долг гасится только в указанном порту. Войдя в порт, вы увидите его на любой вкладке окна порта.","A debt can be paid only in the port named. Once there, you will see it on any tab of the port window.")}</div>`;
   const bs=box.querySelectorAll("button");box.insertBefore(div,bs[bs.length-1]||null)}}catch(e){}return r};
 /* --- пассажиры в таверне отдельным окном --- */
 window.openPax=function(){const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="pax";d.innerHTML=`<div class="dbox" style="max-width:640px;width:96vw">${tabPax()}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`};
 const oPB=window.paxBoard;if(typeof oPB==="function")window.paxBoard=function(){const r=oPB.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.dataset.kind==="pax"&&d.style.display==="flex")openPax()}catch(e){}return r};
 const oTV=window.tabTavern;if(typeof oTV==="function")window.tabTavern=function(){const h=oTV.apply(this,arguments);let extra="";try{if(false)extra=""}catch(e){}return extra+h};
 /* --- меню корабля --- */
 window.renameShip=function(){const el=document.getElementById("shipname");if(!el||!S.ship||S.ship.none)return;const v=String(el.value||"").trim().slice(0,24);S.ship.cn=v||undefined;if(!v)delete S.ship.cn;log("🚢 "+L("Корабль называется: ","The ship is now named: ")+(S.ship.cn||S.ship.n),"good");openShipMenu();render()};
 window.shipRepair=function(){repair();openShipMenu()};
 window.openShipMenu=function(){const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="ship";const sh=ship();
  if(!sh||sh.none){d.innerHTML=`<div class="dbox"><h3>🚢 ${L("Корабль","Ship")}</h3><p>${L("У вас нет корабля. Купите его на верфи.","You have no ship. Buy one at the shipyard.")}</p><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;return}
  const docked=!SAIL&&!S.over,need=Math.max(0,sh.hull-S.hull),sail=S.sailors||[],avgSk=sail.length?(sail.reduce((a,x)=>a+x.skill,0)/sail.length).toFixed(1):"—";
  const cargo=GOODS.map((g,j)=>S.cargo[j]>0?`<tr><td>${g[0]}</td><td>${S.cargo[j]}</td><td>${Math.round(S.paid[j]||0)}</td></tr>`:"").join("");
  const pr=S.prisoners||{},pt=Object.keys(pr).reduce((a,k)=>a+pr[k],0),paxN=(S.pax||[]).reduce((a,p)=>a+p.n,0),upg=sh.upg?Object.keys(sh.upg).filter(k=>sh.upg[k]>0).map(k=>k+" "+sh.upg[k]).join(", "):"";
  d.innerHTML=`<div class="dbox" style="max-width:640px;width:96vw;max-height:92vh;overflow:auto"><h3>🚢 ${sh.cn||sh.n}</h3>
  <div class="srow"><input id="shipname" maxlength="24" value="${(sh.cn||"").replace(/"/g,"&quot;")}" placeholder="${sh.n}" style="width:min(240px,60vw)"> <button onclick="renameShip()">${L("Назвать корабль","Rename")}</button></div>
  <table><tr><td>${L("Тип","Type")}</td><td>${sh.n}</td></tr><tr><td>${L("Флаг","Flag")}</td><td>${NATN[pNat()]||"—"}</td></tr><tr><td>${L("Корпус","Hull")}</td><td>${S.hull}/${sh.hull}</td></tr><tr><td>${L("Команда","Crew")}</td><td>${S.crew}/${sh.crew} · ${L("опыт","skill")} ${avgSk} · ${L("дух","morale")} ${typeof avgMorale==="function"?avgMorale().toFixed(1):"—"}/5</td></tr><tr><td>${L("Пушки","Guns")}</td><td>${sh.guns}</td></tr><tr><td>${L("Скорость","Speed")}</td><td>${sh.speed}</td></tr><tr><td>${L("Трюм","Hold")}</td><td>${load()}/${sh.cap}${paxN?" ("+L("пассажиров","passengers")+": "+paxN+")":""}</td></tr>${pt?`<tr><td>${L("Пленные","Prisoners")}</td><td>${pt}</td></tr>`:""}${(S.prizes||[]).length?`<tr><td>${L("На буксире","In tow")}</td><td>${S.prizes.length}</td></tr>`:""}${upg?`<tr><td>${L("Улучшения","Upgrades")}</td><td>${upg}</td></tr>`:""}</table>
  <h4>${L("Груз","Cargo")}</h4>${cargo?`<table><tr><th>${L("Товар","Good")}</th><th>${L("Кол-во","Qty")}</th><th>${L("Закуп","Paid")}</th></tr>${cargo}</table>`:`<div class="hint">${L("Трюм пуст.","The hold is empty.")}</div>`}
  <div class="srow">${docked&&need>0?`<button onclick="shipRepair()">🔧 ${L("Починить","Repair")} (${need*3})</button>`:""}${docked?`<button onclick="closeDlg();openWin('refit')">🛠 ${L("Мастерская","Workshop")}</button><button onclick="closeDlg();openWin('yard')">⚓ ${L("Верфь","Shipyard")}</button>`:""}<button onclick="closeDlg()">${L("Закрыть","Close")}</button></div></div>`};
 /* --- ассасины: главы торговых домов и высшие чины --- */
 const st2=()=>{S.asn=S.asn||{kills:0,spent:0,lvl:0};S.asn2=S.asn2||{heads:{},high:{}};return S.asn2};
 const ROLES=[["pm","Первый министр|Chief minister",.55,18000],["adm","Адмирал флота|Admiral of the fleet",.6,14000],["gen","Главнокомандующий|Commander-in-chief",.6,14000],["pri","Верховный духовный глава|Supreme spiritual head",.5,16000]];
 const lvl=()=>(S.asn||{lvl:0}).lvl||0,disc=()=>1-.06*lvl();
 function after(kind,c){S.asn.spent+=c;S.asn.lvl=Math.min(5,Math.floor(S.asn.spent/(40000*K())))}
 window.orderHead=function(id){const a=st2(),c0=COMP.find(x=>x.id===id);if(!c0)return;const y=curY();if(a.heads[id]>y){log(L("Пост главы сейчас пуст.","The post of head is vacant."),"bad");return}
  const c=Math.round(12000*K()*disc());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log(L("Не хватает денег на заказ.","Not enough money for the order."),"bad");return}const ch=Math.min(.9,.6+lvl()*.05+(window.__asnMoney?window.__asnMoney():0));after("h",c);
  if(Math.random()<ch){S.asn.kills++;a.heads[id]=y+3;S.cidx=S.cidx||{};S.cidx[id]=Math.max(.3,(S.cidx[id]||1)*.8);const msg=L("Ассасины убили главу компании «"+c0.n+"». Акции компании упали.","Assassins killed the head of “"+c0.n+"”. Its shares fell.");log("🗡 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
  else log(L("🗡 Покушение на главу компании провалилось (шанс был "+Math.round(ch*100)+"%). Деньги потеряны.","🗡 The attempt on the company head failed (chance was "+Math.round(ch*100)+"%). The money is lost."),"bad");render()};
 window.orderHigh=function(nat,role){const a=st2(),R=ROLES.find(x=>x[0]===role);if(!R)return;const key=nat+"|"+role,y=curY();if(a.high[key]>y){log(L("Пост сейчас пуст.","The post is vacant."),"bad");return}
  const c=Math.round(R[3]*K()*disc());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log(L("Не хватает денег на заказ.","Not enough money for the order."),"bad");return}const ch=Math.min(.9,R[2]+lvl()*.05+(window.__asnMoney?window.__asnMoney():0));after("o",c);
  if(Math.random()<ch){S.asn.kills++;a.high[key]=y+4;PORTS.forEach(p=>{if(p.nat===nat&&!p.off)p.wealth=Math.max(5,p.wealth-1.5)});const msg=L("Ассасины убили: "+rnm(R[1])+" ("+(NATN[nat]||nat)+").","Assassins killed: "+rnm(R[1])+" ("+(NATN[nat]||nat)+").");log("🗡 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
  else log(L("🗡 Покушение провалилось (шанс был "+Math.round(ch*100)+"%). Деньги потеряны.","🗡 The attempt failed (chance was "+Math.round(ch*100)+"%). The money is lost."),"bad");render()};
 function asnExtra(){const a=st2(),y=curY(),p0=PORTS[S.port],lv=lvl();
  let h=`<h4>🏢 ${L("Главы торговых домов","Heads of trading houses")}</h4><table><tr><th>${L("Дом","House")}</th><th>${L("Глава","Head")}</th><th>${L("Шанс","Chance")}</th><th>${L("Цена","Price")}</th><th></th></tr>`;
  const comps=COMP.filter(c=>y>=c.y0&&y<=c.y1);
  h+=comps.length?comps.map(c=>{const dead=a.heads[c.id]>y,nm=dead?L("Исполняющий обязанности","Acting head"):L("директор","director")+" "+rnm(npcName(c.nat,"h"+c.id,Math.floor(y/15)));return `<tr><td>${c.n}</td><td>${nm}</td><td>${Math.round(Math.min(.9,.6+lv*.05+(window.__asnMoney?window.__asnMoney():0))*100)}%</td><td>${Math.round(12000*K()*disc())}</td><td>${dead?"—":`<button onclick="orderHead('${c.id}')">${L("Заказать","Order")}</button>`}</td></tr>`}).join(""):`<tr><td colspan="5">${L("Сейчас нет крупных торговых домов.","No major trading houses at the moment.")}</td></tr>`;
  h+=`</table><h4>🎖 ${L("Высшие чины государств региона","High officials of the region's states")}</h4>`;
  const g=(S.alt&&S.alt.gone)||{},nats=[...new Set(PORTS.filter(p=>!p.off&&p.r==p0.r&&!p.pirate&&p.nat!="AS"&&p.nat!="YOU").map(p=>p.nat))].filter(n=>!g[n]&&n!==(typeof homeNat==="function"?homeNat():""));
  nats.slice(0,6).forEach(n=>{h+=`<table><tr><th colspan="5">${NATN[n]||n}</th></tr>`+ROLES.map(R=>{const dead=a.high[n+"|"+R[0]]>y;return `<tr><td>${rnm(R[1])}</td><td>${dead?L("Исполняющий обязанности","Acting official"):rnm(npcName(n,"o"+R[0],Math.floor(y/12)))}</td><td>${Math.round(Math.min(.9,R[2]+lv*.05+(window.__asnMoney?window.__asnMoney():0))*100)}%</td><td>${Math.round(R[3]*K()*disc())}</td><td>${dead?"—":`<button onclick="orderHigh('${n}','${R[0]}')">${L("Заказать","Order")}</button>`}</td></tr>`}).join("")+`</table>`});
  return h+(typeof window.__pirBlock==="function"?window.__pirBlock():"")}
 const oTA=window.tabAsn;if(typeof oTA==="function")window.tabAsn=function(){let h=oTA.apply(this,arguments);try{h+=asnExtra()}catch(e){}return typeof window.__resp==="function"?window.__resp(h):h};
})();

/* ===== ЭКОНОМИКА И ЖИЗНЬ ГОРОДА: лицензии в мэрии, климат, склады, пираты ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 /* --- новые производства по климату --- */
 const NEWBIZ=[
 {id:"hunt",k:"fm",n:"Охотничий промысел (меха)",out:G.fur,cost:5000,w:[[G.wood,40]],o:10},
 {id:"fishery",k:"fm",n:"Рыболовецкий промысел",out:G.fish,cost:4000,w:[[G.wood,50]],o:20},
 {id:"lumber",k:"fm",n:"Лесозаготовки",out:G.wood,cost:4000,w:[],o:22},
 {id:"ryefarm",k:"pl",n:"Ржаные поля",out:G.rye,cost:3500,w:[[G.wood,40]],o:24},
 {id:"wheatf",k:"pl",n:"Пшеничные поля",out:G.wheat,cost:4000,w:[[G.wood,40]],o:22},
 {id:"potatof",k:"pl",n:"Картофельные поля",out:G.potato,cost:3500,w:[[G.wood,40]],o:26},
 {id:"maizef",k:"pl",n:"Кукурузные поля",out:G.maize,cost:3500,w:[[G.wood,40]],o:24},
 {id:"milletf",k:"pl",n:"Просяные поля",out:G.millet,cost:3200,w:[[G.wood,40]],o:24}];
 NEWBIZ.forEach(b=>{if(!BIZ.some(x=>x.id===b.id))BIZ.push(b)});
 const A=p=>Math.abs(p.lat);
 const CL={hunt:p=>p.lat>=54,furfarm:p=>p.lat>=50,fishery:p=>!p.inland,lumber:p=>p.lat>=42||A(p)<14,
  wheat:p=>A(p)>=28&&A(p)<=62,wheatf:p=>A(p)>=28&&A(p)<=62,ryefarm:p=>p.lat>=45&&p.lat<=66,potatof:p=>A(p)>=36&&A(p)<=62,
  maizef:p=>(p.lon<-30&&A(p)<46)||(p.lon>-20&&p.lon<50&&p.lat<30&&p.lat>-35),milletf:p=>p.lat>=0&&p.lat<=36&&p.lon>-20&&p.lon<140,
  horse:p=>A(p)>=25&&A(p)<=58,sheep:p=>A(p)>=30&&A(p)<=62};
 const ONLY=new Set(NEWBIZ.map(b=>b.id));
 const oBA=window.bizAllowed;if(typeof oBA==="function")window.bizAllowed=function(b,i){const f=CL[b.id],p=PORTS[i];
  const eraOK=()=>!(b.y&&curY()<b.y)&&goodOn(b.out)&&!p.off;
  if(ONLY.has(b.id))return !!(f&&eraOK()&&f(p));
  if(oBA(b,i))return true;return !!(f&&eraOK()&&f(p))};
 /* --- лицензии в мэрии --- */
 function licBlock(){const i=S.port,lic=window.__lic;if(!lic)return"";const has=lic.hasBiz(i),hasB=lic.hasBank(i),mayor=(()=>{try{return mayorHere(i)}catch(e){return false}})();
  const row=(t,ok,k)=>`<div class="srow"><b>${t}</b>: ${ok?`<span class="good">✔ ${L("есть","held")}${mayor?" ("+L("вы мэр","you are mayor")+")":""}</span>`:`${lic.cost(k,i)} <button class="go" onclick="buyLicense('${k}')">${L("Купить лицензию","Buy licence")}</button>`}</div>`;
  return `<h3>📜 ${L("Лицензии","Licences")}</h3><div class="hint">${L("С лицензией на предприятия компания строит и улучшает производство в этом городе (нужен ваш склад): продукция идёт на склад. Лицензия на банковские услуги нужна, чтобы ваша компания (с офисом в городе) принимала вклады и приносила доход в казну. Что можно построить, зависит от климата и полезных ископаемых города.","With a business licence your company builds and upgrades production in this city (your warehouse is required): output goes to the warehouse. A bank licence lets you open your own bank. What can be built depends on the city's climate and resources.")}</div>`+(window.__bizLicBlock?window.__bizLicBlock():"")+row(L("Банковские услуги компании","Company banking services"),hasB,"bank")}
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{h+=licBlock()}catch(e){}return h};
 /* --- ассасины в таверне: окно, обновление --- */
 window.openAsn=function(){const d=document.getElementById("dlg");d.style.display="flex";let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind==="asn")sc=o.scrollTop}catch(e){}if(d.dataset)d.dataset.kind="asn";
  d.innerHTML=`<div class="dbox" style="max-width:860px;width:96vw;max-height:92vh;overflow:auto">${tabAsn()}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.dataset.kind==="asn"&&d.style.display==="flex")openAsn()}catch(e){}return r};
 const oTV=window.tabTavern;if(typeof oTV==="function")window.tabTavern=function(){const h=oTV.apply(this,arguments);return h};
 
 /* --- пираты --- */
 const st2=()=>{S.asn=S.asn||{kills:0,spent:0,lvl:0};S.asn2=S.asn2||{heads:{},high:{},pir:{}};S.asn2.pir=S.asn2.pir||{};return S.asn2};
 const lvl=()=>(S.asn||{lvl:0}).lvl||0,disc=()=>1-.06*lvl();
 const pname=(i,y)=>{try{return rnm(npcName(PORTS[i].nat||"PI","p"+i,Math.floor(y/10)))}catch(e){return L("атаман","ataman")}};
 window.orderPirate=function(i){const a=st2(),y=curY();if(a.pir[i]>y){log(L("Пост атамана сейчас пуст.","The ataman's post is vacant."),"bad");return}
  const c=Math.round(4000*K()*disc());if(!payGold(c,S.mayor?S.mayor.port:S.port)){log(L("Не хватает денег на заказ.","Not enough money for the order."),"bad");return}
  const ch=Math.min(.9,.7+lvl()*.05+(window.__asnMoney?window.__asnMoney():0));S.asn.spent+=c;S.asn.lvl=Math.min(5,Math.floor(S.asn.spent/(40000*K())));
  if(Math.random()<ch){S.asn.kills++;a.pir[i]=y+3;PORTS[i].wealth=Math.max(3,PORTS[i].wealth-4);S.pirSafe=Math.max(S.pirSafe||0,S.day+240);const msg=L("Ассасины убили атамана порта "+PORTS[i].n+". Пираты щадят вас до "+dateStr(S.pirSafe)+".","Assassins killed the ataman of "+PORTS[i].n+". Pirates spare you until "+dateStr(S.pirSafe)+".");log("🗡 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
  else log(L("🗡 Покушение на атамана провалилось (шанс был "+Math.round(ch*100)+"%). Деньги потеряны.","🗡 The attempt on the ataman failed (chance was "+Math.round(ch*100)+"%). The money is lost."),"bad");render()};
 window.__pirBlock=function(){const a=st2(),y=curY(),from=S.port;const list=PORTS.map((p,k)=>k).filter(k=>PORTS[k].pirate&&!PORTS[k].off).sort((x,z)=>dist(from,x)-dist(from,z)).slice(0,6);if(!list.length)return"";
  return `<h4>🏴‍☠ ${L("Пиратские атаманы","Pirate atamans")}</h4><table><tr><th>${L("Порт","Port")}</th><th>${L("Атаман","Ataman")}</th><th>${L("Шанс","Chance")}</th><th>${L("Цена","Price")}</th><th></th></tr>`+list.map(k=>{const dead=a.pir[k]>y;return `<tr><td>${PORTS[k].n}</td><td>${dead?L("Исполняющий обязанности","Acting ataman"):pname(k,y)}</td><td>${Math.round(Math.min(.9,.7+lvl()*.05+(window.__asnMoney?window.__asnMoney():0))*100)}%</td><td>${Math.round(4000*K()*disc())}</td><td>${dead?"—":`<button onclick="orderPirate(${k})">${L("Заказать","Order")}</button>`}</td></tr>`}).join("")+`</table><div class="hint">${L("Убийство атамана на 8 месяцев делает пиратов мягче к вам (они реже нападают) и ослабляет его порт.","Killing an ataman makes pirates go easier on you for 8 months and weakens his port.")}</div>`};
 /* --- корабли компании пополняют склады --- */
 function restock(sh){const co=S.co;if(!co||sh.divert!=null)return false;if(csLoad(sh)>0)return false;const P=sh.at;if(PORTS[P].inland)return false;const m=curMonth();if(portIced(P,m))return false;const free=sh.cap;let best=null;
  for(const kk in S.offices){const O=+kk;if(O===P||PORTS[O].inland)continue;const o=S.offices[O],room=o.cap-officeLoad(o);if(room<=0)continue;
   const r=route(P,O),days=r.len/csSpeed(sh),eta=dateOf(S.day+Math.ceil(days));if(portIced(O,eta.m))continue;if(r.pts.some(p=>latOf(p.y)>68&&lonOf(p.x)>60)&&![7,8,9].includes(m))continue;
   for(let j=0;j<GOODS.length;j++){if(!goodOn(j)||(window.__BLK&&window.__BLK.includes(j)))continue;const kO=ECON[O][j],kP=ECON[P][j];if(kO.off||kP.off)continue;if(kO.s/S0>=.45)continue;if(kP.s/S0<1.1)continue;
    const b=priceOf(P,j)*1.12,s=priceOf(O,j)*.94;if(s<=b*1.05)continue;const q=Math.min(free,room,Math.floor(co.gold*.6/b),Math.floor((kP.s-S0*.9)/UNITS()));if(q<3)continue;const sc=(s-b)*q/(days+4);if(!best||sc>best.sc)best={O,j,q,sc}}}
  if(!best)return false;const k=ECON[P][best.j];let q=0,cost=0;while(q<best.q&&co.gold>=priceOf(P,best.j)&&k.s>S0*.9){const p=Math.round(priceOf(P,best.j));co.gold-=p;cost+=p;k.s-=UNITS();q++}
  if(!q)return false;const c=sh.cargo[best.j];c.cost=(c.cost*c.q+cost)/(c.q+q);c.expect=Math.round(priceOf(best.O,best.j));c.q+=q;sh.divert=best.O;csGo(sh,best.O);
  log("📦 "+L("Судно «"+sh.name+"» везёт "+q+" ед. «"+GOODS[best.j][0]+"» из "+PORTS[P].n+" на склад в "+PORTS[best.O].n+" (там нехватка).","Ship “"+sh.name+"” carries "+q+" “"+GOODS[best.j][0]+"” from "+PORTS[P].n+" to the warehouse in "+PORTS[best.O].n+" (shortage there)."),"co");return true}
 const oCP=window.csPlan;if(typeof oCP==="function")window.csPlan=function(sh){try{if(restock(sh))return}catch(e){}return oCP.apply(this,arguments)};
 /* --- перебалансировка рынков в старых сохранениях --- */
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){if(S&&S.hero&&S.econV!==3&&typeof ECON!=="undefined"){S.econV=3;try{ECON.forEach(row=>row.forEach(k=>{k.t=null;k.s=Math.min(k.s,200*SC)}));log("📊 "+L("Рынки перебалансированы: на рынке до 200 единиц товара, пересмотрены дефицит и цены.","Markets rebalanced: up to 200 units of a good, shortage thresholds and prices revised."),"news")}catch(e){}}return oDT.apply(this,arguments)};
})();

/* ===== НОВЫЕ ТОВАРЫ, ПРОВИЗИЯ, СТРАХОВАНИЕ, ПАТЕНТЫ, ОФИЦЕРЫ, СОБЫТИЯ, ДОСТИЖЕНИЯ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}},wk=()=>{try{return wageK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 /* ---------- товары ---------- */
 const NG=[["hemp","Пенька",40],["flax","Лён",34],["pitch","Смола и дёготь",30],["canvas","Парусина",60],["indigo","Индиго",170],["cochineal","Кошениль",230],["rawcot","Хлопок-сырец",45],["rawsilk","Шёлк-сырец",150],["pepper","Перец",120],["cinn","Корица",180],["clove","Гвоздика",210],["nutmeg","Мускатный орех",240],["pearl","Жемчуг",380],["tin","Олово",85],["lead","Свинец",50],["mercury","Ртуть",160],["hides","Кожа и шкуры",45],["whale","Китовый жир",60],["citrus","Цитрусы",55]];
 if(G.hemp===undefined){NG.forEach(([k,n,p])=>{G[k]=GOODS.length;GOODS.push([n,p])})}
 const gg=(k,m,s)=>{if(!GEO[k])GEO[k]={m,s}};
 gg("hemp",["Ревель","Рига","Нарва","Кёнигсберг","Данциг","Санкт-Петербург","Полоцк"],["Стокгольм","Архангельск","Холмогоры","Великий Устюг","Вологда","Торунь","Варшава","Краков","Львов","Бостон","Джеймстаун"]);
 gg("flax",["Ревель","Рига","Нарва","Данциг","Кёнигсберг","Полоцк","Вологда","Ярославль"],["Амстердам","Дублин","Эдинбург","Ла-Рошель","Бордо","Москва","Лейпциг"]);
 gg("pitch",["Стокгольм","Архангельск","Холмогоры","Рига","Ревель","Нарва","Великий Устюг","Джеймстаун","Чарльстон","Саванна"],["Кёнигсберг","Данциг","Бордо","Вологда","Новый Орлеан","Санкт-Петербург"]);
 gg("canvas",[],[]);
 gg("indigo",["Агра","Дели","Патна","Дакка","Сурат","Мадрас","Веракрус","Санто-Доминго","Чарльстон","Гавана"],["Каликут","Кочин","Бомбей","Пондишери","Калькутта","Хугли","Картахена","Бриджтаун"]);
 gg("cochineal",["Веракрус","Мехико","Акапулько"],["Кальяо","Арика","Портобело","Картахена"]);
 gg("rawcot",["Сурат","Агра","Дели","Патна","Дакка","Мадрас","Бомбей","Александрия","Каир","Асуан","Новый Орлеан","Саванна"],["Смирна","Константинополь","Исфахан","Бухара","Нанкин","Шанхай","Ханчжоу","Веракрус","Бриджтаун","Чарльстон"]);
 gg("rawsilk",["Ханчжоу","Нанкин","Гуанчжоу","Сямэнь","Нинбо","Исфахан","Алеппо","Бейрут"],["Генуя","Венеция","Багдад","Бухара","Дамаск","Константинополь","Смирна"]);
 gg("pepper",["Каликут","Кочин","Бантам","Малакка","Аютия"],["Коломбо","Амбон","Батавия","Гоа","Мадрас","Сингапур","Рангун"]);
 gg("cinn",["Коломбо"],["Кочин","Каликут","Гоа","Малакка","Батавия"]);
 gg("clove",["Амбон"],["Манила","Батавия","Малакка"]);
 gg("nutmeg",["Амбон"],["Бантам","Малакка","Батавия"]);
 gg("pearl",["Басра","Бендер-Аббас","Маскат","Коломбо","Панама"],["Аден","Мокка","Картахена","Санто-Доминго","Манила"]);
 gg("tin",["Малакка","Аютия","Лондон"],["Бангкок","Сингапур","Лейпциг","Прага"]);
 gg("lead",["Лондон","Магдебург","Севилья","Картахена"],["Эдинбург","Дублин","Нюрнберг","Прага","Вена"]);
 gg("mercury",["Севилья","Кальяо","Арика","Потоси"],["Венеция","Вена","Лиссабон"]);
 gg("hides",["Буэнос-Айрес","Монтевидео","Рио-де-Жанейро","Баия","Ресифи","Гавана","Веракрус","Санто-Доминго"],["Кейптаун","Астрахань","Одесса","Дублин","Бордо","Москва"]);
 gg("whale",["Берген","Амстердам","Бостон"],["Гамбург","Архангельск","Кола","Галифакс","Копенгаген","Новый Амстердам"]);
 gg("citrus",["Севилья","Лиссабон","Марсель","Генуя","Неаполь","Алжир","Тунис"],["Рагуза","Венеция","Бейрут","Дамаск","Санто-Доминго","Гавана"]);
 /* ---------- производства из нового сырья ---------- */
 const BZ=[[G.wood,60]];
 const NB=[
 {id:"hempf",k:"pl",n:"Пеньковые поля",out:G.hemp,geo:"hemp",cost:4000,w:BZ,o:22},
 {id:"flaxf",k:"pl",n:"Льняные поля",out:G.flax,geo:"flax",cost:4000,w:BZ,o:22},
 {id:"pitchf",k:"fm",n:"Смолокурня",out:G.pitch,geo:"pitch",cost:4500,w:BZ,o:18},
 {id:"indigof",k:"pl",n:"Плантация индиго",out:G.indigo,geo:"indigo",cost:7000,w:BZ,o:10},
 {id:"cochf",k:"pl",n:"Плантация кошенили",out:G.cochineal,geo:"cochineal",cost:8000,w:BZ,o:8},
 {id:"cotraw",k:"pl",n:"Хлопковые поля",out:G.rawcot,geo:"rawcot",cost:5000,w:BZ,o:18},
 {id:"silkf",k:"fm",n:"Шелководство",out:G.rawsilk,geo:"rawsilk",cost:7000,w:BZ,o:10},
 {id:"pepperf",k:"pl",n:"Плантация перца",out:G.pepper,geo:"pepper",cost:7000,w:BZ,o:12},
 {id:"cinnf",k:"pl",n:"Коричные рощи",out:G.cinn,geo:"cinn",cost:7500,w:BZ,o:8},
 {id:"clovef",k:"pl",n:"Гвоздичные сады",out:G.clove,geo:"clove",cost:8000,w:BZ,o:8},
 {id:"nutf",k:"pl",n:"Мускатные рощи",out:G.nutmeg,geo:"nutmeg",cost:8000,w:BZ,o:8},
 {id:"pearlf",k:"mn",n:"Жемчужный промысел",out:G.pearl,geo:"pearl",cost:9000,w:BZ,o:4},
 {id:"m_tin",k:"mn",n:"Оловянный рудник",out:G.tin,geo:"tin",cost:7000,w:BZ,o:14},
 {id:"m_lead",k:"mn",n:"Свинцовый рудник",out:G.lead,geo:"lead",cost:6500,w:BZ,o:16},
 {id:"m_hg",k:"mn",n:"Ртутный рудник",out:G.mercury,geo:"mercury",cost:10000,w:BZ,o:8},
 {id:"hidef",k:"fm",n:"Скотоводство (кожа и шкуры)",out:G.hides,geo:"hides",cost:5000,w:BZ,o:18},
 {id:"whalef",k:"fm",n:"Китобойный промысел",out:G.whale,geo:"whale",cost:8000,w:[[G.wood,80]],o:10},
 {id:"citrusf",k:"pl",n:"Цитрусовые сады",out:G.citrus,geo:"citrus",cost:5000,w:BZ,o:18},
 {id:"calico",k:"fc",n:"Ситцевая мануфактура",i:[[G.rawcot,3]],out:G.cotton,q:2,cost:8000,w:BZW},
 {id:"silkw",k:"fc",n:"Шелкоткацкая мануфактура",i:[[G.rawsilk,3]],out:G.silk,q:2,cost:9000,w:BZW},
 {id:"canvasw",k:"fc",n:"Парусинная мануфактура",i:[[G.flax,2],[G.hemp,1]],out:G.canvas,q:2,cost:7500,w:BZW},
 {id:"porcw",k:"fc",n:"Фарфоровая мануфактура",i:[[G.clay,2],[G.sand,1],[G.wood,1]],out:G.porc,q:1,cost:10000,w:BZW}];
 NB.forEach(b=>{if(!BIZ.some(x=>x.id===b.id))BIZ.push(b)});
 {const bc=BIZ.find(x=>x.id==="cotton");if(bc){bc.out=G.rawcot;bc.n="Хлопковая плантация"}}
 try{if(typeof S!=="undefined"&&S&&S.cargo&&typeof padData==="function")padData()}catch(e){}
 /* ---------- состояние ---------- */
 const insPay=p=>{if(S.ins&&!S.ins.own&&S.ins.rel!=null&&Math.random()>S.ins.rel){log(L("Страховщик «"+S.ins.name+"» отказал в выплате.","The insurer “"+S.ins.name+"” refused to pay."),"bad");return 0}if(S.ins&&S.ins.own&&S.co&&window.__hasIns&&window.__hasIns()){const a=Math.min(p,Math.max(0,Math.round(S.co.gold)));S.co.gold-=a;if(a<p)log(L("Казна компании не покрывает весь убыток по страховке.","The company treasury cannot cover the whole insurance claim."),"bad");return a}return p};
 const PERISH=[G.fish,G.grain,G.citrus,G.beer,G.wheat,G.rye];
 const ROLES=[["navigator","Штурман","Navigator"],["surgeon","Судовой врач","Ship's surgeon"],["carpenter","Плотник","Carpenter"],["gunner","Канонир","Gunner"]];
 const off=r=>{S.off=S.off||{};return S.off[r]||null},sk=r=>{const o=off(r);return o?o.skill:0};
 window.__gunB=()=>1+.05*sk("gunner");
 const provCost=()=>Math.ceil(S.crew/6)*wk();
 const provMax=()=>150;
 function provBuy(upto){S.prov=S.prov||0;const want=Math.max(0,(upto||provMax())-S.prov);if(want<=0)return;const c=provCost();let n=0;while(n<want&&(SET.god||S.gold>=c)){if(!SET.god)S.gold-=c;n++}S.prov+=n;if(n)log("🍞 "+L("Закуплена провизия: "+n+" дн. (всего "+S.prov+")","Provisions bought: "+n+" days (total "+S.prov+")"),"good");else log(L("Не хватает золота на провизию.","Not enough gold for provisions."),"bad");try{sfx.coin()}catch(e){}redraw();try{if(document.getElementById("dlg").dataset.kind==="ship")openShipMenu()}catch(e){}}
 window.buyProv=function(upto){if(busy())return;provBuy(upto)};
 /* ---------- отплытие, прибытие, ход по морю ---------- */
 function cargoValue(arr){let v=0;arr.forEach((q,j)=>{if(q>0)v+=q*GOODS[j][1]*.9});return Math.round(v)}
 function onDepart(){S.prov=S.prov||0;const need=(SAIL.days||30)+15;if(S.prov<need)provBuy(Math.min(provMax(),need));
  if(S.insOn){const v=cargoValue(S.cargo);if(v>0){const prov=window.__insProv?window.__insProv():null;if(!prov){log(L("Страховщик недоступен: рейс не застрахован.","The insurer is unavailable: the voyage is uninsured."),"bad");return}
   if(prov.own){S.ins={value:v,premium:0,daily:true,own:true,cov:.8,rel:1,name:prov.n};log("🛡 "+L("Груз застрахован вашей компанией на "+v+": взнос списывается каждый день пути.","Cargo insured by your company for "+v+": the premium is charged every day of the voyage."),"good");return}
   const prem=Math.round(v*prov.rate*(atWar(pNat())?(prov.war||1):1));if(SET.god||S.gold>=prem){if(!SET.god)S.gold-=prem;S.ins={value:v,premium:prem,cov:prov.cov,rel:prov.rel,name:prov.n};log("🛡 "+L("«"+prov.n+"»: груз застрахован на "+v+" (взнос "+prem+", покрытие "+Math.round(prov.cov*100)+"%).","“"+prov.n+"”: cargo insured for "+v+" (premium "+prem+", cover "+Math.round(prov.cov*100)+"%)."),"good")}else log(L("Не хватает золота на страховку.","Not enough gold for insurance."),"bad")}}}
 const oPC=window.onPortClick;if(typeof oPC==="function")window.onPortClick=function(){const had=!!SAIL;const r=oPC.apply(this,arguments);try{if(!had&&SAIL)onDepart()}catch(e){}return r};
 function arrived(t){S.seaDays=0;S.ins=null;S.visited=S.visited||{};if(t!=null)S.visited[t]=1;
  const tr=S.treasure;if(tr&&t===tr.port&&S.day<=tr.until){S.treasure=null;if(Math.random()<.75){const g=Math.round(tr.reward);S.gold+=g;log("🗺 "+L("Сокровище найдено! +"+g+" золота.","Treasure found! +"+g+" gold."),"good");const free=ship().cap-load();if(free>0){const n=Math.min(free,3);S.cargo[G.pearl]=(S.cargo[G.pearl]||0)+n;log("💎 "+L("Среди сокровищ жемчуг: "+n+" ед.","Pearls among the treasure: "+n+" units."),"good")}}else log("🗺 "+L("Карта оказалась подделкой: сокровищ нет.","The map was a fake: no treasure."),"bad")}}
 const oAr=window.arrive;if(typeof oAr==="function")window.arrive=function(){const t=SAIL?SAIL.to:null;const r=oAr.apply(this,arguments);try{arrived(t)}catch(e){}return r};
 const oRH=window.returnHome;if(typeof oRH==="function")window.returnHome=function(){const r=oRH.apply(this,arguments);try{S.seaDays=0;S.ins=null}catch(e){}return r};
 function payout(before){if(!S.ins)return;let lost=0;before.forEach((q,j)=>{const d=q-(S.cargo[j]||0);if(d>0)lost+=d*GOODS[j][1]*.9});if(lost>0){const p=insPay(Math.round(lost*(S.ins.cov||.7)));S.gold+=p;log("🛡 "+L("Страховка выплатила "+p+" за потерянный груз.","Insurance paid "+p+" for the lost cargo."),"good")}}
 function dailyIns(){const i=S.ins;if(!i||!i.daily)return;const v=cargoValue(S.cargo);if(v<=0)return;const prem=Math.max(1,Math.round(v*.0008*(atWar(pNat())?2:1)));if(SET.god||S.gold>=prem){if(!SET.god)S.gold-=prem;if(S.co&&window.__hasIns&&window.__hasIns())S.co.gold+=prem;i.premium+=prem;i.value=v}else{S.ins=null;log("🛡 "+L("Страховка прекращена: нет денег на ежедневный взнос.","Insurance lapsed: no money for the daily premium."),"bad")}}
 function seaDay(){S.prov=Math.max(0,(S.prov||0)-(sk("navigator")?.9:1)*1);if(S.prov<=0.001){S.prov=0;const k=Math.max(1,Math.round(S.crew*.04*(1-.1*sk("surgeon"))));if(S.crew>1){setCrew(Math.max(1,S.crew-k));log("🍞 "+L("Голод на борту! Погибло матросов: "+k+".","Starvation aboard! Sailors lost: "+k+"."),"bad")}}
  S.seaDays=(S.seaDays||0)+1;S.foul=Math.min(100,(S.foul||0)+.7);
  if(S.seaDays%10===0){const need=Math.ceil(S.crew/12);if((S.cargo[G.citrus]||0)>=need){S.cargo[G.citrus]-=need;S.scurvyOK=S.day+10}}
  if(S.seaDays>35&&(S.scurvyOK||0)<S.day&&S.crew>1&&Math.random()<.025*(1-.15*sk("surgeon"))){setCrew(S.crew-1);log("🍋 "+L("Цинга: умер матрос.","Scurvy: a sailor died."),"bad")}
  let lost=0;const salt=(S.cargo[G.salt]||0)>0?.5:1;S.spoil=S.spoil||{};PERISH.forEach(j=>{const q=S.cargo[j]||0;if(q<=0)return;S.spoil[j]=(S.spoil[j]||0)+q*.004*salt;const n=Math.floor(S.spoil[j]);if(n>0){S.cargo[j]-=Math.min(q,n);S.spoil[j]-=n;lost+=n}});
  if(lost>0&&S.day%6===0)log("🐀 "+L("Часть груза испортилась: "+lost+" ед.","Part of the cargo spoiled: "+lost+" units."),"bad");
  const mh=ship().hull;if(S.hull<mh&&sk("carpenter"))S.hull=Math.min(mh,S.hull+mh*.0015*sk("carpenter"))}
 const oDAS=window.dayAtSea;if(typeof oDAS==="function")window.dayAtSea=function(){const before=S.cargo.slice(),s0=SAIL;const r=oDAS.apply(this,arguments);try{if(!S.over){payout(before);if(SAIL){const s=SAIL,step=s.d-s.dp,f=(1+.03*sk("navigator"))*(1-.15*(S.foul||0)/100);if(s.r&&f!==1)s.d=Math.max(0,Math.min(s.r.len,s.dp+step*f))}seaDay();dailyIns()}}catch(e){}return r};
 const oPD=window.playerDefeated;if(typeof oPD==="function")window.playerDefeated=function(){const ins=S.ins,r=oPD.apply(this,arguments);try{if(ins){const p=insPay(Math.round(ins.value*(ins.cov||.7)));S.gold+=p;S.ins=null;r.sum+=p;log("🛡 "+L("Страховка выплатила "+p+" за потерянный груз.","Insurance paid "+p+" for the lost cargo."),"good")}}catch(e){}return r};
 const oRn=window.encRansom;if(typeof oRn==="function")window.encRansom=function(){const before=S.cargo.slice();const r=oRn.apply(this,arguments);try{payout(before)}catch(e){}return r};
 /* ---------- ремонт, килевание ---------- */
 window.repair=function(){if(busy())return;const need=ship().hull-S.hull;if(need<=0){log("Нельзя починить.","bad");return}let cost=need*3,stores=false;const n=Math.ceil(need/15);
  if((S.cargo[G.pitch]||0)>=n&&(S.cargo[G.canvas]||0)>=n){stores=true;cost=Math.round(cost*.5)}cost=Math.round(cost*(1-.06*sk("carpenter")));
  if(S.gold<cost&&!SET.god){log("Нельзя починить.","bad");return}if(!SET.god)S.gold-=cost;if(stores){S.cargo[G.pitch]-=n;S.cargo[G.canvas]-=n}S.hull=ship().hull;
  log(L("Корабль починен за "+cost+(stores?" (использованы смола и парусина: по "+n+")":"")+".","The ship is repaired for "+cost+(stores?" (pitch and canvas used: "+n+" each)":"")+"."));render()};
 window.careen=function(){if(busy())return;const f=S.foul||0;if(f<5){log(L("Днище чистое.","The hull is clean."));return}let cost=Math.round((40+f*2)*wk());const n=Math.ceil(f/20);let st=false;
  if((S.cargo[G.pitch]||0)>=n){st=true;cost=Math.round(cost*.5)}cost=Math.round(cost*(1-.06*sk("carpenter")));if(S.gold<cost&&!SET.god){log(L("Не хватает золота на килевание.","Not enough gold for careening."),"bad");return}
  if(!SET.god)S.gold-=cost;if(st)S.cargo[G.pitch]-=n;S.foul=0;log("⚓ "+L("Днище очищено и просмолено: "+cost+(st?" (использована смола: "+n+")":""),"The hull is cleaned and tarred: "+cost),"good");render();try{openShipMenu()}catch(e){}};
 /* ---------- офицеры в таверне ---------- */
 const cand=()=>{S.offCand=S.offCand||{};const k=S.port,m=Math.floor(S.day/30);let c=S.offCand[k];if(!c||c.m!==m){const r=mulberry(k*53+m*7+3);c={m,list:ROLES.map(([id])=>({id,name:rname(),skill:1+Math.floor(r()*5)}))};S.offCand[k]=c}return c.list};
 const offPrice=sk_=>Math.round(150*sk_*wk()),offWage=sk_=>Math.round(1.5*sk_*wk());
 window.hireOff=function(id){if(busy())return;const c=cand().find(x=>x.id===id);if(!c)return;const p=offPrice(c.skill);if(S.gold<p&&!SET.god){log(L("Не хватает золота.","Not enough gold."),"bad");return}if(!SET.god)S.gold-=p;S.off=S.off||{};S.off[id]={name:c.name,skill:c.skill};S.offCand[S.port].list=S.offCand[S.port].list.filter(x=>x.id!==id);log("🧑‍✈️ "+L("Нанят: "+ROLES.find(r=>r[0]===id)[1]+" "+c.name+" ("+"★".repeat(c.skill)+").","Hired: "+ROLES.find(r=>r[0]===id)[2]+" "+c.name+"."),"good");redraw()};
 window.fireOff=function(id){if(S.off&&S.off[id]){delete S.off[id];log(L("Офицер уволен.","Officer dismissed."));redraw()}};
 const EFF={navigator:L("быстрее ход, меньше провизии","faster, less food"),surgeon:L("меньше цинги и голода","less scurvy and hunger"),carpenter:L("дешёвый ремонт, чинит в море","cheaper repairs, mends at sea"),gunner:L("сильнее орудия в бою","stronger guns in battle")};
 function offBlock(){const have=ROLES.filter(([id])=>off(id)),c=cand();let h=`<h3>🧑‍✈️ ${L("Офицеры корабля","Ship's officers")}</h3><div class="hint">${L("Каждый офицер получает жалованье каждый день и усиливает корабль.","Each officer is paid daily and strengthens the ship.")}</div>`;
  if(have.length)h+=`<table>${have.map(([id,ru,e])=>{const o=off(id);return `<tr><td>${L(ru,e)}</td><td>${o.name} ${"★".repeat(o.skill)}</td><td>${EFF[id]}</td><td>${Math.round(offWage(o.skill)*(o.w||1))}/${L("день","day")}</td></tr>`}).join("")}</table>`;
  const avail=c.filter(x=>!off(x.id));h+=avail.length?`<table><tr><th>${L("Должность","Post")}</th><th>${L("Кандидат","Candidate")}</th><th>${L("Эффект","Effect")}</th><th>${L("Цена","Price")}</th><th></th></tr>`+avail.map(x=>{const r=ROLES.find(q=>q[0]===x.id);return `<tr><td>${L(r[1],r[2])}</td><td>${x.name} ${"★".repeat(x.skill)}</td><td>${EFF[x.id]}</td><td>${offPrice(x.skill)}</td><td><button onclick="hireOff('${x.id}')">${L("Нанять","Hire")}</button></td></tr>`}).join("")+`</table>`:`<div class="hint">${L("Сейчас желающих нет.","No one available now.")}</div>`;return h}
 /* ---------- карта сокровищ (таверна) ---------- */
 window.buyMap=function(){if(busy()||S.treasure)return;const c=Math.round(1500*K());if(S.gold<c&&!SET.god){log(L("Не хватает золота.","Not enough gold."),"bad");return}if(!SET.god)S.gold-=c;
  const list=(typeof SEAN!=="undefined"?SEAN:PORTS.map((p,i)=>i)).filter(i=>i!==S.port&&!PORTS[i].inland&&!PORTS[i].off);const to=list[Math.floor(Math.random()*list.length)];
  S.treasure={port:to,reward:rnd(2.5,7)*1000*K(),until:S.day+300};log("🗺 "+L("Куплена карта: сокровище спрятано у порта "+PORTS[to].n+" (срок — до "+dateStr(S.treasure.until)+").","Map bought: the treasure is hidden near "+PORTS[to].n+" (until "+dateStr(S.treasure.until)+")."),"good");redraw()};
 const oTV=window.tabTavern;if(typeof oTV==="function")window.tabTavern=function(){const h=oTV.apply(this,arguments);let ex="";try{ex=offBlock()+`<h3>🗺 ${L("Карта сокровищ","Treasure map")}</h3>`+(S.treasure?`<div class="hint">${L("Сокровище у порта "+PORTS[S.treasure.port].n+" до "+dateStr(S.treasure.until)+".","Treasure near "+PORTS[S.treasure.port].n+" until "+dateStr(S.treasure.until)+".")}</div>`:`<div class="srow">${L("Продают карту с отметкой тайника","A map with a hiding place is for sale")}: <b>${Math.round(1500*K())}</b> <button onclick="buyMap()">${L("Купить","Buy")}</button></div>`)}catch(e){}return h+ex};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.mayor){let w=0;ROLES.forEach(([id])=>{const o=off(id);if(o)w+=Math.round(offWage(o.skill)*(o.w||1))});if(w>0&&!SET.god)S.gold=Math.max(0,S.gold-w)}}catch(e){}return r};
 /* ---------- каперский патент (мэрия) ---------- */
 const enemiesOf=n=>{const out=new Set();try{warsNow().list.forEach(w=>{if(w.a.includes(n))w.b.forEach(x=>out.add(x));if(w.b.includes(n))w.a.forEach(x=>out.add(x))})}catch(e){}return [...out]};
 window.buyMarque=function(){const n=PORTS[S.port].nat,en_=enemiesOf(n);if(!en_.length){log(L("Сейчас эта держава не воюет: патент не выдаётся.","This state is not at war: no letters of marque are issued."),"bad");return}const c=Math.round(6000*K());if(!payGold(c,S.port)){log(L("Не хватает золота.","Not enough gold."),"bad");return}
  S.marque={nat:n,until:S.day+730};log("📜 "+L("Получен каперский патент державы «"+(NATN[n]||n)+"» до "+dateStr(S.marque.until)+": можно брать призы у её врагов.","Letter of marque of “"+(NATN[n]||n)+"” until "+dateStr(S.marque.until)+": you may take prizes from its enemies."),"good");redraw()};
 function marqueBlock(){const n=PORTS[S.port].nat,P=PORTS[S.port];if(P.pirate)return"";const m=S.marque,act=m&&m.until>S.day;let h=`<h3>📜 ${L("Каперский патент","Letter of marque")}</h3><div class="hint">${L("Патент разрешает нападать на торговцев вражеских держав без вражды их компаний; добыча с таких призов больше на четверть.","A letter of marque lets you attack merchants of enemy states without making their companies your enemies; prize loot is a quarter larger.")}</div>`;
  if(act)return h+`<div class="srow good">✔ ${L("Действует: "+(NATN[m.nat]||m.nat)+" до "+dateStr(m.until),"Active: "+(NATN[m.nat]||m.nat)+" until "+dateStr(m.until))}</div>`;
  const en_=enemiesOf(n);return h+(en_.length?`<div class="srow">${L("Враги державы","Enemies of the state")}: ${en_.map(x=>NATN[x]||x).join(", ")} · ${Math.round(6000*K())} <button class="go" onclick="buyMarque()">${L("Получить патент","Get the letter")}</button></div>`:`<div class="hint">${L("Сейчас держава не воюет.","The state is not at war now.")}</div>`)}
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{h+=marqueBlock()}catch(e){}return h};
 const oEF=window.encFight;if(typeof oEF==="function")window.encFight=function(fe,att){try{const e=ENC,m=S.marque;if(e&&e.kind==="merchant"&&m&&m.until>S.day&&e.nat&&warBetween(m.nat,e.nat)){e.company=null;e.gold=Math.round((e.gold||0)*1.25)}}catch(x){}return oEF.apply(this,arguments)};
 /* ---------- провизия на рынке и в меню корабля ---------- */
 const oTM=window.tabMarket;if(typeof oTM==="function")window.tabMarket=function(){const h=oTM.apply(this,arguments);try{const p=S.prov||0;return `<div class="srow">🍞 ${L("Провизия","Provisions")}: <b>${Math.round(p)}</b> ${L("дн.","days")} · ${provCost()}/${L("день","day")} <button onclick="buyProv()">${L("Закупить до "+provMax()+" дн.","Stock up to "+provMax()+" days")}</button></div>`+h}catch(e){return h}};
 const oSM=window.openShipMenu;if(typeof oSM==="function")window.openShipMenu=function(){const r=oSM.apply(this,arguments);try{const d=document.getElementById("dlg"),box=d.querySelector&&d.querySelector(".dbox");if(box&&!ship().none){const div=document.createElement("div");
   div.innerHTML=`<h4>⚓ ${L("Состояние рейса","Voyage status")}</h4><table><tr><td>🍞 ${L("Провизия","Provisions")}</td><td>${Math.round(S.prov||0)} ${L("дн.","days")} <button onclick="buyProv()">${L("До "+provMax()+" дн.","To "+provMax()+" d")}</button></td></tr><tr><td>🌿 ${L("Обрастание днища","Hull fouling")}</td><td>${Math.round(S.foul||0)}% ${L("(скорость −"+Math.round(15*(S.foul||0)/100)+"%)","(speed −"+Math.round(15*(S.foul||0)/100)+"%)")} ${!SAIL&&(S.foul||0)>=5?`<button onclick="careen()">${L("Килевание","Careen")}</button>`:""}</td></tr><tr><td>🛡 ${L("Страховка","Insurance")}</td><td>${window.__insRow?window.__insRow():""}</td></tr>`+
    ROLES.map(([id,ru,e])=>off(id)?`<tr><td>🧑‍✈️ ${L(ru,e)}</td><td>${off(id).name} ${"★".repeat(off(id).skill)}</td></tr>`:"").join("")+(S.marque&&S.marque.until>S.day?`<tr><td>📜 ${L("Патент","Letter")}</td><td>${NATN[S.marque.nat]||S.marque.nat} → ${dateStr(S.marque.until)}</td></tr>`:"")+(S.treasure?`<tr><td>🗺 ${L("Карта","Map")}</td><td>${PORTS[S.treasure.port].n} → ${dateStr(S.treasure.until)}</td></tr>`:"")+`</table>`;
   const hs=d.innerHTML,ix=hs.lastIndexOf('<div class="srow">');d.innerHTML=ix>=0?hs.slice(0,ix)+div.innerHTML+hs.slice(ix):hs+div.innerHTML}}catch(e){}return r};
 /* ---------- исторические события ---------- */
 const HE=[
 {id:"wph",y:1648,m:10,f:()=>{log("📰 "+L("Вестфальский мир: Германия оживает после Тридцатилетней войны.","Peace of Westphalia: Germany revives after the Thirty Years' War."),"news");["Гамбург","Магдебург","Кёльн","Франкфурт","Нюрнберг","Лейпциг"].forEach(n=>{const i=PORTS.findIndex(p=>p.n===n);if(i>=0){addEv(i,-1,"prod",1.25,365,L("Мир принёс подъём ремёсел в "+n,"Peace revived crafts in "+n),true);PORTS[i].wealth=Math.min(99,PORTS[i].wealth+3)}})}},
 {id:"plague",y:1665,m:6,f:()=>{const i=PORTS.findIndex(p=>p.n==="Лондон");if(i>=0){addEv(i,-1,"cons",.7,240,L("Чума в Лондоне: торговля замирает","Plague in London: trade stalls"));PORTS[i].wealth=Math.max(5,PORTS[i].wealth-6)}}},
 {id:"fire",y:1666,m:9,f:()=>{const i=PORTS.findIndex(p=>p.n==="Лондон");if(i>=0){addEv(i,G.wood,"cons",3,150,L("Великий лондонский пожар: нужны лес и камень","Great Fire of London: timber and stone needed"));addEv(i,G.stone,"cons",3,150,L("Восстановление Лондона","Rebuilding London"),true);PORTS[i].wealth=Math.max(5,PORTS[i].wealth-4)}}},
 {id:"lisbon",y:1755,m:11,f:()=>{const i=PORTS.findIndex(p=>p.n==="Лиссабон");if(i>=0){addEv(i,-1,"prod",.5,300,L("Землетрясение в Лиссабоне","Earthquake in Lisbon"));PORTS[i].wealth=Math.max(5,PORTS[i].wealth-10)}}},
 {id:"bubble",y:1720,m:9,f:()=>{cityState();COMP.forEach(c=>{S.cidx[c.id]=Math.max(.3,(S.cidx[c.id]||1)*.6)});log("📉 "+L("Крах Компании Южных морей: акции торговых домов рухнули.","South Sea Bubble bursts: trading-house shares collapse."),"bad");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:L("Крах Компании Южных морей.","The South Sea Bubble bursts.")})}},
 {id:"revol",y:1789,m:7,f:()=>{["Париж","Бордо","Марсель","Ла-Рошель"].forEach(n=>{const i=PORTS.findIndex(p=>p.n===n);if(i>=0){addEv(i,-1,"prod",.8,500,L("Революция во Франции: "+n+" в смуте","Revolution in France: "+n+" in turmoil"),true);PORTS[i].wealth=Math.max(5,PORTS[i].wealth-4)}});log("📰 "+L("Революция во Франции.","Revolution in France."),"news")}},
 {id:"tambora",y:1815,m:4,f:()=>{PORTS.forEach((p,i)=>{if(!p.off&&p.lat>20)addEv(i,G.grain,"prod",.6,365,"",true)});log("🌋 "+L("Извержение вулкана Тамбора: неурожаи, зерно дорожает.","Tambora eruption: crop failures, grain gets dearer."),"bad")}}];
 const oDT2=window.dayTick;if(typeof oDT2==="function")window.dayTick=function(){const r=oDT2.apply(this,arguments);try{if(S&&S.hero){S.hist=S.hist||{};const t=dateOf(S.day);if(t.d===1)HE.forEach(e=>{if(!S.hist[e.id]&&t.y===e.y&&t.m===e.m){S.hist[e.id]=1;e.f()}})}}catch(e){}return r};
 /* ---------- достижения ---------- */
 const ACH=[
 ["gold","Богач: 100 000 золота","Rich: 100,000 gold",()=>S.gold>=100000*K()],
 ["co","Основал торговую компанию","Founded a trading company",()=>!!S.co],
 ["bank","Открыл свой банк","Opened own bank",()=>S.banks&&Object.keys(S.banks).length>0],
 ["lic","Получил лицензию на предприятия","Got a business licence",()=>S.lic&&Object.keys(S.lic.biz||{}).length>0],
 ["mayor","Стал мэром","Became mayor",()=>!!S.mayor],
 ["prize","Захватил корабль","Captured a ship",()=>(S.prizes||[]).length>0],
 ["asn","Заказал убийство","Ordered a killing",()=>S.asn&&S.asn.kills>0],
 ["world","Побывал в 25 портах","Visited 25 ports",()=>S.visited&&Object.keys(S.visited).length>=25],
 ["marque","Получил каперский патент","Got a letter of marque",()=>!!S.marque],
 ["years","Прошло пять лет","Five years passed",()=>S.day>1825]];
 const oDT3=window.dayTick;if(typeof oDT3==="function")window.dayTick=function(){const r=oDT3.apply(this,arguments);try{if(S&&S.hero&&!S.cheated&&!SET.god){S.ach=S.ach||{};ACH.forEach(a=>{if(!S.ach[a[0]]&&a[3]()){S.ach[a[0]]=S.day;log("🏆 "+L("Достижение: ","Achievement: ")+L(a[1],a[2]),"good")}})}}catch(e){}return r};
 window.openAch=function(){const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="ach";S.ach=S.ach||{};d.innerHTML=`<div class="dbox" style="max-width:520px;width:96vw"><h3>🏆 ${L("Достижения","Achievements")} (${Object.keys(S.ach).length}/${ACH.length})</h3><table>${ACH.map(a=>`<tr><td>${S.ach[a[0]]?"✔":"▫"}</td><td class="${S.ach[a[0]]?"good":""}">${L(a[1],a[2])}</td><td>${S.ach[a[0]]?dateStr(S.ach[a[0]]):""}</td></tr>`).join("")}</table><br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`};
})();

/* ===== ВЕКСЕЛЯ, ТАМОЖНЯ, РЕПУТАЦИЯ, ВЕСТИ, КОНВОИ, АУКЦИОНЫ, НАСЛЕДНИК, СЛОЖНОСТЬ, ЦЕПОЧКИ РЫНКА ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}},wk=()=>{try{return wageK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const dK=()=>[.7,1,1.4][S.diff==null?1:S.diff];
 const natName=n=>(typeof NATN!=="undefined"&&NATN[n])||n;
 /* ---------- репутация держав ---------- */
 const repOf=n=>{S.rep=S.rep||{};return S.rep[n]||0};
 const repAdd=(n,d)=>{if(!n||n==="PI")return;S.rep=S.rep||{};S.rep[n]=Math.max(-100,Math.min(100,(S.rep[n]||0)+d))};
 window.__rep={of:repOf,add:repAdd};
 /* ---------- пошлины и репутация при продаже ---------- */
 const oSell=window.sell;if(typeof oSell==="function")window.sell=function(j,n){const g0=S.gold,P=PORTS[S.port],N=P.nat,had=S.cargo[j];const r=oSell.apply(this,arguments);
  try{const d=S.gold-g0;if(d>0&&!P.pirate&&N){repAdd(N,Math.min(.6,Math.min(n,had)/30));if(N!==pNat()&&!S.mayor){const duty=Math.round(d*.03*(1-repOf(N)/200)*Math.max(.7,dK()));if(duty>0){S.gold-=duty;S.duty=(S.duty||0)+duty;if(S.day%3===0)log("🛃 "+L("Пошлина державы «"+natName(N)+"»: "+duty+" (с продаж)","Duty of “"+natName(N)+"”: "+duty+" (on sales)"))}}}}catch(e){}return r};
 /* ---------- контрабанда ---------- */
 const WARC=[G.arms,G.powder,G.ammo,G.armor,G.warplane],MONO=[G.clove,G.nutmeg,G.cinn];
 function contra(N){const out=[],h=pNat();if(h&&N&&h!==N&&warBetween(h,N))WARC.forEach(j=>out.push(j));if((N==="NL"||N==="PT")&&h!==N&&curY()<1800)MONO.forEach(j=>out.push(j));return out}
 function customs(t){if(t==null)return;const P=PORTS[t],N=P.nat;if(P.pirate||S.mayor||!N)return;const list=window.__contraList(t);if(!list.length)return;if(S.pay&&S.pay[t]){log("🛃 "+L("Таможенники в "+P.n+" на вашем жалованье и закрыли глаза.","The customs men in "+P.n+" are on your payroll and looked away."),"good");return}
  let val=0;list.forEach(j=>{val+=S.cargo[j]*GOODS[j][1]});val=Math.round(val);
  if(S.bribeOn){const fee=Math.round(val*.05);if(SET.god||S.gold>=fee){if(!SET.god)S.gold-=fee;repAdd(N,-2);log("🛃 "+L("Таможенник принял взятку "+fee+": груз не досматривали.","The customs officer took a bribe of "+fee+": the cargo was not searched."),"good");return}}
  const chance=.4*(1-repOf(N)/250)*dK();
  if(Math.random()<chance){const fine=Math.round(val*.25);list.forEach(j=>{S.cargo[j]=0});if(!SET.god)S.gold=Math.max(0,S.gold-fine);repAdd(N,-6);log("🛃 "+L("Таможня державы «"+natName(N)+"» конфисковала запрещённый груз (на "+val+") и взыскала штраф "+fine+".","Customs of “"+natName(N)+"” confiscated contraband (worth "+val+") and fined you "+fine+"."),"bad")}
  else log("🛃 "+L("Запрещённый груз (на "+val+") проскочил мимо таможни.","The contraband (worth "+val+") slipped past customs."),"good")}
 /* ---------- отплытие: конвой ---------- */
 function departX(){S.conv=false;if(S.convoyOn){let v=0;S.cargo.forEach((q,j)=>{if(q>0)v+=q*GOODS[j][1]*.9});const fee=Math.max(Math.round(40*wk()),Math.round(v*.03));if(SET.god||S.gold>=fee){if(!SET.god)S.gold-=fee;S.conv=true;log("⚓ "+L("Вы идёте в составе конвоя (плата "+fee+"): пираты нападают реже, ход медленнее.","You sail in a convoy (fee "+fee+"): fewer pirate attacks, slower pace."),"good")}else log(L("Не хватает золота на конвой.","Not enough gold for a convoy."),"bad")}}
 const oPC=window.onPortClick;if(typeof oPC==="function")window.onPortClick=function(){const had=!!SAIL;const r=oPC.apply(this,arguments);try{if(!had&&SAIL)departX()}catch(e){}return r};
 const oAr=window.arrive;if(typeof oAr==="function")window.arrive=function(){const t=SAIL?SAIL.to:null;const r=oAr.apply(this,arguments);try{S.conv=false;if(!S.over&&S.bribeOn)customs(t);recordPrices(S.port)}catch(e){}return r};
 const oSE=window.startEncounter;if(typeof oSE==="function")window.startEncounter=function(e){try{if(e&&e.kind==="pirate"){const p=1-(1-(S.conv?.65:0))*(1-(S.diff===0?.35:0));if(p>0&&Math.random()<p){log("⚓ "+(S.conv?L("Эскорт конвоя отогнал пиратов.","The convoy escort drove the pirates off."):L("Пираты не рискнули напасть.","The pirates did not dare to attack.")),"good");return}}}catch(x){}return oSE.apply(this,arguments)};
 const oDAS=window.dayAtSea;if(typeof oDAS==="function")window.dayAtSea=function(now){const r=oDAS.apply(this,arguments);try{if(SAIL&&!S.over){if(S.conv&&SAIL.r){const s=SAIL,step=s.d-s.dp;s.d=Math.max(0,Math.min(s.r.len,s.dp+step*.85))}if(S.diff===2&&!ENC&&!SAIL.r.river&&Math.random()<.002)startEncounter(mkPirate(),now)}}catch(e){}return r};
 /* ---------- репутация: бой с торговцами ---------- */
 const oEF=window.encFight;if(typeof oEF==="function")window.encFight=function(fe,att){try{const e=ENC;if(e&&e.kind==="merchant"&&att&&e.nat&&!(S.marque&&S.marque.until>S.day&&warBetween(S.marque.nat,e.nat)))repAdd(e.nat,-8)}catch(x){}return oEF.apply(this,arguments)};
 /* ---------- вести о ценах ---------- */
 function recordPrices(i){if(i==null)return;S.pb=S.pb||{};const p=[];for(let j=0;j<GOODS.length;j++)p.push(ECON[i][j].off?0:Math.round(priceOf(i,j)));S.pb[i]={day:S.day,p}}
 window.openNews=function(){const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="news";S.pb=S.pb||{};if(S.newsJ==null||!goodOn(S.newsJ))S.newsJ=G.cloth;const j=S.newsJ,sp=Math.max(1,ship().speed*.1515);
  const rows=[];for(let i=0;i<PORTS.length;i++){const P=PORTS[i];if(i===S.port||P.off||P.inland||ECON[i][j].off)continue;const lag=Math.min(300,Math.round(dist(S.port,i)/sp));let price,age,exact=false;const pb=S.pb[i];
   if(pb&&pb.p[j]){price=pb.p[j];age=S.day-pb.day;exact=true}else{age=lag;price=Math.round(priceOf(i,j)*(1+(mulberry(i*31+j*7+Math.floor(S.day/10))()-.5)*2*Math.min(.35,lag*.003)))}
   rows.push({i,price,age,exact,lag})}
  rows.sort((a,b)=>b.price-a.price);const top=rows.slice(0,8),bot=rows.slice(-8).reverse();
  const tr=r=>`<tr><td>${PORTS[r.i].n}</td><td>${r.exact?"":"≈"}${r.price}</td><td>${r.age} ${L("дн. назад","d ago")}</td><td>${r.exact?L("записано вами","your record"):L("слухи","rumour")}</td></tr>`;
  d.innerHTML=`<div class="dbox" style="max-width:640px;width:96vw;max-height:92vh;overflow:auto"><h3>📰 ${L("Рыночные вести","Market news")}</h3><div class="hint">${L("Цены в других портах известны с задержкой: то, что вы видели сами, устарело; слухи неточны и тем сильнее, чем дальше порт.","Prices elsewhere reach you late: what you saw yourself is outdated; rumours grow less accurate with distance.")}</div><select onchange="S.newsJ=+this.value;openNews()">${GOODS.map((g,k)=>goodOn(k)?`<option value="${k}" ${k===j?"selected":""}>${g[0]}</option>`:"").join("")}</select><h4>${L("Где дороже (продавать)","Highest prices (sell)")}</h4><table>${top.map(tr).join("")}</table><h4>${L("Где дешевле (покупать)","Lowest prices (buy)")}</h4><table>${bot.map(tr).join("")}</table><br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`};
 /* ---------- аукционы ---------- */
 function lot(){const P=PORTS[S.port];if(P.pirate||P.wealth<50)return null;const t=dateOf(S.day),key=S.port+"_"+t.y+"_"+t.m,r=mulberry(S.port*977+t.y*13+t.m);const pool=[];for(let j=0;j<GOODS.length;j++)if(goodOn(j)&&GOODS[j][1]>=120&&!ECON[S.port][j].off&&!(window.__BLK&&window.__BLK.includes(j)))pool.push(j);if(!pool.length)return null;
  const j=pool[Math.floor(r()*pool.length)],q=8+Math.floor(r()*18);return{key,j,q,res:Math.round(GOODS[j][1]*.85)}}
 window.__lot=lot;
 const LV=[[1,.5],[1.15,.75],[1.3,.92]];
 window.auctionBid=function(lv){if(busy())return;const a=lot();S.auc=S.auc||{};if(!a||S.auc[a.key])return;const [m,pw]=LV[lv],unit=Math.round(a.res*m);S.auc[a.key]=1;
  if(Math.random()<pw){const free=ship().cap-load(),q=Math.min(a.q,Math.max(0,free));const cost=unit*q;if(q<=0){log(L("Нет места в трюме для лота.","No room in the hold for the lot."),"bad");redraw();return}if(S.gold<cost&&!SET.god){log(L("Не хватает золота на лот.","Not enough gold for the lot."),"bad");S.auc[a.key]=0;redraw();return}
   if(!SET.god)S.gold-=cost;const c0=S.cargo[a.j];S.paid[a.j]=(S.paid[a.j]*c0+cost)/(c0+q);S.cargo[a.j]+=q;log("🔨 "+L("Аукцион выигран: "+q+" ед. «"+GOODS[a.j][0]+"» по "+unit+" (всего "+cost+").","Auction won: "+q+" “"+GOODS[a.j][0]+"” at "+unit+" (total "+cost+")."),"good");try{sfx.coin()}catch(e){}}
  else log("🔨 "+L("Лот «"+GOODS[a.j][0]+"» ушёл другому покупателю.","The lot of “"+GOODS[a.j][0]+"” went to another bidder."),"bad");redraw()};
 function aucBlock(){const a=lot();if(!a)return"";S.auc=S.auc||{};const done=S.auc[a.key]===1&&!(S.aucLive&&S.aucLive.key===a.key);return `<div class="srow">🔨 <b>${L("Аукцион месяца","Auction of the month")}</b>: ${a.q} ${L("ед.","units")} «${GOODS[a.j][0]}» · ${L("начальная цена","opening price")} ${a.res}/${L("ед.","unit")} ${done?`<span class="hint">${L("— лот разыгран","— lot sold")}</span>`:`<button onclick="openAuction()">${L("Участвовать","Take part")}</button>`}</div>`}
 const oTM=window.tabMarket;if(typeof oTM==="function")window.tabMarket=function(){const h=oTM.apply(this,arguments);try{if(!S.pb||!S.pb[S.port]||S.pb[S.port].day!==S.day)recordPrices(S.port);return h}catch(e){return h}};
 /* ---------- векселя ---------- */
 const bills=()=>{S.bills=S.bills||[];return S.bills};
 window.issueBill=function(){const v=document.getElementById("billAmt"),face=Math.floor(+(v&&v.value)||0);if(face<=0)return;const c=Math.round(face*1.02);if(S.gold<c&&!SET.god){log(L("Не хватает золота на вексель.","Not enough gold for the bill."),"bad");return}if(!SET.god)S.gold-=c;bills().push({face,from:S.port,day:S.day});log("📄 "+L("Выписан вексель на "+face+" (плата "+(c-face)+"). Предъявите его в банке другого порта.","Bill of exchange for "+face+" issued (fee "+(c-face)+"). Present it at a bank in another port."),"good");redraw()};
 window.cashBill=function(k){const b=bills()[k];if(!b)return;let f=1;if(b.from===S.port)f=.92;else if(S.day-b.day>400)f=.7;const g=Math.round(b.face*f);S.gold+=g;bills().splice(k,1);log("📄 "+L("Вексель оплачен: +"+g+(f<1?" (с вычетом)":""),"Bill cashed: +"+g+(f<1?" (with deduction)":"")),"good");redraw()};
 function billBlock(){const l=bills();return `<h4>📄 ${L("Векселя","Bills of exchange")}</h4><div class="hint">${L("Вексель — переводной документ: деньги можно перевезти без риска выкупа у пиратов и потери при поражении. Выписка стоит 2%. В другом порту вексель оплачивается полностью, в порту выписки — 92%, после 400 дней — 70%.","A bill is a transferable paper: money can travel without risk of pirate ransom or defeat loss. Issuing costs 2%. Paid in full in another port, 92% at the issuing port, 70% after 400 days.")}</div><div class="srow"><input id="billAmt" type="number" min="1" placeholder="${L("Сумма","Amount")}" style="width:110px"> <button onclick="issueBill()">${L("Выписать","Issue")}</button></div>`+(l.length?`<table>${l.map((b,k)=>`<tr><td>${b.face}</td><td>${PORTS[b.from].n}</td><td>${dateStr(b.day)}</td><td><button onclick="cashBill(${k})">${L("Оплатить","Cash")}</button></td></tr>`).join("")}</table>`:"")}
 const oTB=window.tabBank;if(typeof oTB==="function")window.tabBank=function(){const h=oTB.apply(this,arguments);try{if(PORTS[S.port].pirate)return h;return h+billBlock()}catch(e){return h}};
 /* ---------- семья и наследник ---------- */
 const age=()=>Math.floor((S.day-(S.born||S.day))/365);
 window.marry=function(){if(busy()||S.spouse)return;if(age()<18)return;const c=Math.round(1200*K());if(S.gold<c&&!SET.god){log(L("Не хватает золота на свадьбу.","Not enough gold for the wedding."),"bad");return}if(!SET.god)S.gold-=c;S.spouse={name:rname().split(" ")[0]+"a".slice(0,0),since:S.day};log("💍 "+L("Вы женились. В семье может появиться наследник.","You are married. An heir may be born."),"good");redraw()};
 function famBlock(){const hs=S.heirs||[];return `<h3>👪 ${L("Семья","Family")}</h3><div class="hint">${L("Ваш возраст: "+age()+". После 55 лет растёт риск смерти. Если наследник есть, дело перейдёт к нему.","Your age: "+age()+". After 55 the risk of death grows. If there is an heir, the business passes to him.")}</div>`+
  (S.spouse?`<div class="srow">${L("Супруга","Spouse")}: ${S.spouse.name}</div>`:`<div class="srow">${L("Свадьба","Wedding")}: ${Math.round(1200*K())} <button onclick="marry()">${L("Жениться","Marry")}</button></div>`)+
  (hs.length?`<table>${hs.map(h=>`<tr><td>${h.name}</td><td>${Math.floor((S.day-h.born)/365)} ${L("лет","yrs")}</td></tr>`).join("")}</table>`:`<div class="hint">${L("Наследников пока нет.","No heirs yet.")}</div>`)}
 const oTV=window.tabTavern;if(typeof oTV==="function")window.tabTavern=function(){const h=oTV.apply(this,arguments);try{return h+famBlock()}catch(e){return h}};
 function succeed(){const hs=S.heirs||[];const a=age();if(!hs.length){end(L("Вы умерли в возрасте "+a+" лет, не оставив наследника.","You died aged "+a+" without an heir."));return}
  hs.sort((x,y)=>x.born-y.born);const h=hs.shift(),ha=Math.floor((S.day-h.born)/365),tax=ha<16?.3:.1,lose=SET.god?0:Math.round(S.gold*tax);S.gold-=lose;const old=S.hero.name;S.hero.name=h.name;if(h.gender&&S.hero.gender!=null)S.hero.gender=h.gender;S.born=h.born;S.heirs=hs;S.spouse=ha>=18?{name:h.name.split(" ")[0],since:S.day}:null;
  const m=L("Умер "+old+" ("+a+" лет). Дело принял наследник "+h.name+" ("+ha+" лет); налог на наследство "+lose+".","Died: "+old+" ("+a+"). The heir "+h.name+" ("+ha+") takes over; inheritance tax "+lose+".");log("🕯 "+m,"bad");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:m});try{document.getElementById("hname")&&0}catch(e){}redraw()}
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over){if(!S.born)S.born=S.day-25*365;const t=dateOf(S.day);
   if(t.d===1&&t.m===1&&S.spouse&&(S.heirs||[]).length<3&&age()<60&&Math.random()<.55){const g="m",nm=rname().split(" ")[0];const full=nm+" "+String(S.hero.name||"").split(" ").slice(-1)[0];S.heirs=S.heirs||[];S.heirs.push({name:full,gender:g,born:S.day});log("👶 "+L("В семье родился наследник: "+full+".","An heir is born: "+full+"."),"good")}
   if(t.d===1&&t.m===1){const a=age();if(a>=55&&!(S.heirs||[]).length)log("🕯 "+L("Вам "+a+" лет, а наследника нет. Подумайте о семье.","You are "+a+" and have no heir. Think about a family."),"bad")}
   const a=age();if(a>=55&&!SET.god&&S.diff!==0){const p=Math.pow((a-55)/45,2)/365;if(Math.random()<p)succeed()}}}catch(e){}return r};
 /* ---------- цепочки «сырьё → товар» на рынке ---------- */
 const REC=[];BIZ.forEach(b=>{if(b.i&&b.out!=null&&!REC.some(x=>x.out===b.out))REC.push({out:b.out,i:b.i.map(x=>x[0]),key:Object.keys(G).find(k=>G[k]===b.out)})});
 const oET=window.econTick;if(typeof oET==="function")window.econTick=function(){const r=oET.apply(this,arguments);try{REC.forEach(rc=>{const g=GEO[rc.key];if(!g)return;const ports=g.m.concat(g.s);ports.forEach(n=>{const i=PORTS.findIndex(p=>p.n===n);if(i<0)return;const k=ECON[i][rc.out];if(!k||k.off)return;
   let f=1;rc.i.forEach(j=>{const ki=ECON[i][j];if(!ki||ki.off)return;f=Math.min(f,Math.max(.4,Math.min(1,ki.s/(S0*.5))))});
   if(f<1)k.s=Math.max(3*SC,k.s*(1-.04*(1-f)));rc.i.forEach(j=>{const ki=ECON[i][j];if(ki&&!ki.off)ki.s=Math.max(3*SC,ki.s-S0*.004)})})})}catch(e){}return r};
 /* ---------- меню корабля: сложность, конвой, взятка, репутация ---------- */
 const oSM=window.openShipMenu;if(typeof oSM==="function")window.openShipMenu=function(){const r=oSM.apply(this,arguments);try{const d=document.getElementById("dlg");const reps=Object.keys(S.rep||{}).filter(n=>Math.abs(S.rep[n])>=1).sort((a,b)=>S.rep[b]-S.rep[a]).slice(0,8);
   const dn=[L("Лёгкая","Easy"),L("Обычная","Normal"),L("Трудная","Hard")];const cur=S.diff==null?1:S.diff;
   const x=`<h4>⚙ ${L("Рейс и жизнь","Voyage and life")}</h4><table>`+
   `<tr><td>⚓ ${L("Конвой","Convoy")}</td><td><label><input type="checkbox" ${S.convoyOn?"checked":""} onchange="S.convoyOn=this.checked"> ${L("идти в составе конвоя (3% груза, пираты реже, ход −15%)","sail in convoy (3% of cargo, fewer pirates, pace −15%)")}</label></td></tr>`+
   `<tr><td>🛃 ${L("Взятка","Bribe")}</td><td><label><input type="checkbox" ${S.bribeOn?"checked":""} onchange="S.bribeOn=this.checked"> ${L("давать взятку на таможне за запрещённый груз (5% его цены)","bribe customs for contraband (5% of its value)")}</label></td></tr>`+
   `<tr><td>🎂 ${L("Возраст","Age")}</td><td>${age()} · ${L("наследников","heirs")}: ${(S.heirs||[]).length}</td></tr>`+
   (reps.length?`<tr><td>🏳 ${L("Репутация","Reputation")}</td><td>${reps.map(n=>`${natName(n)}: <span class="${S.rep[n]>=0?"good":"bad"}">${Math.round(S.rep[n])}</span>`).join(" · ")}</td></tr>`:"")+`</table>`;
   const hs=d.innerHTML,ix=hs.lastIndexOf('<div class="srow">');d.innerHTML=ix>=0?hs.slice(0,ix)+x+hs.slice(ix):hs+x}catch(e){}return r};
 /* ---------- патент: нужна репутация ---------- */
 const oBM=window.buyMarque;if(typeof oBM==="function")window.buyMarque=function(){const n=PORTS[S.port].nat;if(repOf(n)<-20){log(L("Держава не доверяет вам патент: репутация слишком низкая.","The state does not trust you with a letter of marque: reputation too low."),"bad");return}return oBM.apply(this,arguments)};
})();

/* ===== ОБЪЕДИНЕНИЕ ВКЛАДОК, КОМПАНИЯ-БАНК-СТРАХОВАНИЕ, БИРЖА, АУКЦИОН, ТАМОЖНЯ, ПЕТИЦИИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}},wk=()=>{try{return wageK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const natName=n=>(typeof NATN!=="undefined"&&NATN[n])||n;
 /* ---------- общий кошелёк: при нехватке денег тратится казна компании ---------- */
 function pool(name){const o=window[name];if(typeof o!=="function")return;window[name]=function(){
  if(!S||!S.hero||!S.co||SET.god||S.over||S.co.__in)return o.apply(this,arguments);const c0=S.co.gold;if(!(c0>0))return o.apply(this,arguments);
  S.co.__in=1;S.gold+=c0;S.co.gold=0;let r;try{r=o.apply(this,arguments)}finally{const cd=S.co.gold;let eff=S.gold-c0;if(eff>=0){S.gold=eff;S.co.gold=c0+cd}else{S.gold=0;S.co.gold=Math.max(0,c0+eff+cd);if(-eff>=1)try{log("🏢 "+L("Личные деньги кончились: из казны компании потрачено "+Math.round(-eff)+".","Your own money ran out: "+Math.round(-eff)+" was spent from the company treasury."),"co")}catch(e){}}delete S.co.__in}return r}}
 ["buy","buyWare","repair","hireSailor","hireMgr","buyOffice","buyUpg","buyCoShip","payDebt","payGold","careen","hireOff","buyMap","buyProv","onPortClick","buyShip","issueBill","buyStock","buyLicense","buildBank","buyMarque"].forEach(pool);
 const oDT0=window.dayTick;if(typeof oDT0==="function")window.dayTick=function(){try{if(S&&S.hero&&S.co&&!SET.god&&!S.over){const need=(typeof wage==="function"?wage():20)*3;if(S.gold<need&&S.co.gold>0){const t=Math.min(Math.ceil(S.co.gold),need*5);S.co.gold-=t;S.gold+=t;if(S.day%5===0)log("🏢 "+L("Деньги кончились: из казны компании выдано "+t+" на жалованье и расходы.","Out of money: "+t+" taken from the company treasury for wages and expenses."),"co")}}}catch(e){}return oDT0.apply(this,arguments)};
 /* ---------- единые вкладки ---------- */
 const MAP={refit:"yard",ware:"co",caravan:"co",biz:"co",pris:"tavern"};
 const oRW=window.renderWin;window.renderWin=function(){if(MAP[WIN.tab]&&!(WIN.sea&&typeof SAIL!=="undefined"&&SAIL))WIN.tab=MAP[WIN.tab];const r=oRW.apply(this,arguments);try{if(WIN.tab==="yard"&&document.getElementById("shipprev")&&typeof drawPrev==="function")drawPrev()}catch(e){}return r};
 const oY=window.tabYard;if(typeof oY==="function")window.tabYard=function(){let h=oY.apply(this,arguments);try{if(!PORTS[S.port].inland&&!ship().none)h+=`<hr><h3 style="margin-top:14px">🛠 ${L("Мастерская","Workshop")}</h3>`+tabRefit()}catch(e){}return h};
 const oTT=window.tabTavern;if(typeof oTT==="function")window.tabTavern=function(){let h=oTT.apply(this,arguments);try{if(typeof window.__pris==="function")h+="<hr>"+window.__pris()}catch(e){}return h};
 window.__dt=window.__dt||{};
 const det=(k,t,b,def)=>{const op=window.__dt[k]===undefined?!!def:window.__dt[k];return `<details ${op?"open":""} ontoggle="window.__dt['${k}']=this.open" style="margin:8px 0"><summary style="cursor:pointer;font-weight:bold;font-size:15px;padding:4px 0">${t}</summary>${b}</details>`};
 const valuation=()=>{const co=S.co;let v=co.gold;for(const k in S.offices){S.offices[k].stock.forEach(st=>{v+=st.q*(st.cost||0)})}co.ships.forEach(sh=>{v+=Math.round((sh.def.price||600)*.5)});(function(){const b=S.banks||{};v+=Object.keys(b).length*Math.round(12000*K())})();return Math.round(v)};
 const shPrice=()=>Math.max(20,Math.round(valuation()/1000));
 window.ipoIssue=function(n){const co=S.co;if(!co)return;co.sh=co.sh||{n:0};const mx=400;n=Math.min(n,mx-co.sh.n);if(n<=0){log(L("Больше 40% акций выпускать нельзя.","You cannot issue more than 40% of the shares."),"bad");return}const p=shPrice();co.gold+=n*p;co.sh.n+=n;log("📈 "+L("Выпущено акций вашей компании: "+n+" по "+p+" (в казну "+(n*p)+").","Shares of your company issued: "+n+" at "+p+" ("+(n*p)+" to the treasury)."),"good");redraw()};
 window.ipoBuyback=function(n){const co=S.co;if(!co||!co.sh)return;n=Math.min(n,co.sh.n);if(n<=0)return;const c=Math.round(n*shPrice()*1.03);if(co.gold<c){log(L("В казне не хватает денег на выкуп.","Not enough in the treasury to buy back."),"bad");return}co.gold-=c;co.sh.n-=n;log("📈 "+L("Выкуплено акций: "+n+" (казна −"+c+").","Shares bought back: "+n+" (treasury −"+c+")."),"good");redraw()};
 window.sellShares=function(id,n){cityState();const c=COMP.find(x=>x.id==id),have=S.stk[id]||0;n=Math.min(n,have);if(n<=0)return;const g=Math.round(n*100*K()*(S.cidx[id]||1)*.97);S.gold+=g;S.stk[id]=have-n;log("📈 "+L("Продано акций «"+c.n+"»: "+n+" за "+g+".","Shares of “"+c.n+"” sold: "+n+" for "+g+"."),"good");try{sfx.coin()}catch(e){}redraw()};
 function stockSection(){if(PORTS[S.port].pirate)return `<div class="hint">${L("В пиратском порту биржи нет.","There is no stock exchange in a pirate port.")}</div>`;cityState();const y=curY(),list=COMP.filter(x=>y>=x.y0&&y<=x.y1);let h=`<div class="hint">${L("Покупка по курсу, продажа с комиссией 3%. Акции приносят дивиденды раз в месяц; курс колеблется, в войну доходы падают.","Buy at the quoted price, sell with a 3% fee. Shares pay monthly dividends; prices fluctuate and income falls in wartime.")}</div>`;
  if(list.length)h+=`<table><tr><th>${L("Компания","Company")}</th><th>${L("Курс","Price")}</th><th>${L("У вас","Held")}</th><th>${L("Дивиденд","Dividend")}</th><th></th></tr>`+list.map(x=>{const pr=Math.round(100*K()*(S.cidx[x.id]||1));return `<tr><td>${x.n}</td><td>${pr}</td><td>${S.stk[x.id]||0}</td><td>~${x.rate}%/${L("год","yr")}</td><td><button onclick="buyStock('${x.id}',1)">+1</button><button onclick="buyStock('${x.id}',10)">+10</button><button onclick="buyStock('${x.id}',100)">+100</button> <button onclick="sellShares('${x.id}',1)">−1</button><button onclick="sellShares('${x.id}',10)">−10</button><button onclick="sellShares('${x.id}',99999)">${L("все","all")}</button></td></tr>`}).join("")+`</table>`;else h+=`<div class="hint">${L("Сейчас торговых компаний на бирже нет.","No trading companies are listed now.")}</div>`;
  if(S.co){const co=S.co,n=(co.sh&&co.sh.n)||0,p=shPrice();h+=`<h4>🏢 ${L("Акции вашей компании","Shares of your company")}</h4><div class="hint">${L("Оценка компании: "+valuation()+" · курс акции: "+p+" · выпущено "+n+" из 400 (максимум 40%). Дивиденды акционерам — 6% в год из казны.","Valuation: "+valuation()+" · share price: "+p+" · issued "+n+" of 400 (max 40%). Dividends to shareholders: 6% a year from the treasury.")}</div><div class="srow"><button onclick="ipoIssue(10)">${L("Выпустить 10","Issue 10")}</button><button onclick="ipoIssue(50)">${L("Выпустить 50","Issue 50")}</button><button onclick="ipoBuyback(10)">${L("Выкупить 10","Buy back 10")}</button><button onclick="ipoBuyback(99999)">${L("Выкупить все","Buy back all")}</button></div>`}
  return h}
 /* ---------- страхование и банк в компании ---------- */
 function insSection(){const co=S.co,i2=S.ins2||{prem:0,claims:0,net:0,months:0},nb=Object.keys(S.banks||{}).length;return `<div class="hint">${L("Компания страхует ваши рейсы (взнос идёт в казну, выплаты — из казны) и чужие корабли в портах, где у вас есть офисы. Банки, которые вы открыли, приносят доход прямо в казну компании.","The company insures your voyages (premiums go to the treasury, claims are paid from it) and other ships in ports where you have offices. Banks you open pay their income straight into the company treasury.")}</div>
  <div class="srow"><label><input type="checkbox" ${S.insNpc===false?"":"checked"} onchange="S.insNpc=this.checked"> ${L("Принимать на страхование чужие корабли","Insure other ships")}</label></div>
  <table><tr><td>${L("Взносов получено","Premiums received")}</td><td>${Math.round(i2.prem)}</td></tr><tr><td>${L("Выплачено по убыткам","Claims paid")}</td><td>${Math.round(i2.claims)}</td></tr><tr><td>${L("Итог страхового дела","Insurance result")}</td><td class="${i2.net>=0?"good":"bad"}">${Math.round(i2.net)}</td></tr><tr><td>${L("Ваши банки","Your banks")}</td><td>${nb}${nb?" · ~"+Object.keys(S.banks).reduce((a,k)=>a+Math.round((PORTS[k].wealth+10)*35*K()),0)+"/"+L("мес","mo"):""}</td></tr></table>`}
 function bizSection(){const i=S.port;if(!S.offices[i])return `<div class="hint">${L("Производство строится в городе, где есть ваш склад.","Production is built in a city where you have a warehouse.")}</div>`;const lic=window.__lic;if(!lic||!lic.hasBiz(i))return `<div class="debt"><b>📜 ${L("Нужна лицензия на предприятия","A business licence is required")}</b><div class="srow">${L("Её выдаёт мэрия города "+PORTS[i].n+": цена ","The city hall of "+PORTS[i].n+" issues it: price ")}<b>${lic?lic.cost("biz",i):"?"}</b> <button class="go" onclick="closeDlg();WIN.tab='hall';renderWin()">${L("В мэрию","To the city hall")}</button></div></div>`;return typeof tabBiz==="function"?(window.__bizFilter?window.__bizFilter(tabBiz()):tabBiz()):""}
 window.__stockSection=stockSection;window.__bizSection=bizSection;
 const oCo=window.tabCo;if(typeof oCo==="function")window.tabCo=function(){const h=oCo.apply(this,arguments);if(WIN.sea&&typeof SAIL!=="undefined"&&SAIL)return h;
  try{let out=det("co","🏢 "+L("Компания","Company"),h,true)+det("ware","📦 "+L("Склад","Warehouse"),tabWare(),true);if(typeof reachable==="function"&&reachable(S.port).length>1)out+=det("cv","🐪 "+L("Караваны","Caravans"),tabCaravan(),false);
   window.__bizSection=bizSection;window.__stockSection=stockSection;out=`<div class="srow">${window.__lic&&S.offices[S.port]&&window.__lic.hasBiz(S.port)?`<button onclick="openBiz()">🏭 ${L("Производство","Production")}</button>`:""}${window.__hasIns&&window.__hasIns()?`<button onclick="openInsurance()">🛡 ${L("Страхование","Insurance")}</button>`:""}<button onclick="openCoShips()">🚢 ${L("Корабли компании","Company ships")}</button>${S.co?`<button onclick="openSB()">🕵 ${L("Служба безопасности","Security service")}</button><button onclick="openDip()">🏳 ${L("Дипломатия","Diplomacy")}</button><button onclick="openMono()">🏛 ${L("Гильдии","Guilds")}</button><button onclick="openIpo()">📈 ${L("Акции","Shares")}</button>`:""}<button onclick="openCrew()">👥 ${L("Команда и управляющие","Crew and keepers")}</button></div>`+out;return out}catch(e){return h}};
 /* ---------- склад: бонусы собственного офиса ---------- */
 const oBW=window.buyWare;if(typeof oBW==="function")window.buyWare=function(){const g0=S.gold;const r=oBW.apply(this,arguments);try{const d=g0-S.gold;if(d>0&&S.co){const b=Math.round(d*.03);S.gold+=b;if(b>0&&S.day%4===0)log("📦 "+L("Свой офис закупает дешевле: −"+b,"Your own office buys cheaper: −"+b),"co")}}catch(e){}return r};
 const oSW=window.sellWare;if(typeof oSW==="function")window.sellWare=function(){const g0=S.gold;const r=oSW.apply(this,arguments);try{const d=S.gold-g0;if(d>0&&S.co){const b=Math.round(d*.05);S.gold+=b;if(b>0)log("📦 "+L("Продажа со склада своего офиса: +5% (+"+b+")","Sale from your own office: +5% (+"+b+")"),"co")}}catch(e){}return r};
 /* ---------- ежемесячно: страхование NPC, дивиденды акционерам ---------- */
 const oDT1=window.dayTick;if(typeof oDT1==="function")window.dayTick=function(){const r=oDT1.apply(this,arguments);try{if(S&&S.hero&&S.co&&dateOf(S.day).d===1){const co=S.co;S.ins2=S.ins2||{prem:0,claims:0,net:0,months:0};
   if(S.ins2.mp>0||S.ins2.mc>0){const mp=Math.round(S.ins2.mp||0),mc=Math.round(S.ins2.mc||0),net=mp-mc;S.ins2.months++;log("🛡 "+L("Страховое дело компании за месяц: взносы "+mp+", убытки "+mc+" ("+(net>=0?"+":"")+net+").","Company insurance this month: premiums "+mp+", claims "+mc+" ("+(net>=0?"+":"")+net+")."),net>=0?"co":"bad");S.ins2.mp=0;S.ins2.mc=0}
   if(co.sh&&co.sh.n>0){const d=Math.round(co.sh.n*shPrice()*.06/12);if(d>0){co.gold=Math.max(0,co.gold-d);log("📈 "+L("Дивиденды акционерам компании: "+d,"Dividends to company shareholders: "+d))}}}}catch(e){}return r};
 /* ---------- старый корабль: продать или передать компании ---------- */
 window.askBuy=function(k){if(busy()||PORTS[S.port].inland)return;const s=SHIPDB[PORTS[S.port].nat][k],old=ship();if(!s)return;if(old.none||!S.co||!S.offices[S.port]||S.sailors.length<2){buyShip(k);return}
  const pz=shipPrice(s),trade=Math.floor(old.price*.5+(old.spent||0)*.3),best=S.sailors.slice().sort((a,b)=>b.skill-a.skill)[0];const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="shipbuy";
  d.innerHTML=`<div class="dbox" style="max-width:560px"><h3>⚓ ${L("Новый корабль","New ship")}: ${s.n}</h3><p>${L("Цена","Price")}: <b>${pz}</b>. ${L("Что сделать со старым кораблём","What to do with the old ship")} «${old.cn||old.n}»?</p><div class="srow"><button class="go" onclick="buyShipMode(${k},'sell')">💰 ${L("Продать","Sell")} (+${trade}) → ${L("доплата","pay")} ${Math.max(0,pz-trade)}</button></div><div class="srow"><button onclick="buyShipMode(${k},'co')">🏢 ${L("Передать компании","Give to the company")} → ${L("доплата","pay")} ${pz} · ${L("капитан","captain")}: ${best.name} ${skl(best.skill)}</button></div><div class="srow"><button onclick="closeDlg()">${L("Отмена","Cancel")}</button></div></div>`};
 window.buyShipMode=function(k,mode){closeDlg();if(mode==="sell"){buyShip(k);return}if(busy())return;const s=SHIPDB[PORTS[S.port].nat][k],old=ship();if(!s||old.none||!S.co||S.sailors.length<2)return;const pz=shipPrice(s);
  if(S.gold<pz&&!SET.god){log(L("Не хватает золота.","Not enough gold."),"bad");return}if(load()>s.cap){log(L("Груз не поместится.","The cargo will not fit."),"bad");return}
  let bi=0;S.sailors.forEach((x,q)=>{if(x.skill>S.sailors[bi].skill)bi=q});const cp=S.sailors.splice(bi,1)[0];S.crew=S.sailors.length;if(!SET.god)S.gold-=pz;
  const def=Object.assign({},old),col=Object.assign({},old.col,{flag:"#ffd34d",nat:"CO"});
  S.co.ships.push({id:++S.co.sid,name:old.cn||SHN[Math.floor(Math.random()*SHN.length)],def,col,hull:Math.max(1,S.hull),cap:old.cap,captain:cp,cargo:GOODS.map(()=>({q:0,cost:0,expect:0})),at:S.port,state:"dock",wait:0,route:null,d:0,dest:null,divert:null,profit:0,trips:0});
  S.ship=Object.assign({},s);S.hull=s.hull;setCrew(Math.min(Math.max(S.crew,s.crew>>1),s.crew));log("🏢 "+L("Старый корабль «"+(old.cn||old.n)+"» передан компании, капитан — "+cp.name+". Куплен новый: "+s.n+".","The old ship “"+(old.cn||old.n)+"” goes to the company, captain "+cp.name+". New ship bought: "+s.n+"."),"good");redraw()};
 /* ---------- таможня: взятка по желанию ---------- */
 const WARC=[G.arms,G.powder,G.ammo,G.armor,G.warplane],MONO=[G.clove,G.nutmeg,G.cinn];
 const dK=()=>[.7,1,1.4][S.diff==null?1:S.diff];
 window.__customsAsk=function(t){const P=PORTS[t],N=P.nat,h=pNat();const list=window.__contraList(t);if(!list.length)return false;if(S.pay&&S.pay[t]){log("🛃 "+L("Таможенники в "+P.n+" на вашем жалованье и закрыли глаза.","The customs men in "+P.n+" are on your payroll and looked away."),"good");return true}
  let val=0;list.forEach(j=>{val+=S.cargo[j]*GOODS[j][1]});val=Math.round(val);const rep=(window.__rep&&window.__rep.of(N))||0,fee=Math.max(10,Math.round(val*.05*(1-rep/300))),chance=Math.round(40*(1-rep/250)*dK());
  S.__cu={t,list,val,fee,N,chance};const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind="customs";
  d.innerHTML=`<div class="dbox" style="max-width:560px"><h3>🛃 ${L("Таможня","Customs")}: ${P.n}</h3><p>${L("Таможенники осматривают корабли. У вас запрещённый груз на "+val+" ("+list.map(j=>GOODS[j][0]+" "+S.cargo[j]).join(", ")+"). Чиновник многозначительно смотрит на ваш кошелёк.","Customs officers are searching ships. You carry contraband worth "+val+" ("+list.map(j=>GOODS[j][0]+" "+S.cargo[j]).join(", ")+"). The official looks meaningfully at your purse.")}</p><div class="srow"><button class="go" onclick="customsDo('bribe')">💰 ${L("Дать взятку","Offer a bribe")} (${fee})</button></div><div class="srow"><button onclick="customsDo('risk')">🎲 ${L("Рискнуть: шанс досмотра","Take the risk: search chance")} ${chance}% (${L("штраф 25%","25% fine")})</button></div><div class="srow"><button onclick="payrollOn(${t});customsDo('pay')">🧾 ${L("Посадить таможню на жалованье","Put the customs on your payroll")} (${window.__payFee?window.__payFee(t):""}/${L("мес","mo")})</button></div><div class="srow"><button onclick="customsDo('dump')">🌊 ${L("Выбросить запрещённый груз за борт","Throw the contraband overboard")}</button></div></div>`;return true};
 window.customsDo=function(a){const c=S.__cu;closeDlg();if(!c)return;S.__cu=null;const rp=window.__rep;
  if(a==="bribe"){if(!SET.god&&S.gold<c.fee){log(L("Не хватает золота на взятку.","Not enough gold for the bribe."),"bad");return}if(!SET.god)S.gold-=c.fee;if(Math.random()<.9){rp&&rp.add(c.N,-2);log("🛃 "+L("Взятка принята: "+c.fee+". Груз не досматривали.","The bribe is accepted: "+c.fee+". The cargo was not searched."),"good")}else{c.list.forEach(j=>{S.cargo[j]=0});const fine=Math.round(c.val*.25);if(!SET.god)S.gold=Math.max(0,S.gold-fine);rp&&rp.add(c.N,-8);log("🛃 "+L("Чиновник оказался честным: груз конфискован, штраф "+fine+", взятка пропала.","The official was honest: cargo confiscated, fine "+fine+", the bribe is lost."),"bad")}}
  else if(a==="pay"){if(S.pay&&S.pay[c.t])log("🛃 "+L("Таможня теперь на вашем жалованье.","The customs are now on your payroll."),"good");else log(L("Не хватает золота на жалованье таможне.","Not enough gold for the customs payroll."),"bad")}else if(a==="dump"){c.list.forEach(j=>{S.cargo[j]=0});log("🛃 "+L("Запрещённый груз выброшен за борт.","The contraband was thrown overboard."))}
  else{if(Math.random()*100<c.chance){c.list.forEach(j=>{S.cargo[j]=0});const fine=Math.round(c.val*.25);if(!SET.god)S.gold=Math.max(0,S.gold-fine);rp&&rp.add(c.N,-6);log("🛃 "+L("Груз найден и конфискован, штраф "+fine+".","The cargo is found and confiscated, fine "+fine+"."),"bad")}else log("🛃 "+L("Запрещённый груз проскочил мимо таможни.","The contraband slipped past customs."),"good")}
  redraw()};
 const oAr=window.arrive;if(typeof oAr==="function")window.arrive=function(){const t=SAIL?SAIL.to:null;const r=oAr.apply(this,arguments);try{if(!S.over&&t!=null&&!S.mayor&&!S.bribeOn&&!PORTS[t].pirate)window.__customsAsk(t)}catch(e){}return r};
 /* ---------- настоящий аукцион со ставками ---------- */
 window.openAuction=function(){const d=document.getElementById("dlg"),a=window.__lot&&window.__lot();if(!a){log(L("Сейчас здесь нет аукциона.","There is no auction here now."));return}S.auc=S.auc||{};
  if(S.auc[a.key]===1&&!(S.aucLive&&S.aucLive.key===a.key)){d.style.display="flex";if(d.dataset)d.dataset.kind="auction";d.innerHTML=`<div class="dbox" style="max-width:520px"><h3>🔨 ${L("Аукцион","Auction")}</h3><p>${L("Лот этого месяца уже разыгран.","This month's lot has already been sold.")}</p><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;return}
  if(!S.aucLive||S.aucLive.key!==a.key){const free=Math.max(0,ship().cap-load()),q=Math.min(a.q,free);const npcs=[0,1,2].map(()=>({name:L("Купец ","Merchant ")+rname().split(" ")[1],max:Math.round(GOODS[a.j][1]*rnd(.95,1.7))}));S.aucLive={key:a.key,j:a.j,q,total:a.q,cur:a.res,leader:null,npcs,round:0};
   if(Math.random()<.5){const n=npcs[Math.floor(Math.random()*3)];if(n.max>=Math.ceil(a.res*1.05)){S.aucLive.cur=Math.ceil(a.res*1.05);S.aucLive.leader=n.name}}}
  const A=S.aucLive;d.style.display="flex";if(d.dataset)d.dataset.kind="auction";
  const nextBid=p=>A.leader===null&&A.round===0?A.cur:Math.ceil(A.cur*(1+p));
  const btn=p=>{const nb=nextBid(p),tot=nb*A.q,ok=SET.god||S.gold>=tot;return `<button ${ok&&A.q>0?"":"disabled"} onclick="auctionRaise(${p})">+${Math.round(p*100)}% → ${nb} (${L("всего","total")} ${tot})</button>`};
  d.innerHTML=`<div class="dbox" style="max-width:600px"><h3>🔨 ${L("Аукцион","Auction")}: ${GOODS[A.j][0]}</h3><div class="hint">${L("Лот: "+A.total+" ед.; в ваш трюм поместится "+A.q+". Торг идёт за единицу товара. Побеждает последняя ставка, если соперники не ответят.","Lot: "+A.total+" units; "+A.q+" fit in your hold. Bidding is per unit. The last bid wins if rivals do not answer.")}</div><table><tr><td>${L("Текущая цена за ед.","Current price per unit")}</td><td><b>${A.cur}</b> (${L("рыночная","market")} ${Math.round(priceOf(S.port,A.j))})</td></tr><tr><td>${L("Лидирует","Leader")}</td><td>${A.leader===null?L("никто","nobody"):A.leader==="you"?L("<b class=good>вы</b>","<b class=good>you</b>"):A.leader}</td></tr><tr><td>${L("Участники","Bidders")}</td><td>${A.npcs.map(n=>n.name).join(", ")}</td></tr><tr><td>${L("Ваше золото","Your gold")}</td><td>${Math.round(S.gold)}</td></tr></table><div class="srow">${btn(.05)}${btn(.1)}${btn(.25)}</div><div class="srow"><button onclick="auctionPass()">${L("Выйти из торгов","Leave the auction")}</button></div></div>`};
 function aucEnd(winner){const A=S.aucLive;S.auc[A.key]=1;S.aucLive=null;if(winner==="you"){const tot=A.cur*A.q;if(!SET.god)S.gold-=tot;const c0=S.cargo[A.j];S.paid[A.j]=(S.paid[A.j]*c0+tot)/(c0+A.q);S.cargo[A.j]+=A.q;log("🔨 "+L("Аукцион выигран: "+A.q+" ед. «"+GOODS[A.j][0]+"» по "+A.cur+" (всего "+tot+").","Auction won: "+A.q+" “"+GOODS[A.j][0]+"” at "+A.cur+" (total "+tot+")."),"good");try{sfx.coin()}catch(e){}}else log("🔨 "+L("Лот «"+GOODS[A.j][0]+"» ушёл к: "+(winner||"никому")+" по "+A.cur+".","The lot of “"+GOODS[A.j][0]+"” went to "+(winner||"nobody")+" at "+A.cur+"."),"bad");closeDlg();redraw()}
 window.auctionRaise=function(p){const A=S.aucLive;if(!A)return;const nb=A.leader===null&&A.round===0?A.cur:Math.ceil(A.cur*(1+p));if(!SET.god&&S.gold<nb*A.q){log(L("Не хватает золота.","Not enough gold."),"bad");return}A.cur=nb;A.leader="you";A.round++;
  const order=A.npcs.slice().sort(()=>Math.random()-.5);let raised=false;for(const n of order){const bid=Math.ceil(A.cur*(1+rnd(.05,.12)));if(bid<=n.max&&Math.random()<.8){A.cur=bid;A.leader=n.name;raised=true;break}}
  if(!raised){aucEnd("you");return}openAuction()};
 window.auctionPass=function(){const A=S.aucLive;if(!A){closeDlg();return}aucEnd(A.leader&&A.leader!=="you"?A.leader:null)};
 /* ---------- просители к мэру ---------- */
 const oDT2=window.dayTick;if(typeof oDT2==="function")window.dayTick=function(){const r=oDT2.apply(this,arguments);try{if(S&&S.hero&&S.mayor&&S.mayor.port!=null){S.pet=(S.pet||[]).filter(p=>p.until>S.day);if(dateOf(S.day).d===1&&S.pet.length<3&&Math.random()<.6){const i=S.mayor.port,lic=window.__lic;const kind=Math.random()<.7?"biz":"bank";if(lic&&!((kind==="biz"&&lic.hasBiz(i)&&false))){const nm=L("Торговый дом ","Trading House ")+rname().split(" ")[1];const price=Math.round(lic.cost(kind,i)*1.25);S.pet.push({id:(S.pid2=(S.pid2||0)+1),name:nm,kind,price,until:S.day+45});log("📨 "+L("К вам, мэру, пришёл просить лицензию "+(kind==="biz"?"на предприятия":"на банк")+": "+nm+" (предлагает "+price+"). Решение — во вкладке «Мэрия».","A petitioner has come to you, the mayor, for a "+(kind==="biz"?"business":"bank")+" licence: "+nm+" (offers "+price+"). Decide in the City hall tab."),"good")}}}}catch(e){}return r};
 window.petGrant=function(id){const k=(S.pet||[]).findIndex(p=>p.id===id);if(k<0||!S.mayor)return;const p=S.pet.splice(k,1)[0];S.mayor.treasury=(S.mayor.treasury||0)+p.price;PORTS[S.mayor.port].wealth=Math.min(99,PORTS[S.mayor.port].wealth+1);log("📜 "+L(p.name+" получил лицензию, в казну города "+p.price+". Город богатеет.",p.name+" got the licence; "+p.price+" to the city treasury. The city prospers."),"good");redraw()};
 window.petRefuse=function(id){const k=(S.pet||[]).findIndex(p=>p.id===id);if(k<0)return;const p=S.pet.splice(k,1)[0];log("📜 "+L("Вы отказали дому «"+p.name+"».","You refused “"+p.name+"”."));redraw()};
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{if(S.mayor&&S.mayor.port===S.port&&(S.pet||[]).length){h+=`<h3>📨 ${L("Просители","Petitioners")}</h3><table><tr><th>${L("Компания","Company")}</th><th>${L("Лицензия","Licence")}</th><th>${L("Предлагает","Offers")}</th><th></th></tr>`+S.pet.map(p=>`<tr><td>${p.name}</td><td>${p.kind==="biz"?L("предприятия","enterprises"):L("банк","bank")}</td><td>${p.price}</td><td><button class="go" onclick="petGrant(${p.id})">${L("Выдать","Grant")}</button><button onclick="petRefuse(${p.id})">${L("Отказать","Refuse")}</button></td></tr>`).join("")+`</table>`}}catch(e){}return h};
 /* ---------- читы отключают достижения ---------- */
 const oAC=window.applyCheat;if(typeof oAC==="function")window.applyCheat=function(){const el=document.getElementById("cheat"),v=((el&&el.value)||"").trim().toLowerCase();const snap=S&&S.ach?Object.assign({},S.ach):null;const r=oAC.apply(this,arguments);try{if(S&&S.hero&&["деньги","money","товар","goods","бог","god"].includes(v)){S.cheated=true;if(snap)S.ach=snap}}catch(e){}return r};
})();

/* ===== БАНК = УСЛУГА КОМПАНИИ ПО ЛИЦЕНЗИИ ИЗ МЭРИИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 function sync(){if(!S||!S.hero||!S.co||!window.__lic)return;S.banks=S.banks||{};for(const k in S.offices){const i=+k;if(!S.banks[i]&&window.__lic.hasBank(i)){S.banks[i]={since:S.day};log("🏦 "+L("Компания оказывает банковские услуги в городе "+PORTS[i].n+": доход идёт в казну.","The company now provides banking in "+PORTS[i].n+": income goes to the treasury."),"good")}}}
 const oBL=window.buyLicense;if(typeof oBL==="function")window.buyLicense=function(kind){if(kind==="bank"&&(!S.co||!S.offices[S.port])){log("🏦 "+L("Банковские услуги оказывает компания: нужны ваша компания и офис в этом городе.","Banking is provided by the company: you need your company and an office in this city."),"bad");return}const r=oBL.apply(this,arguments);try{sync()}catch(e){}return r};
 window.buildBank=function(){try{sync()}catch(e){}redraw()};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.co&&dateOf(S.day).d===1)sync()}catch(e){}return r};
 const oIS=window.tabCo;
})();

/* ===== ЧЁРНЫЙ РЫНОК, ТАМОЖНЯ НА ЖАЛОВАНЬЕ, КОНТРАБАНДНЫЕ КОРАБЛИ КОМПАНИИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const dK=()=>[.7,1,1.4][S.diff==null?1:S.diff];
 const NG=[["opium","Опиум",260,1700],["banned","Запрещённые книги",90],["poison","Яд и зелья",200],["stolen","Краденое",100],["fake","Фальшивые монеты",150],["relic","Древности и реликвии",320],["charts","Секретные карты",140]];
 NG.forEach(([k,n,p,y])=>{if(G[k]===undefined){G[k]=GOODS.length;GOODS.push(y?[n,p,y]:[n,p])}});
 const pir=PORTS.filter(p=>p.pirate&&!p.off).map(p=>p.n);
 const gg=(k,m,s)=>{if(!GEO[k])GEO[k]={m,s:s.concat(pir)}};
 gg("opium",["Патна","Хугли","Калькутта","Дакка"],["Агра","Сурат","Бантам","Манила","Гуанчжоу"]);
 gg("banned",["Амстердам","Базель","Лейпциг","Нюрнберг"],["Лондон","Кёльн","Франкфурт","Гамбург"]);
 gg("poison",["Венеция","Неаполь","Генуя"],["Марсель","Севилья","Алжир"]);
 gg("stolen",pir.slice(),["Лондон","Амстердам","Марсель","Венеция","Гавана","Алжир"]);
 gg("fake",["Венеция","Гамбург","Лондон"],["Амстердам","Генуя","Марсель","Лейпциг"]);
 gg("relic",["Каир","Александрия","Асуан","Константинополь","Багдад"],["Смирна","Бейрут","Дамаск","Неаполь","Алеппо"]);
 gg("charts",["Амстердам","Лиссабон","Севилья"],["Лондон","Копенгаген","Марсель","Генуя"]);
 const BLACK=[G.opium,G.banned,G.poison,G.stolen,G.fake,G.relic,G.charts];window.__BLK=BLACK;
 try{if(typeof S!=="undefined"&&S&&S.cargo&&typeof padData==="function")padData()}catch(e){}
 const WARC=[G.arms,G.powder,G.ammo,G.armor,G.warplane],MONO=[G.clove,G.nutmeg,G.cinn];
 const strict=()=>S.strictCust!==false;
 const restricted=(N,h,all)=>{const y=curY(),res=[];if(!N||N==="PI"||!h||N===h)return res;if(warBetween(h,N))WARC.concat(strict()||all?[G.saltpeter,G.iron,G.horse]:[]).forEach(j=>res.push(j));if((N==="NL"||N==="PT")&&y<1800)MONO.forEach(j=>res.push(j));
  if(strict()||all){if(N==="ES"){res.push(G.tobacco,G.silver,G.gold)}if(N==="FR"){res.push(G.salt);if(y>=1674)res.push(G.tobacco)}if(N==="EN"&&y>=1660&&y<=1785)res.push(G.tea,G.cognac);if(N==="PT"&&y>=1700)res.push(G.gold);if(N==="RU")res.push(G.fur);if(N==="JP")res.push(G.silver,G.copper,G.arms,G.powder);if(N==="CN")res.push(G.arms,G.powder)}
  return [...new Set(res)].filter(j=>goodOn(j))};
 window.__restricted=restricted;
 window.__contraList=function(t){const P=PORTS[t],N=P.nat,h=pNat(),res=[];if(P.pirate)return res;BLACK.forEach(j=>{if((S.cargo[j]||0)>0)res.push(j)});restricted(N,h).forEach(j=>{if((S.cargo[j]||0)>0&&!res.includes(j))res.push(j)});return res};
 /* ---------- таможня на жалованье ---------- */
 const payFee=t=>Math.round((250+PORTS[t].wealth*6)*K());window.__payFee=payFee;
 function takeMoney(f){if(SET.god)return true;if(S.gold>=f){S.gold-=f;return true}if(S.co&&S.co.gold>=f){S.co.gold-=f;return true}return false}
 window.payrollOn=function(t){S.pay=S.pay||{};if(S.pay[t])return;const f=payFee(t);if(!takeMoney(f)){log(L("Не хватает золота на жалованье таможне.","Not enough gold for the customs payroll."),"bad");return}S.pay[t]={since:S.day};log("🧾 "+L("Таможня порта "+PORTS[t].n+" на вашем жалованье: "+f+" в месяц. Чиновники закрывают глаза.","The customs of "+PORTS[t].n+" are on your payroll: "+f+" a month. The officials look away."),"good");redraw()};
 window.payrollOff=function(t){if(S.pay&&S.pay[t]){delete S.pay[t];log("🧾 "+L("Жалованье таможне "+PORTS[t].n+" прекращено.","Customs payroll in "+PORTS[t].n+" ended."));redraw()}};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.pay&&dateOf(S.day).d===1)Object.keys(S.pay).forEach(k=>{const t=+k,f=payFee(t);if(takeMoney(f))log("🧾 "+L("Жалованье таможне "+PORTS[t].n+": −"+f,"Customs payroll in "+PORTS[t].n+": −"+f));else{delete S.pay[k];log("🧾 "+L("Не хватило денег на жалованье: таможня "+PORTS[t].n+" вас больше не покрывает.","No money for the payroll: the customs of "+PORTS[t].n+" no longer cover you."),"bad")}})}catch(e){}return r};
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{const i=S.port,P=PORTS[i];if(!P.pirate&&!(S.mayor&&S.mayor.port===i)){const on=S.pay&&S.pay[i];h+=`<h3>🛃 ${L("Таможня","Customs")}</h3><div class="hint">${L("Взятки остаются, но можно посадить таможню на постоянное жалованье: пока вы платите каждый месяц, чиновники не досматривают ваш груз, а облавы на чёрном рынке бывают в пять раз реже.","Bribes remain, but you can put the customs on permanent salary: while you pay every month, officials do not search your cargo and black-market raids are five times rarer.")}</div>`+(on?`<div class="srow good">✔ ${L("На жалованье","On payroll")}: ${payFee(i)}/${L("мес","mo")} <button onclick="payrollOff(${i})">${L("Прекратить","Stop")}</button></div>`:`<div class="srow">${L("Жалованье","Salary")}: <b>${payFee(i)}</b>/${L("мес","mo")} <button class="go" onclick="payrollOn(${i})">${L("Посадить на жалованье","Put on payroll")}</button></div>`)}}catch(e){}return h};
 /* ---------- чёрный рынок ---------- */
 const bmUnit=(i,j)=>Math.round(priceOf(i,j)*1.3*buyMul());
 function raid(){const i=S.port,P=PORTS[i],rp=window.__rep;const rep=(rp&&rp.of(P.nat))||0;let ch=.07*dK()*(1-rep/250);if(S.pay&&S.pay[i])ch*=.2;if(Math.random()<ch){let val=0;BLACK.forEach(j=>{val+=(S.cargo[j]||0)*GOODS[j][1];S.cargo[j]=0});const fine=Math.round(val*.2+100*K());if(!SET.god)S.gold=Math.max(0,S.gold-fine);rp&&rp.add(P.nat,-6);log("🚨 "+L("Облава на чёрном рынке! Запрещённый груз изъят (на "+Math.round(val)+"), штраф "+fine+".","A raid on the black market! Contraband seized (worth "+Math.round(val)+"), fine "+fine+"."),"bad")}}
 window.bmBuy=function(j,n){if(busy()||S.mayor)return;const i=S.port,k=ECON[i][j];let c=0,cost=0;const c0=S.cargo[j];while(c<n&&load()<ship().cap&&k.s>6*SC){const p=bmUnit(i,j);if(S.gold<p&&!SET.god)break;if(!SET.god)S.gold-=p;cost+=p;k.s-=UNITS();S.cargo[j]++;c++}
  if(c){S.paid[j]=(S.paid[j]*c0+cost)/(c0+c);try{sfx.coin()}catch(e){}log("🕶 "+L("Чёрный рынок: куплено "+c+" ед. «"+GOODS[j][0]+"» за "+cost+".","Black market: bought "+c+" “"+GOODS[j][0]+"” for "+cost+"."));raid()}else log(L("Не купить: нет товара, золота или места.","Cannot buy: no goods, gold or room."),"bad");redraw()};
 window.bmSell=function(j,n){if(busy()||S.mayor)return;n=Math.min(n,S.cargo[j]||0);if(n<=0)return;const r=sellUnits(S.port,j,n,false,1.15*sellMul());S.gold+=r.net;S.cargo[j]-=n;try{sfx.coin()}catch(e){}log("🕶 "+L("Чёрный рынок: продано "+n+" ед. «"+GOODS[j][0]+"» за "+r.net+".","Black market: sold "+n+" “"+GOODS[j][0]+"” for "+r.net+"."));raid();redraw()};
 function bmBlock(){const i=S.port,P=PORTS[i];if(P.pirate||S.mayor||P.wealth<15)return `<div class="hint">🕶 ${P.pirate?L("В пиратском порту запрещённые товары продаются на обычном рынке.","In a pirate port contraband is sold on the ordinary market."):""}</div>`;
  const rows=BLACK.filter(j=>goodOn(j)&&!ECON[i][j].off).map(j=>{const k=ECON[i][j],c=S.cargo[j]||0;return `<tr><td>${GOODS[j][0]}</td><td>${bmUnit(i,j)}</td><td>${Math.round(priceOf(i,j)*.94*1.15*sellMul())}</td><td>${Math.round(qOf(k))}</td><td>${c}</td><td><button onclick="bmBuy(${j},10)">+10</button><button onclick="bmBuy(${j},999)">${L("макс","max")}</button> <button onclick="bmSell(${j},10)">−10</button><button onclick="bmSell(${j},999)">${L("все","all")}</button></td></tr>`}).join("");
  return `<h3>🕶 ${L("Чёрный рынок","Black market")}</h3><div class="hint">${L("Опиум, запрещённые книги и яды продаются здесь тайно: покупка на 30% дороже, продажа на 15% лучше. Каждая сделка рискует облавой (штраф и конфискация); с таможней на жалованье риск в пять раз меньше. В пиратских портах эти товары идут по обычному рынку.","Opium, banned books and poisons are traded here secretly: buying costs 30% more, selling pays 15% better. Each deal risks a raid (fine and seizure); with the customs on payroll the risk is five times lower. In pirate ports these goods go through the ordinary market.")}</div><table><tr><th>${L("Товар","Good")}</th><th>${L("Купить","Buy")}</th><th>${L("Продать","Sell")}</th><th>${L("В порту","In port")}</th><th>${L("Трюм","Hold")}</th><th></th></tr>${rows}</table>`}
 window.__bmBlock=bmBlock;window.__bmAvail=()=>{const P=PORTS[S.port];return !P.pirate&&!S.mayor&&P.wealth>=15};
 /* ---------- корабли компании: только запрещённые грузы ---------- */
 const SMUG=BLACK.concat(WARC,MONO);const smugGoods=D=>{const s=new Set(BLACK);restricted(PORTS[D].nat,pNat(),true).forEach(j=>s.add(j));return [...s]};
 window.toggleSmug=function(){if(!S.co)return;S.co.smug=!S.co.smug;log("🏴 "+(S.co.smug?L("Корабли компании теперь возят только запрещённые грузы.","Company ships now carry only contraband."):L("Корабли компании вернулись к обычной торговле.","Company ships are back to ordinary trade.")),"co");redraw()};
 function smugPlan(sh){const co=S.co,P=sh.at,m=curMonth();if(portIced(P,m))return false;const free=sh.cap-csLoad(sh);if(free<=0)return false;let best=null;
  const cands=SEAN.filter(i=>i!==P).sort((a,b)=>dist(P,a)-dist(P,b)).slice(0,10);
  for(const D of cands){const r=route(P,D),days=r.len/csSpeed(sh),eta=dateOf(S.day+Math.ceil(days));if(portIced(D,eta.m))continue;if(r.pts.some(p=>latOf(p.y)>68&&lonOf(p.x)>60)&&![7,8,9].includes(m))continue;
   for(const j of smugGoods(D)){if(!goodOn(j))continue;const kP=ECON[P][j],kD=ECON[D][j];if(!kP||!kD||kP.off||kD.off||kP.s<20*SC)continue;
    const isB=BLACK.includes(j),pp=(PORTS[P].pirate||!isB)?1:1.3,bp=priceOf(P,j)*pp*1.08,sp=priceOf(D,j)*.94*(PORTS[D].pirate?1.3:(isB?1.15:1.35)*.88);if(sp<bp*1.2)continue;
    const q=Math.min(free,Math.floor(co.gold*.5/bp),Math.floor((kP.s-8*SC)/UNITS()*.4));if(q<3)continue;const sc=(sp-bp)*q/(days+6);if(!best||sc>best.sc)best={D,j,q,sc,pp}}}
  if(!best)return false;const k=ECON[P][best.j];let q=0,cost=0;while(q<best.q&&k.s>8*SC){const p=Math.round(priceOf(P,best.j)*best.pp);if(co.gold<p)break;co.gold-=p;cost+=p;k.s-=UNITS();q++}
  if(!q)return false;const c=sh.cargo[best.j];c.cost=(c.cost*c.q+cost)/(c.q+q);c.expect=Math.round(priceOf(best.D,best.j)*(PORTS[best.D].pirate?1.2:1));c.q+=q;csGo(sh,best.D);
  log("🏴 "+L("Судно «"+sh.name+"» тайно везёт "+q+" ед. «"+GOODS[best.j][0]+"» из "+PORTS[P].n+" в "+PORTS[best.D].n+".","Ship “"+sh.name+"” secretly carries "+q+" “"+GOODS[best.j][0]+"” from "+PORTS[P].n+" to "+PORTS[best.D].n+"."),"co");return true}
 const oCP=window.csPlan;if(typeof oCP==="function")window.csPlan=function(sh){if(S.co&&sh.smug&&sh.divert==null){try{if(smugPlan(sh))return}catch(e){}sh.state="wait";sh.wait=4;return}return oCP.apply(this,arguments)};
 const oCA=window.csArrive;let CA_SKIP=false;
 const shipList=(sh,P)=>{const N=P.nat,h=pNat(),res=[];if(P.pirate)return res;const add=j=>{const c=sh.cargo[j];if(c&&c.q>0&&!res.includes(j))res.push(j)};BLACK.forEach(add);restricted(N,h).forEach(add);return res};
 const shipVal=(sh,list)=>Math.round(list.reduce((a,j)=>a+sh.cargo[j].q*GOODS[j][1],0));
 const cinfo=(sh,P,list)=>{const val=shipVal(sh,list),rep=(window.__rep&&window.__rep.of(P.nat))||0;return{val,fee:Math.max(10,Math.round(val*.05*(1-rep/300))),chance:Math.round(30*(1-rep/250)*dK()),rep}};
 function seize(sh,P,list,info,why){list.forEach(j=>{sh.cargo[j].q=0});const fine=Math.round(info.val*.2);S.co.gold=Math.max(0,S.co.gold-fine);if(window.__rep)window.__rep.add(P.nat,-4);log("🛃 "+L("Судно «"+sh.name+"» задержано в "+P.n+": запрещённый груз конфискован (на "+info.val+"), штраф "+fine+".","Ship “"+sh.name+"” was stopped in "+P.n+": contraband confiscated (worth "+info.val+"), fine "+fine+"."),"bad")}
 function release(sh){sh.cust=null;sh.wait=0;sh.state="dock";CA_SKIP=true;try{oCA.call(window,sh)}finally{CA_SKIP=false}if(sh.state==="dock"){sh.state="wait";sh.wait=2}}
 function nextCust(){const d=document.getElementById("dlg");if(!S||!S.co||!S.custQ||!S.custQ.length)return;if(d&&d.style.display==="flex")return;if(typeof ENC!=="undefined"&&ENC)return;
  const sh=S.co.ships.find(x=>x.id===S.custQ[0]);if(!sh||!sh.cust){S.custQ.shift();return nextCust()}const P=PORTS[sh.at],list=shipList(sh,P);if(!list.length){S.custQ.shift();release(sh);return nextCust()}const info=cinfo(sh,P,list);
  d.style.display="flex";if(d.dataset)d.dataset.kind="shipcust";
  d.innerHTML=`<div class="dbox" style="max-width:580px"><h3>🛃 ${L("Таможня","Customs")}: ${P.n}</h3><p>${L("Судно компании «"+sh.name+"» (капитан "+sh.captain.name+") пришло в порт с запрещённым грузом на "+info.val+": "+list.map(j=>GOODS[j][0]+" "+sh.cargo[j].q).join(", ")+". Таможенники присматриваются к трюму.","The company ship “"+sh.name+"” (captain "+sh.captain.name+") reached port carrying contraband worth "+info.val+": "+list.map(j=>GOODS[j][0]+" "+sh.cargo[j].q).join(", ")+". Customs men are eyeing the hold.")}</p>
  <div class="srow"><button class="go" onclick="shipCustoms(${sh.id},'bribe')">💰 ${L("Дать взятку","Offer a bribe")} (${info.fee})</button></div>
  <div class="srow"><button onclick="shipCustoms(${sh.id},'pay')">🧾 ${L("Посадить таможню на жалованье","Put the customs on payroll")} (${payFee(sh.at)}/${L("мес","mo")})</button></div>
  <div class="srow"><button onclick="shipCustoms(${sh.id},'risk')">🎲 ${L("Рискнуть: шанс досмотра","Take the risk: search chance")} ${info.chance}%</button></div>
  <div class="srow"><button onclick="shipCustoms(${sh.id},'dump')">🌊 ${L("Выбросить груз за борт","Throw the cargo overboard")}</button></div></div>`}
 window.shipCustoms=function(id,a){const sh=S.co&&S.co.ships.find(x=>x.id===id);closeDlg();if(!sh||!sh.cust){nextCust();return}const P=PORTS[sh.at],list=shipList(sh,P),info=cinfo(sh,P,list),rp=window.__rep;S.custQ=(S.custQ||[]).filter(x=>x!==id);
  if(a==="bribe"){if(takeMoney(info.fee)){if(Math.random()<.9){rp&&rp.add(P.nat,-2);log("🛃 "+L("Взятка принята: судно «"+sh.name+"» прошло без досмотра ("+info.fee+").","Bribe accepted: ship “"+sh.name+"” passed unsearched ("+info.fee+")."),"good")}else seize(sh,P,list,info)}else{log(L("В казне не хватает денег на взятку.","Not enough money for the bribe."),"bad");seize(sh,P,list,info)}}
  else if(a==="pay"){payrollOn(sh.at);if(!(S.pay&&S.pay[sh.at]))seize(sh,P,list,info)}
  else if(a==="dump"){list.forEach(j=>{sh.cargo[j].q=0});log("🌊 "+L("Груз судна «"+sh.name+"» выброшен за борт.","The cargo of ship “"+sh.name+"” was thrown overboard."))}
  else{if(Math.random()*100<info.chance)seize(sh,P,list,info);else log("🛃 "+L("Судно «"+sh.name+"» проскочило мимо таможни.","Ship “"+sh.name+"” slipped past customs."),"good")}
  release(sh);nextCust();redraw()};
 if(typeof oCA==="function")window.csArrive=function(sh){if(CA_SKIP)return oCA.apply(this,arguments);try{const P=PORTS[sh.at],list=shipList(sh,P);if(list.length){if(S.pay&&S.pay[sh.at]){log("🛃 "+L("Таможенники "+P.n+" на жалованье закрыли глаза на судно «"+sh.name+"».","The customs men of "+P.n+" on your payroll ignored ship “"+sh.name+"”."),"good")}
   else if(S.bribeOn){const info=cinfo(sh,P,list);if(takeMoney(info.fee)){log("🛃 "+L("Автоматическая взятка за судно «"+sh.name+"»: "+info.fee+".","Automatic bribe for ship “"+sh.name+"”: "+info.fee+"."),"good")}else seize(sh,P,list,info)}
   else{sh.cust=true;sh.state="wait";sh.wait=1e9;S.custQ=S.custQ||[];if(!S.custQ.includes(sh.id))S.custQ.push(sh.id);nextCust();return}}}catch(e){}return oCA.apply(this,arguments)};
 const oDTc=window.dayTick;if(typeof oDTc==="function")window.dayTick=function(){const r=oDTc.apply(this,arguments);try{if(S&&S.custQ&&S.custQ.length)nextCust()}catch(e){}return r};
 const oTC=window.tabCo;if(typeof oTC==="function")window.tabCo=function(){const h=oTC.apply(this,arguments);try{if(false)return `<div class="srow">🏴 <button class="${S.co.smug?"go":""}" onclick="toggleSmug()">${S.co.smug?L("Корабли возят ТОЛЬКО запрещённые грузы: ВКЛ","Ships carry ONLY contraband: ON"):L("Корабли возят ТОЛЬКО запрещённые грузы: ВЫКЛ","Ships carry ONLY contraband: OFF")}</button><span class="hint">${L("Опиум, книги, яды, оружие, порох, редкие пряности. Таможни бывают строги: со взятками и жалованьем риск меньше.","Opium, books, poisons, arms, powder, rare spices. Customs can be strict: bribes and payroll lower the risk.")}</span></div>`+h}catch(e){}return h};
})();

/* ===== ЧЁРНЫЙ РЫНОК И ПОЧТА — В ОТДЕЛЬНЫХ ОКНАХ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const open=(kind,html)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:780px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 window.openBlack=function(){let h="";try{h=window.__bmBlock?window.__bmBlock():""}catch(e){}open("black",h||`<p>${L("Здесь нет чёрного рынка.","There is no black market here.")}</p>`)};
 window.openCourier=function(){let h="";try{h=courierBlock()}catch(e){}open("courier",h||`<h3>📮 ${L("Курьерская почта","Courier mail")}</h3><p>${L("Сейчас писем для доставки нет.","No letters to deliver now.")}</p>`)};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"){if(d.dataset.kind==="black")openBlack();else if(d.dataset.kind==="courier")openCourier()}}catch(e){}return r};
})();

/* ===== ПЕРЕКЛЮЧАТЕЛЬ СТРОГИХ ЗАПРЕТОВ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const oSM=window.openShipMenu;if(typeof oSM==="function")window.openShipMenu=function(){const r=oSM.apply(this,arguments);try{const d=document.getElementById("dlg");const x=`<table><tr><td>🛃 ${L("Запреты и монополии","Bans and monopolies")}</td><td><label><input type="checkbox" ${S.strictCust===false?"":"checked"} onchange="S.strictCust=this.checked"> ${L("строгие: монополии держав (испанские серебро и табак, французская соль, английский чай, русские меха, закрытая Япония и др.) тоже считаются контрабандой","strict: state monopolies (Spanish silver and tobacco, French salt, English tea, Russian furs, closed Japan, etc.) also count as contraband")}</label></td></tr></table>`;const hs=d.innerHTML,ix=hs.lastIndexOf('<div class="srow">');d.innerHTML=ix>=0?hs.slice(0,ix)+x+hs.slice(ix):hs+x}catch(e){}return r};
})();

/* ===== БАНК: МИРОВЫЕ БАНКИ И МОЙ БАНК, БИРЖА; СТРАХОВАНИЕ ПО ЛИЦЕНЗИИ; ОКНА ПРОИЗВОДСТВА И СТРАХОВАНИЯ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const open=(kind,html)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:900px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 /* ---------- лицензия на страхование ---------- */
 const lic=()=>{S.lic=S.lic||{biz:{},bank:{}};S.lic.ins=S.lic.ins||{};return S.lic.ins};
 window.__hasIns=()=>{try{if(!S||!S.co)return false;const l=lic();return Object.keys(l).some(k=>S.offices[k])||!!(S.mayor&&S.offices[S.mayor.port])}catch(e){return false}};
 const insCost=i=>Math.round(7000*K()*(1+PORTS[i].wealth/60)/10)*10;
 window.buyInsLicense=function(){const i=S.port;if(!S.co||!S.offices[i]){log(L("Страховая лицензия выдаётся компании с офисом в этом городе.","The insurance licence is issued to a company with an office in this city."),"bad");return}if(lic()[i])return;const c=insCost(i);if(!payGold(c,i)){log(L("Не хватает золота на лицензию.","Not enough gold for the licence."),"bad");return}lic()[i]=1;log("📜 "+PORTS[i].n+": "+L("куплена лицензия на страхование судов ("+c+"). Компания страхует ваши рейсы и чужие корабли.","insurance licence bought ("+c+"). The company now insures your voyages and other ships."),"good");try{sfx.coin()}catch(e){}redraw()};
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{const i=S.port,P=PORTS[i];if(!P.pirate&&S.co&&S.offices[i]){const has=lic()[i];h+=`<h3>🛡 ${L("Страхование судов","Ship insurance")}</h3><div class="hint">${L("Страховать корабли в своей компании можно только с лицензией: взносы идут в казну, выплаты — из казны, а ваши рейсы дешевле (4% вместо 6%).","Insuring ships in your own company requires a licence: premiums go to the treasury, claims are paid from it, and your voyages cost less (4% instead of 6%).")}</div>`+(has?`<div class="srow good">✔ ${L("Лицензия есть","Licence held")}</div>`:`<div class="srow">${L("Лицензия","Licence")}: <b>${insCost(i)}</b> <button class="go" onclick="buyInsLicense()">${L("Купить лицензию","Buy licence")}</button></div>`)}}catch(e){}return h};
 /* ---------- окна: производство и страхование ---------- */
 window.openBiz=function(){let h="";try{h=window.__bizSection?window.__bizSection():""}catch(e){}open("biz",`<h3>🏭 ${L("Производство","Production")}</h3>`+h)};
 function insPanel(){if(!S.co)return `<div class="hint">${L("Страхование — дело компании: сначала основайте компанию.","Insurance is a company business: found a company first.")}</div>`;
  const has=window.__hasIns(),i2=S.ins2||{prem:0,claims:0,net:0,months:0};let h=`<h3>🛡 ${L("Страхование судов","Ship insurance")}</h3><div class="hint">${L("Ваша компания страхует ваши рейсы и чужие корабли в портах с вашими офисами: взносы и выплаты идут каждый день. Страховое дело возможно только после покупки лицензии в мэрии.","Your company insures your voyages and other ships in ports where you have offices. The insurance business is possible only after buying a licence at the city hall.")}</div>`;
  if(!has)return h+`<div class="debt"><b>📜 ${L("Нужна лицензия на страхование","An insurance licence is required")}</b><div class="srow">${L("Лицензию выдаёт мэрия города с вашим офисом.","The licence is issued by the city hall of a city with your office.")} ${S.offices[S.port]?`${L("Цена здесь","Price here")}: <b>${insCost(S.port)}</b>`:""} <button class="go" onclick="closeDlg();WIN.tab='hall';renderWin()">${L("В мэрию","To the city hall")}</button></div></div><div class="hint">${L("Пока лицензии нет, ваши рейсы страхует сторонний страховщик за 6% (меню корабля).","Until you have the licence, an outside insurer covers your voyages for 6% (ship menu).")}</div>`;
  const nb=Object.keys(lic()).filter(k=>S.offices[k]).map(k=>PORTS[k].n).join(", ");
  return h+`<div class="srow good">✔ ${L("Лицензия: "+(nb||"мэр"),"Licence: "+(nb||"mayor"))}</div><div class="srow"><label><input type="checkbox" ${S.insOn?"checked":""} onchange="S.insOn=this.checked;if(this.checked)S.insProv='own'"> ${L("страховать мои рейсы в моей компании (взнос каждый день пути за груз на борту)","insure my voyages in my company (a premium every day at sea for the cargo aboard)")}</label></div><div class="srow"><label><input type="checkbox" ${S.insNpc===false?"":"checked"} onchange="S.insNpc=this.checked"> ${L("принимать на страхование чужие корабли","insure other ships")}</label></div><table><tr><td>${L("Взносов получено","Premiums received")}</td><td>${Math.round(i2.prem)}</td></tr><tr><td>${L("Выплачено по убыткам","Claims paid")}</td><td>${Math.round(i2.claims)}</td></tr><tr><td>${L("Итог страхового дела","Insurance result")}</td><td class="${i2.net>=0?"good":"bad"}">${Math.round(i2.net)}</td></tr><tr><td>${L("Казна компании","Company treasury")}</td><td>${Math.round(S.co.gold)}</td></tr>${S.ins?`<tr><td>${L("Текущий рейс застрахован на","Current voyage insured for")}</td><td>${S.ins.value} · ${L("взносов уплачено","premiums paid")} ${Math.round(S.ins.premium||0)}</td></tr>`:""}</table>`}
 window.openInsurance=function(){open("ins",insPanel())};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"){if(d.dataset.kind==="biz")openBiz();else if(d.dataset.kind==="ins")openInsurance()}}catch(e){}return r};
 /* ---------- банк: мировые банки / мой банк ---------- */
 const loans=()=>{S.myLoans=S.myLoans||[];return S.myLoans};
 window.myLend=function(amt){const i=S.port;if(!S.co||!S.banks||!S.banks[i]){log(L("Кредитовать купцов можно там, где компания оказывает банковские услуги.","You can lend to merchants where the company provides banking."),"bad");return}if(loans().filter(x=>x.city===i).length>=3){log(L("В этом городе уже выдано три кредита.","Three loans are already out in this city."),"bad");return}amt=Math.round(amt*K());if(S.co.gold<amt){log(L("В казне компании не хватает денег.","Not enough in the company treasury."),"bad");return}
  S.co.gold-=amt;const nm=rname();loans().push({id:(S.lid=(S.lid||0)+1),city:i,amt,rate:.14,due:S.day+180,who:nm});log("🏛 "+L("Банк компании выдал кредит "+amt+" купцу "+nm+" на 6 месяцев под 14%.","The company bank lent "+amt+" to merchant "+nm+" for 6 months at 14%."),"good");redraw()};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.co&&S.myLoans&&S.myLoans.length){S.myLoans=S.myLoans.filter(x=>{if(S.day<x.due)return true;const bad=Math.random()<(x.risk!=null?x.risk*(atWar(PORTS[x.city].nat)?1.6:1):(atWar(PORTS[x.city].nat)?.12:.07));if(bad){log("🏛 "+L("Купец "+x.who+" не вернул кредит "+x.amt+" ("+PORTS[x.city].n+").","Merchant "+x.who+" defaulted on a loan of "+x.amt+" ("+PORTS[x.city].n+")."),"bad")}else{const b=Math.round(x.amt*(1+x.rate));S.co.gold+=b;log("🏛 "+L("Кредит "+x.amt+" возвращён с процентами: +"+b+" в казну ("+PORTS[x.city].n+").","Loan of "+x.amt+" repaid with interest: +"+b+" to the treasury ("+PORTS[x.city].n+")."),"good")}return false})}}catch(e){}return r};
 function myBank(){const i=S.port,P=PORTS[i];let h=`<h3>🏛 ${L("Мой банк — банк вашей компании","My bank — your company's bank")}</h3><div class="hint">${L("Это совсем не мировые банки. Здесь работает ваша компания: она получает банковскую лицензию в мэрии, оказывает услуги в своих городах и зарабатывает в свою казну. Мировые банки (вклады, кредиты, векселя, биржа) — на соседней вкладке.","This is entirely separate from the world banks. Your company works here: it gets a banking licence at the city hall, provides services in its cities and earns for its own treasury. World banks (deposits, loans, bills, exchange) are in the other tab.")}</div>`;
  if(!S.co)return h+`<div class="debt">${L("Нужна торговая компания (вкладка «Компания») и офис в городе.","You need a trading company (Company tab) and an office in the city.")}</div>`;
  const own=window.__ownBlockFn?window.__ownBlockFn(i):"";h+=own;
  const bl=Object.keys(S.banks||{});if(bl.length){h+=`<h4>${L("Города, где компания оказывает банковские услуги","Cities where the company provides banking")}</h4><table><tr><th>${L("Город","City")}</th><th>${L("Доход в месяц","Monthly income")}</th></tr>`+bl.map(k=>`<tr><td>${PORTS[k].n}</td><td>~${Math.round((PORTS[k].wealth+10)*35*K())}</td></tr>`).join("")+`</table>`}
  if(S.banks&&S.banks[i]){h+=`<h4>${L("Кредитование купцов","Lending to merchants")}</h4><div class="hint">${L("Деньги берутся из казны компании: 14% за 6 месяцев, риск невозврата около 7% (в войну 12%). До трёх кредитов на город.","Money comes from the company treasury: 14% for 6 months, default risk about 7% (12% in wartime). Up to three loans per city.")}</div><div class="srow"><button onclick="myLend(500)">500</button><button onclick="myLend(2000)">2000</button><button onclick="myLend(5000)">5000</button><button onclick="myLend(20000)">20000</button> <span class="hint">${L("Казна","Treasury")}: ${Math.round(S.co.gold)}</span></div>`;
   const ls=loans().filter(x=>x.city===i);if(ls.length)h+=`<table><tr><th>${L("Заёмщик","Borrower")}</th><th>${L("Сумма","Amount")}</th><th>${L("Срок","Due")}</th></tr>`+ls.map(x=>`<tr><td>${x.who}</td><td>${x.amt}</td><td>${dateStr(x.due)}</td></tr>`).join("")+`</table>`}
  return h}
 const oTBk=window.tabBank;if(typeof oTBk==="function")window.tabBank=function(){const myOK=Object.keys(S.banks||{}).length>0||!!(window.__lic&&S.co&&S.offices[S.port]&&window.__lic.hasBank(S.port));if(!myOK)S.bankView="world";const v=S.bankView||"world";const hdr=`<div class="srow"><button class="${v==="world"?"go":""}" onclick="S.bankView='world';renderWin()">🌍 ${L("Мировые банки","World banks")}</button>${myOK?`<button class="${v==="my"?"go":""}" onclick="S.bankView='my';renderWin()">🏛 ${L("Мой банк","My bank")}</button>`:""}</div>`;
  if(v==="my")return hdr+(window.__myBank2?window.__myBank2():myBank());let h=oTBk.apply(this,arguments);
  try{h+=`<h3>📈 ${L("Биржа","Stock exchange")}</h3>`+(window.__stockSection?window.__stockSection():"")}catch(e){}
  return hdr+`<div class="hint">${L("Мировые банки: городские банки разных стран — кредит, общий вклад (снимается в любом банке), векселя и биржа.","World banks: city banks of different countries — loans, a shared deposit (withdrawable at any bank), bills and the stock exchange.")}</div>`+h};
})();

/* ===== МОЙ БАНК: КЛИЕНТЫ, ТАРИФЫ, ЗАЯВКИ, ОБСЛУЖИВАНИЕ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const mb=()=>{S.mb=S.mb||{dep:0,clients:{},sat:60,quality:1,depRate:.04,loanRate:.14,fee:.01,apps:[],promo:0,aid:0,rev:[]};return S.mb};
 const cities=()=>Object.keys(S.banks||{}).map(Number);
 const incomeBase=i=>Math.round((PORTS[i].wealth+10)*35*K());
 window.__mbIncome=function(i){const m=mb();return Math.round(incomeBase(i)*.5*(.5+m.sat/100)*(m.fee/.01)*(1+.1*(m.quality-1)))};
 const avgRep=()=>{const v=Object.values(S.rep||{});return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
 const target=()=>{const m=mb();let t=50+(m.depRate-.04)*400-(m.loanRate-.14)*300-(m.fee-.01)*500+(m.quality-1)*6+(m.promo>0?10:0)+avgRep()/10;return Math.max(5,Math.min(100,t))};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),r3=v=>Math.round(v*10000)/10000;
 window.mbSet=function(k,d){const m=mb();if(k==="dep")m.depRate=r3(clamp(m.depRate+d,0,.1));else if(k==="loan")m.loanRate=r3(clamp(m.loanRate+d,.06,.3));else if(k==="fee")m.fee=r3(clamp(m.fee+d,0,.04));redraw()};
 window.mbUpgrade=function(){const m=mb();if(m.quality>=5||!S.co)return;const c=Math.round(4000*K()*m.quality);if(S.co.gold<c){log(L("В казне не хватает денег на улучшение обслуживания.","Not enough in the treasury to improve service."),"bad");return}S.co.gold-=c;m.quality++;log("🏛 "+L("Обслуживание клиентов улучшено до уровня "+m.quality+" (−"+c+").","Customer service raised to level "+m.quality+" (−"+c+")."),"good");redraw()};
 window.mbPromo=function(){const m=mb();const c=Math.round(1500*K());if(!S.co||S.co.gold<c){log(L("В казне не хватает денег на акцию.","Not enough in the treasury for the campaign."),"bad");return}S.co.gold-=c;m.promo=3;log("🏛 "+L("Акция для клиентов банка на 3 месяца (−"+c+"): довольство выше.","Customer campaign for 3 months (−"+c+"): higher satisfaction."),"good");redraw()};
 window.mbApprove=function(id){const m=mb(),k=m.apps.findIndex(a=>a.id===id);if(k<0)return;const a=m.apps[k];if(m.loanRate>a.max){log(L("Клиент не согласен на такую ставку.","The client does not accept this rate."),"bad");return}if(S.co.gold<a.amt){log(L("В кассе не хватает денег на кредит.","Not enough cash for the loan."),"bad");return}
  S.co.gold-=a.amt;m.apps.splice(k,1);S.myLoans=S.myLoans||[];S.myLoans.push({id:(S.lid=(S.lid||0)+1),city:a.city,amt:a.amt,rate:r3(m.loanRate*a.term/12),due:S.day+a.term*30,who:a.who,risk:a.risk});log("🏛 "+L("Кредит клиенту "+a.who+": "+a.amt+" на "+a.term+" мес. под "+Math.round(m.loanRate*100)+"% годовых.","Loan to client "+a.who+": "+a.amt+" for "+a.term+" months at "+Math.round(m.loanRate*100)+"% a year."),"good");redraw()};
 window.mbDecline=function(id){const m=mb(),k=m.apps.findIndex(a=>a.id===id);if(k<0)return;m.apps.splice(k,1);m.sat=Math.max(5,m.sat-1);redraw()};
 const REV=[[80,["«Спасибо за выгодные ставки!»","“Thanks for the fair rates!”"],["«Любезные клерки и честные проценты»","“Courteous clerks and honest interest”"]],[55,["«Банк как банк: ничего особенного»","“A bank like any other”"]],[0,["«Слишком высокие ставки и пошлины»","“Rates and fees are too high”"],["«Долго ждали ответа по кредиту»","“We waited too long for a loan answer”"]]];
 function month(){const m=mb(),co=S.co;m.sat+=(target()-m.sat)*.3;m.sat=clamp(m.sat,5,100);if(m.promo>0)m.promo--;
  let inflow=0,tot=0;cities().forEach(i=>{const cmax=Math.round(PORTS[i].wealth*3.5*(1+.15*(m.quality-1))),cur=m.clients[i]||0,tg=cmax*(m.sat/100);m.clients[i]=Math.max(0,Math.round(cur+(tg-cur)*.25));tot+=m.clients[i];inflow+=m.clients[i]*Math.round(8*K()*(1+(m.depRate-.04)*10))});
  let wd=Math.round(m.dep*rnd(.02,.05)*(m.sat<50?1+(50-m.sat)/50:1));m.dep+=inflow;co.gold+=inflow;wd=Math.min(wd,m.dep);let run=false;if(wd>co.gold){wd=Math.floor(co.gold);run=true;m.sat=Math.max(5,m.sat-25);Object.keys(m.clients).forEach(k=>{m.clients[k]=Math.round(m.clients[k]*.9)});log("💬 "+L("Очередь вкладчиков у вашего банка: в кассе не хватило денег!","A queue of depositors at your bank: the cash box ran short!"),"bad")}
  co.gold-=wd;m.dep-=wd;const intr=Math.round(m.dep*m.depRate/12);let late=false;if(intr<=co.gold)co.gold-=intr;else{co.gold=0;late=true;m.sat=Math.max(5,m.sat-10)}
  m.apps=m.apps.filter(a=>a.until>S.day);cities().forEach(i=>{const pend=m.apps.filter(a=>a.city===i).length,n=Math.min(3-pend,Math.round((m.clients[i]||0)/40+rnd(0,1.2)));for(let q=0;q<n;q++){const sc=["A","B","B","C"][Math.floor(Math.random()*4)],risk={A:.03,B:.07,C:.15}[sc],max={A:.18,B:.22,C:.28}[sc],term=[3,6,12][Math.floor(Math.random()*3)];m.apps.push({id:++m.aid,city:i,who:rname(),amt:Math.round(rnd(300,3000)*K()*(1+PORTS[i].wealth/100)/10)*10,term,score:sc,risk,max,until:S.day+45})}});
  if(tot>0||m.dep>0){const rv=REV.find(r=>m.sat>=r[0]),t=rv[1+Math.floor(Math.random()*(rv.length-1))];log("🏛 "+L("Банк за месяц: клиентов "+tot+", вклады "+Math.round(m.dep)+" (+"+Math.round(inflow)+" / −"+wd+"), проценты вкладчикам −"+intr+(late?" (задержка!)":"")+", довольство "+Math.round(m.sat)+"%. Отзыв: "+t[0],"Bank this month: "+tot+" clients, deposits "+Math.round(m.dep)+" (+"+Math.round(inflow)+" / −"+wd+"), depositor interest −"+intr+(late?" (late!)":"")+", satisfaction "+Math.round(m.sat)+"%. Review: "+t[1]),late||run?"bad":"co")}}
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&S.co&&S.banks&&Object.keys(S.banks).length&&dateOf(S.day).d===1)month()}catch(e){}return r};
 const bar=v=>`<div style="background:#0006;border-radius:4px;height:10px;width:160px;display:inline-block;vertical-align:middle"><div style="width:${Math.round(clamp(v,0,100))}%;height:10px;border-radius:4px;background:${v>=70?"#6c6":v>=45?"#c9962f":"#c55"}"></div></div>`;
 const ctl=(k,lbl,val,fmt,step)=>`<tr><td>${lbl}</td><td><button onclick="mbSet('${k}',${-step})">−</button> <b>${fmt(val)}</b> <button onclick="mbSet('${k}',${step})">+</button></td></tr>`;
 window.__myBank2=function(){const i=S.port,P=PORTS[i];let h=`<h3>🏛 ${L("Мой банк — банк вашей компании","My bank — your company's bank")}</h3><div class="hint">${L("Это совсем не мировые банки. Ваш банк живёт клиентами: чем выгоднее ставки по вкладам, ниже ставки по кредитам и комиссии, лучше обслуживание, тем больше клиентов и вкладов. Вклады — ваш долг: проценты платите из казны, а чтобы зарабатывать, выдавайте клиентам кредиты.","This is entirely separate from the world banks. Your bank lives on clients: the better the deposit rates, the lower the loan rates and fees and the better the service, the more clients and deposits. Deposits are your debt: you pay interest from the treasury, and to earn you lend to clients.")}</div>`;
  if(!S.co)return h+`<div class="debt">${L("Нужна торговая компания (вкладка «Компания») и офис в городе.","You need a trading company (Company tab) and an office in the city.")}</div>`;
  h+=window.__ownBlockFn?window.__ownBlockFn(i):"";const bl=cities();if(!bl.length)return h;const m=mb(),tot=Object.values(m.clients).reduce((a,b)=>a+b,0),loans=(S.myLoans||[]),out=loans.reduce((a,x)=>a+x.amt,0);
  h+=`<h4>📊 ${L("Клиенты и деньги","Clients and money")}</h4><table><tr><td>${L("Довольство клиентов","Customer satisfaction")}</td><td>${bar(m.sat)} ${Math.round(m.sat)}% <span class="hint">(${L("цель","target")} ${Math.round(target())}%)</span></td></tr><tr><td>${L("Клиентов","Clients")}</td><td>${tot} (${bl.map(k=>PORTS[k].n+": "+(m.clients[k]||0)).join(", ")})</td></tr><tr><td>${L("Вклады клиентов","Client deposits")}</td><td>${Math.round(m.dep)} · ${L("проценты в месяц","interest a month")} −${Math.round(m.dep*m.depRate/12)}</td></tr><tr><td>${L("Выдано кредитов","Loans out")}</td><td>${out} (${loans.length})</td></tr><tr><td>${L("Касса (казна компании)","Cash box (company treasury)")}</td><td>${Math.round(S.co.gold)} · ${m.dep>0?L("покрытие вкладов","deposit cover")+" "+Math.round(S.co.gold/m.dep*100)+"%":""}</td></tr><tr><td>${L("Комиссионный доход в месяц","Fee income a month")}</td><td>~${bl.reduce((a,k)=>a+window.__mbIncome(k),0)}</td></tr></table>`;
  h+=`<h4>⚙ ${L("Тарифы для клиентов","Customer tariffs")}</h4><table>`+ctl("dep",L("Ставка по вкладам (в год)","Deposit rate (a year)"),m.depRate,v=>(v*100).toFixed(1)+"%",.005)+ctl("loan",L("Ставка по кредитам (в год)","Loan rate (a year)"),m.loanRate,v=>(v*100).toFixed(0)+"%",.01)+ctl("fee",L("Комиссия за услуги","Service fee"),m.fee,v=>(v*100).toFixed(2)+"%",.0025)+`<tr><td>${L("Обслуживание","Service level")}</td><td>${"★".repeat(m.quality)+"☆".repeat(5-m.quality)} ${m.quality<5?`<button onclick="mbUpgrade()">${L("Улучшить","Improve")} (${Math.round(4000*K()*m.quality)})</button>`:""}</td></tr><tr><td>${L("Акция для клиентов","Customer campaign")}</td><td>${m.promo>0?L("идёт ещё "+m.promo+" мес.","running "+m.promo+" more months"):`<button onclick="mbPromo()">${L("Запустить на 3 мес.","Launch for 3 months")} (${Math.round(1500*K())})</button>`}</td></tr></table>`;
  const here=m.apps.filter(a=>a.city===i),other=m.apps.filter(a=>a.city!==i);h+=`<h4>📨 ${L("Заявки клиентов на кредит","Client loan applications")}</h4>`;
  if(S.banks[i]){h+=here.length?`<table><tr><th>${L("Клиент","Client")}</th><th>${L("Сумма","Amount")}</th><th>${L("Срок","Term")}</th><th>${L("Рейтинг","Rating")}</th><th>${L("Платит до","Pays up to")}</th><th>${L("До","Until")}</th><th></th></tr>`+here.map(a=>`<tr><td>${a.who}</td><td>${a.amt}</td><td>${a.term} ${L("мес","mo")}</td><td>${a.score} (${L("риск","risk")} ${Math.round(a.risk*100)}%)</td><td>${Math.round(a.max*100)}%</td><td>${dateStr(a.until)}</td><td><button class="go" ${m.loanRate>a.max?"disabled":""} onclick="mbApprove(${a.id})">${L("Одобрить","Approve")} (${Math.round(m.loanRate*100)}%)</button><button onclick="mbDecline(${a.id})">${L("Отклонить","Decline")}</button></td></tr>`).join("")+`</table>`:`<div class="hint">${L("Новых заявок нет: они приходят раз в месяц, чем больше клиентов, тем чаще.","No new applications: they come monthly, more often with more clients.")}</div>`}
  else h+=`<div class="info">${L("Принимать клиентов можно в городах, где у компании есть банковская лицензия.","Clients are served in cities where the company holds a banking licence.")}</div>`;
  if(other.length)h+=`<div class="info">${L("Ждут в других городах","Waiting in other cities")}: ${other.map(a=>PORTS[a.city].n).filter((v,k,s)=>s.indexOf(v)===k).join(", ")}</div>`;
  if(loans.length)h+=`<h4>${L("Кредитный портфель","Loan portfolio")}</h4><table><tr><th>${L("Заёмщик","Borrower")}</th><th>${L("Город","City")}</th><th>${L("Сумма","Amount")}</th><th>${L("Срок","Due")}</th></tr>`+loans.map(x=>`<tr><td>${x.who}</td><td>${PORTS[x.city].n}</td><td>${x.amt}</td><td>${dateStr(x.due)}</td></tr>`).join("")+`</table>`;
  return h};
})();

/* ===== СТРАХОВОЕ ДЕЛО КОМПАНИИ: ВЗНОСЫ И ВЫПЛАТЫ КАЖДЫЙ ДЕНЬ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 function insDay(){const co=S.co;S.ins2=S.ins2||{prem:0,claims:0,net:0,months:0};const s=S.ins2;let base=0;for(const k in S.offices)base+=(PORTS[k].wealth+10)*5*K();base+=co.ships.length*60*K();if(base<=0)return;
  const war=atWar(pNat())?1.25:1,prem=Math.round(base/30*rnd(.9,1.1));let claims=0;if(Math.random()<.1*war)claims+=Math.round(base*rnd(.1,.31));if(Math.random()<.002)claims+=Math.round(base*rnd(1,3));
  co.gold=Math.max(0,co.gold+prem-claims);s.prem+=prem;s.claims+=claims;s.net+=prem-claims;s.mp=(s.mp||0)+prem;s.mc=(s.mc||0)+claims;if(claims>base*.2)log("🛡 "+L("Крупная страховая выплата: "+claims+" (взносы за день "+prem+").","Large insurance claim: "+claims+" (day's premiums "+prem+")."),"bad")}
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over&&S.co&&S.insNpc!==false&&window.__hasIns&&window.__hasIns())insDay()}catch(e){}return r};
})();

/* ===== ПОДТВЕРЖДЕНИЕ КУРСА, ОСТРОВА ДЛЯ ГОРОДОВ, ВЕРФЬ/МАСТЕРСКАЯ, ТАВЕРНА, КОРАБЛИ КОМПАНИИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const dlg=(kind,html,w)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:${w||820}px;width:96vw;max-height:92vh;overflow:auto">${html}</div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 const closeBtn=`<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button>`;
 /* ---------- CSS ---------- */
 try{const css=document.createElement("style");css.textContent=".dbox{max-width:96vw}.dbox table{width:100%}.dbox td,.dbox th{white-space:normal;word-break:break-word}.dbox button{max-width:100%;white-space:normal}.dbox input,.dbox select{max-width:100%}";document.head.appendChild(css)}catch(e){}
 /* ---------- 1. подтверждение смены курса ---------- */
 const oPC=window.onPortClick;
 window.__rcGo=function(i){closeDlg();S.__rc=i;try{oPC.call(window,i)}finally{S.__rc=null}};
 if(typeof oPC==="function")window.onPortClick=function(i){try{if(SAIL&&!S.over&&!S.mayor&&i!==SAIL.to&&S.__rc!==i){const cur=PORTS[SAIL.to].n,left=Math.max(0,Math.round(SAIL.back?SAIL.d:SAIL.r.len-SAIL.d));
   dlg("route",`<h3>🧭 ${L("Сменить курс?","Change course?")}</h3><p>${L("Вы идёте в порт","You are sailing to")} <b>${cur}</b> (${L("осталось около","about")} ${left} ${L("миль","miles")}). ${L("Новый курс","New course")}: <b>${PORTS[i].n}</b>.</p><div class="srow"><button class="go" onclick="__rcGo(${i})">✔ ${L("Сменить курс","Change course")}</button><button onclick="closeDlg()">✖ ${L("Остаться на курсе","Keep course")}</button></div>`,520);return}}catch(e){}return oPC.apply(this,arguments)};
 /* ---------- 2. острова и свои города ---------- */
 const SITES=[["Таматаве (Мадагаскар)",49.4,-18.15,"A"],["Диего-Суарес (Мадагаскар)",49.3,-12.3,"A"],["Тулиара (Мадагаскар)",43.7,-23.35,"A"],["Бермуды",-64.8,32.3,"Z"],["Понта-Делгада (Азоры)",-25.67,37.74,"E"],["Фуншал (Мадейра)",-16.9,32.65,"E"],["Лас-Пальмас (Канары)",-15.4,28.1,"A"],["Остров Святой Елены",-5.7,-15.95,"A"],["Остров Вознесения",-14.4,-7.95,"A"],["Маэ (Сейшелы)",55.45,-4.62,"I"],["Занзибар",39.2,-6.16,"A"],["Сокотра",53.9,12.5,"W"],["Мале (Мальдивы)",73.5,4.18,"I"],["Порт-Блэр (Андаманы)",92.75,11.68,"I"],["Хобарт (Тасмания)",147.3,-42.9,"I"],["Веллингтон",174.8,-41.3,"I"],["Гонолулу (Гавайи)",-157.9,21.3,"Z"],["Папеэте (Таити)",-149.6,-17.5,"Z"],["Сува (Фиджи)",178.4,-18.1,"I"],["Рейкьявик (Исландия)",-21.9,64.15,"N"],["Сент-Джонс (Ньюфаундленд)",-52.7,47.55,"Z"],["Нассау (Багамы)",-77.35,25.05,"Z"],["Сан-Хуан (Пуэрто-Рико)",-66.1,18.45,"Z"],["Порт-Стэнли (Фолкленды)",-57.85,-51.7,"Z"],["Корсаков (Сахалин)",142.7,46.6,"C"],["Наха (Окинава)",127.7,26.2,"C"],["Хайкоу (Хайнань)",110.3,20.05,"C"],["Паданг (Суматра)",100.35,-0.95,"I"],["Бруней (Борнео)",114.95,4.9,"I"],["Макассар (Сулавеси)",119.4,-5.15,"I"],["Порт-Морсби (Новая Гвинея)",147.15,-9.45,"I"],["Валлетта (Мальта)",14.5,35.9,"M"],["Кандия (Крит)",25.15,35.33,"M"],["Аяччо (Корсика)",8.74,41.92,"M"],["Кальяри (Сардиния)",9.1,39.2,"M"],["Нуук (Гренландия)",-51.7,64.2,"Z"]];
 for(const s of SITES){if(!PORTS.some(p=>p.site&&p.n0===s[0]))PORTS.push({n:s[0],n0:s[0],lon:s[1],lat:s[2],r:s[3],p:[],c:[],ice:[],inland:false,w0:15,nat:"PI",site:true,off:true,wealth:15,taxes:0})}
 let slots=PORTS.filter(p=>p.slot).length;while(slots<12){PORTS.push({n:"—",n0:"—",lon:0,lat:0,r:"E",p:[],c:[],ice:[],inland:false,w0:15,nat:"PI",site:true,slot:true,off:true,wealth:15,taxes:0});slots++}
 try{SNAP=PORTS.map(snapPort)}catch(e){}
 const snapSlot=i=>{try{SNAP[i]=snapPort(PORTS[i]);Object.keys(RC).forEach(q=>{if(Math.floor(q/1000)===i||q%1000===i)delete RC[q]})}catch(e){}};
 function padPorts(){try{while(ADJ.length<PORTS.length)ADJ.push([]);PORTS.forEach((p,i)=>{if(p.site&&!SEA.includes(i))SEA.push(i);if(typeof ECON!=="undefined"&&ECON&&!ECON[i])ECON[i]=GOODS.map((g,j)=>{const k=mkMarket(i,j);k.prev=priceOf(i,j);return k})})}catch(e){}}
 function applySites(){try{PORTS.forEach((p,i)=>{if(!p.site)return;const f=S&&S.founded&&S.founded[i];if(f){p.off=false;p.nat=f.nat;p.n=f.n;if(p.slot&&(p.lon!==f.lon||p.lat!==f.lat)){p.lon=f.lon;p.lat=f.lat;snapSlot(i)}p.lon=f.lon;p.lat=f.lat;p.r=f.r;p.pirate=f.nat==="PI";p.wealth=p.wealth||20}else{p.off=true;p.nat="PI";p.pirate=false;p.n=p.n0;if(p.slot){if(S&&S.pend&&S.pend.k===i){if(p.lon!==S.pend.lon||p.lat!==S.pend.lat){p.lon=S.pend.lon;p.lat=S.pend.lat;snapSlot(i)}p.r=S.pend.r;p.n=L("Новый порт","New port")}else if(p.lon||p.lat){p.lon=0;p.lat=0;snapSlot(i)}}}});if(S&&S.own)ownSync()}catch(e){}}
 padPorts();
 const oAP=window.applyPorts;if(typeof oAP==="function"){window.applyPorts=function(){padPorts();applySites();return oAP.apply(this,arguments)}}
 const oLD=window.loadData;if(typeof oLD==="function")window.loadData=function(){const r=oLD.apply(this,arguments);try{padPorts();applySites();if(typeof applyPorts==="function")applyPorts()}catch(e){}return r};
 const oDT0=window.dayTick;if(typeof oDT0==="function")window.dayTick=function(){if(typeof ECON!=="undefined"&&ECON&&ECON.length<PORTS.length)padPorts();return oDT0.apply(this,arguments)};
 try{if(typeof S!=="undefined"&&S&&S.hero){padPorts();applySites()}}catch(e){}
 /* маркеры на карте */
 const oDS=window.drawScene;if(typeof oDS==="function")window.drawScene=function(now){oDS.apply(this,arguments);try{if(!(S&&S.hero))return;const cv=document.getElementById("map"),c=cv.getContext("2d"),D=V.dpr,zr=V.s/V.min;c.setTransform(D,0,0,D,0,0);
  PORTS.forEach((p,i)=>{if(!p.site||!p.off||(p.slot&&!(S.pend&&S.pend.k===i)))return;const s=scr(p);if(s.x<-20||s.y<-20||s.x>V.W+20||s.y>V.H+20)return;const hv=i===HOVER;c.save();c.strokeStyle=hv?"#fff":"#ffe14d";c.fillStyle="rgba(255,225,77,.25)";c.lineWidth=1.6;c.setLineDash([3,3]);c.beginPath();c.arc(s.x,s.y,hv?8:5.5,0,7);c.fill();c.stroke();c.setLineDash([]);c.beginPath();c.moveTo(s.x,s.y-3);c.lineTo(s.x+3,s.y);c.lineTo(s.x,s.y+3);c.lineTo(s.x-3,s.y);c.closePath();c.fillStyle="#ffe14d";c.fill();
   if(hv||zr>=2.2){c.font="bold 11px Georgia";c.textAlign="left";c.strokeStyle="#000";c.lineWidth=3;const t="🏗 "+p.n;c.strokeText(t,s.x+9,s.y+4);c.fillStyle="#ffe14d";c.fillText(t,s.x+9,s.y+4)}c.restore()})}catch(e){}};
 const oFP=window.findPort;if(typeof oFP==="function")window.findPort=function(cx,cy){const r=oFP.apply(this,arguments);if(r>=0)return r;let best=-1,bd=14;PORTS.forEach((p,i)=>{if(!p.site||!p.off||(p.slot&&!(S.pend&&S.pend.k===i)))return;const s=scr(p),d=Math.hypot(s.x-cx,s.y-cy);if(d<bd){bd=d;best=i}});return best};
 /* вход на свободный остров */
 const oOW=window.openWin;if(typeof oOW==="function")window.openWin=function(){try{if(!SAIL&&S&&S.hero&&PORTS[S.port].site&&PORTS[S.port].off){openFound(S.port);return}}catch(e){}return oOW.apply(this,arguments)};
 const oAr=window.arrive;if(typeof oAr==="function")window.arrive=function(){const r=oAr.apply(this,arguments);try{if(!S.over&&PORTS[S.port].site&&PORTS[S.port].off){try{closeWin()}catch(e){}openFound(S.port)}}catch(e){}return r};
 /* основание */
 const startNat=()=>{const p=PORTS[S.hero.port];return p.nat0||p.nat};
 const cost0=()=>Math.round(15000*K());
 window.openFound=function(i,here){const P=PORTS[i],fl=pNat()||startNat(),fn=(typeof NATN!=="undefined"&&NATN[fl])||fl,sn=(typeof NATN!=="undefined"&&NATN[startNat()])||startNat(),c=cost0(),mq=S.marque&&S.marque.until>S.day?S.marque.nat:null;
  const nm=(P.slot?L("Новый порт","New port"):P.n0.replace(/\s*\(.*\)$/,""));const canMayor=!S.mayor,note=canMayor?"":`<div class="hint">${L("Вы уже мэр другого города: этот город станет вашим владением, мэром останетесь там.","You are already mayor of another city: this city becomes your possession and you remain mayor there.")}</div>`;
  dlg("found",`<h3>🏗 ${L("Основать город","Found a city")}: ${P.slot?L("здесь","here"):P.n}</h3><div class="info">${L("Остров свободен. Город можно построить за","The island is free. A city can be built for")} <b>${c}</b>. ${L("Деньги берутся у вас, а при нехватке — из казны компании.","The money comes from you, or from the company treasury if short.")}</div><div class="srow">${L("Название","Name")}: <input id="fcname" value="${nm}" style="width:240px"></div>${note}
  <div class="srow"><button class="go" onclick="foundCity(${i},'ruler')">👑 ${L("Стать правителем — своё государство (город станет столицей)","Become ruler — your own state (the city becomes the capital)")}</button></div>
  <div class="srow"><button onclick="foundCity(${i},'gov')">🎖 ${L("Губернатор региона от своей державы","Governor under your state")} (${fn})</button></div>
  <div class="srow"><button onclick="foundCity(${i},'mayor')">🏛 ${L("Мэр города державы","Mayor of a city of")} ${fn}</button></div>
  ${mq?`<div class="srow"><button onclick="foundCity(${i},'patent')">📜 ${L("Мэр по каперскому патенту","Mayor under the letter of marque")} (${(NATN[mq]||mq)})</button></div>`:""}
  <div class="srow"><button onclick="foundCity(${i},'faction')">🤝 ${L("Построить и передать фракции","Build and give to")} ${sn} (${L("награда","reward")} ${Math.round(c*1.3)})</button></div>
  <div class="srow"><button onclick="closeDlg()">${L("Не сейчас","Not now")}</button></div>`,640)};
 window.foundCity=function(i,kind){const P=PORTS[i];if(!P.site||!P.off)return;const el=document.getElementById("fcname"),name=((el&&el.value)||"").trim().slice(0,28)||(P.slot?L("Новый порт","New port"):P.n0.replace(/\s*\(.*\)$/,""));const c=cost0();if(!payGold(c,S.port)){log(L("Не хватает золота на основание города.","Not enough gold to found a city."),"bad");return}
  const fl=pNat()||startNat();let nat=fl,mq=S.marque&&S.marque.until>S.day?S.marque.nat:null;if(kind==="patent"&&mq)nat=mq;if(kind==="faction")nat=startNat();if(kind==="ruler")nat="YOU";
  if(kind==="ruler"){cityState();const nm=name.length>2?name:"Республика "+name;S.state=S.state||{name:nm.slice(0,40),fl:STFL[0],mother:fl&&fl!=="PI"?fl:"EN",since:S.day,form:"kingdom",cap:i};S.own=S.own||{};S.own[i]="YOU";ownCities().forEach(k=>{S.own[k]="YOU"});stateApply();try{delete FLAGU.YOU}catch(e){}if(S.ship&&!S.ship.none){S.ship.natc="YOU";S.ship.col=Object.assign({},S.ship.col,{nat:"YOU"})}}
  S.founded=S.founded||{};S.founded[i]={nat,n:name,since:S.day,lon:P.lon,lat:P.lat,r:P.r};if(S.pend&&S.pend.k===i)S.pend=null;applySites();padPorts();P.wealth=Math.max(20,P.wealth||0);P.w0=Math.max(20,P.w0||0);P.taxes=0;try{applyPorts()}catch(e){}
  ECON[i].forEach((k,j)=>{k.off=!goodOn(j)});S.offices[i]=S.offices[i]||{stock:GOODS.map(()=>({q:0,cost:0,target:0})),mgr:null,cap:Math.round(500*vol()),hq:false};
  S.own=S.own||{};
  if(kind==="faction"){S.gold+=Math.round(c*1.3);if(window.__rep)window.__rep.add(nat,25);log("🤝 "+L("Город «"+name+"» построен и передан державе «"+(NATN[nat]||nat)+"». Награда "+Math.round(c*1.3)+", репутация растёт.","The city “"+name+"” is built and given to “"+(NATN[nat]||nat)+"”. Reward "+Math.round(c*1.3)+", reputation grows."),"good")}
  else{S.own[i]=nat;ownSync();cityState();
   if(!S.mayor){S.mayor={port:i,since:S.day,treasury:0,tax:1,term:S.day+4*365,appr:55};if(kind==="gov"||kind==="ruler"){S.gov={reg:P.r,since:S.day}}}
   else if(kind==="ruler"&&!S.gov)S.gov=S.gov||{reg:P.r,since:S.day};
   const t={ruler:L("правителем","ruler"),gov:L("губернатором","governor"),mayor:L("мэром","mayor"),patent:L("мэром (по патенту)","mayor (under the patent)")}[kind];
   log("🏗 "+L("Основан город «"+name+"»! Вы стали "+t+".","The city “"+name+"” is founded! You became "+t+"."),"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:L("Основан город «"+name+"».","The city “"+name+"” was founded.")})}
  S.port=i;SAIL=null;closeDlg();try{sfx.coin()}catch(e){}redraw();try{openWin("hall")}catch(e){}};
 window.openFoundHere=function(){if(!SAIL||SAIL.r.river){log(L("Город можно основать только в море.","A city can only be founded at sea."),"bad");return}const sp=pointAt(SAIL.r,SAIL.d),lon=lonOf(sp.x),lat=latOf(sp.y);
  for(const p of PORTS){if(p.off||p.inland)continue;if(Math.hypot((p.lon-lon)*Math.cos(lat*Math.PI/180),p.lat-lat)<1.5){log(L("Слишком близко к порту "+p.n+": город здесь не построить.","Too close to the port of "+p.n+"."),"bad");return}}
  let k=S.pend?S.pend.k:PORTS.findIndex((p,i)=>p.slot&&p.off&&!(S.founded&&S.founded[i]));if(k<0){log(L("Свободных мест для новых городов больше нет.","No free spots left for new cities."),"bad");return}
  let best=null,bd=1e9;PORTS.forEach(p=>{if(p.off||p.slot)return;const d=Math.hypot((p.lon-lon)*Math.cos(lat*Math.PI/180),p.lat-lat);if(d<bd){bd=d;best=p}});
  S.pend={k,lon,lat,r:best?best.r:"E"};SAIL=null;S.port=k;applySites();try{render()}catch(e){}openFound(k,true)};
 const oSM=window.openShipMenu;if(typeof oSM==="function")window.openShipMenu=function(){const r=oSM.apply(this,arguments);try{if(SAIL&&!SAIL.r.river){const d=document.getElementById("dlg"),x=`<div class="srow"><button onclick="closeDlg();openFoundHere()">🏗 ${L("Основать город здесь (в любом месте моря)","Found a city here (anywhere at sea)")}</button></div>`,hs=d.innerHTML,ix=hs.lastIndexOf('<div class="srow">');d.innerHTML=ix>=0?hs.slice(0,ix)+x+hs.slice(ix):hs+x}}catch(e){}return r};
 /* ---------- 3. адаптивные вкладки ---------- */
 ["tabWare","tabBank","tabCo","tabTavern","tabCaravan","tabBiz"].forEach(n=>{const o=window[n];if(typeof o==="function"&&!o.__rs)window[n]=Object.assign(function(){const h=o.apply(this,arguments);return window.__resp?window.__resp(h):h},{__rs:1})});
 /* ---------- 4. верфь и мастерская ---------- */
 window.askCoShip=function(k){const x=SHIPDB[PORTS[S.port].nat][k];if(!x||!S.co)return;if(S.sailors.length<2){log(L("На вашем корабле должен остаться хотя бы один матрос.","At least one sailor must stay aboard."),"bad");return}
  dlg("coship",`<h3>🏢 ${L("Корабль для компании","Ship for the company")}: ${x.n}</h3><p>${L("Цена","Price")}: <b>${Math.max(600,shipPrice(x))}</b>. ${L("Выберите капитана из вашей команды:","Choose a captain from your crew:")}</p>`+S.sailors.map((s,q)=>`<div class="srow">${s.name} ${skl(s.skill)} <button class="go" onclick="closeDlg();buyCoShip(${k},${q})">${L("Назначить капитаном и купить","Assign as captain and buy")}</button></div>`).join("")+closeBtn,560)};
 window.tabYard=function(){const sh=ship(),P=PORTS[S.port],nat=P.nat,list=SHIPDB[nat]||[],v=S.yardView||"yard",need=sh.none?0:sh.hull-S.hull;
  const hdr=`<div class="srow"><button class="${v==="yard"?"go":""}" onclick="S.yardView='yard';renderWin()">⚓ ${L("Верфь","Shipyard")}</button><button class="${v==="work"?"go":""}" onclick="S.yardView='work';renderWin()">🛠 ${L("Мастерская","Workshop")}</button></div>`;
  const info=sh.none?`<p>${L("У вас нет корабля.","You have no ship.")}</p>`:`<h3>${L("Ваш корабль","Your ship")}: ${sh.cn||sh.n}</h3><p>${L("Корпус","Hull")} ${S.hull}/${sh.hull} · ${L("трюм","hold")} ${load()}/${sh.cap} · ${L("пушки","guns")} ${sh.guns} · ${L("скорость","speed")} ${sh.speed} · ${L("команда","crew")} ${S.crew}/${sh.crew} · ${sh.river?L("может ходить по рекам","can sail rivers"):L("слишком велик для рек","too big for rivers")}</p>`;
  if(v==="work"){if(P.inland)return hdr+`<p class="hint">${L("В этом городе нет мастерской.","There is no workshop in this city.")}</p>`;return hdr+warBanner()+info+(sh.none?"":`<div class="srow"><button onclick="repair()">🔧 ${L("Починить","Repair")} (${need*3} ${L("зол.","gold")})</button></div>`)+tabRefit()}
  let h=hdr+debtBlock("yard")+warBanner()+prizeBlock()+info;if(P.inland)return h+`<p class="hint">${L("В этом городе нет большой верфи: новые корабли здесь не продаются.","This city has no large shipyard: no new ships are sold here.")}</p>`;
  const co=S.co&&S.offices[S.port];h+=`<h3>${L("Верфь","Shipyard")}: ${NATN[nat]}</h3><div class="hint">${L("Здесь строят корабли своей страны. Старый корабль принимают за 50% цены или передают компании.","Ships of this state are built here. Your old ship is taken for 50% of its price or given to the company.")}</div><table><tr><th>${L("Тип","Type")}</th><th>${L("Трюм","Hold")}</th><th>${L("Корпус","Hull")}</th><th>${L("Пушки","Guns")}</th><th>${L("Скорость","Speed")}</th><th>${L("Команда","Crew")}</th><th>${L("Реки","Rivers")}</th><th>${L("Цена","Price")}</th><th></th></tr>`;
  list.forEach((x,k)=>{h+=`<tr><td>${x.n}</td><td>${x.cap}</td><td>${x.hull}</td><td>${x.guns}</td><td>${x.speed}</td><td>${x.crew}</td><td>${x.river?L("да","yes"):L("нет","no")}</td><td>${shipPrice(x)}</td><td><button onclick="askBuy(${k})">${L("Купить","Buy")}</button>${co?` <button onclick="askCoShip(${k})">🏢 ${L("В компанию","For company")} (${Math.max(600,shipPrice(x))})</button>`:""}</td></tr>`});return h+`</table>`};
 /* ---------- 5. таверна ---------- */
 const oTT=window.tabTavern;if(typeof oTT==="function")window.tabTavern=function(){const h=oTT.apply(this,arguments);return window.__tavRow("tavern")+(typeof crewBlock==="function"?crewBlock():"")+h};
 window.openCrew=function(){let h="";try{h=typeof crewBlock==="function"?crewBlock():""}catch(e){}dlg("crew",`<h3>👥 ${L("Команда и управляющие","Crew and keepers")}</h3>`+(h||"")+closeBtn,820)};
 /* ---------- 6. корабли компании ---------- */
 window.toggleShipSmug=function(id){const sh=S.co&&S.co.ships.find(x=>x.id===id);if(!sh)return;sh.smug=!sh.smug;log("🏴 "+L("Судно «"+sh.name+"»: "+(sh.smug?"возит только запрещённые грузы.":"вернулось к обычной торговле."),"Ship “"+sh.name+"”: "+(sh.smug?"carries only contraband.":"is back to ordinary trade.")),"co");redraw()};
 function coShipsHtml(){if(!S.co)return `<p>${L("Сначала основайте компанию.","Found a company first.")}</p>`;const l=S.co.ships;if(!l.length)return `<div class="hint">${L("Кораблей нет. Купите на верфи кнопкой «В компанию».","No ships. Buy one at the shipyard with “For company”.")}</div>`;
  return `<div class="hint">${L("«Запрещённые грузы» — судно возит только опиум, книги, яды, оружие, монопольные товары. Таможни бывают строги: взятки и жалованье снижают риск.","“Contraband” — the ship carries only opium, books, poisons, arms and monopoly goods. Customs can be strict: bribes and payroll lower the risk.")}</div><table><tr><th>${L("Судно","Ship")}</th><th>${L("Капитан","Captain")}</th><th>${L("Состояние","State")}</th><th>${L("Груз","Cargo")}</th><th>${L("Рейсов","Trips")}</th><th>${L("Прибыль","Profit")}</th><th>${L("Запрещённые грузы","Contraband")}</th></tr>`+l.map(sh=>{const st=sh.state==="sail"?L("в пути в ","en route to ")+PORTS[sh.dest].n:sh.state==="wait"?L("ждёт в ","waits in ")+PORTS[sh.at].n:L("в порту ","in port ")+PORTS[sh.at].n;const cg=sh.cargo.map((c,j)=>c.q>0?GOODS[j][0]+" "+c.q:"").filter(Boolean).join(", ")||L("пусто","empty");
   return `<tr><td>${sh.name} (${sh.def.n})</td><td>${sh.captain.name} ${skl(sh.captain.skill)}</td><td>${st}</td><td>${cg}</td><td>${sh.trips}</td><td>${Math.round(sh.profit)}</td><td><button class="${sh.smug?"go":""}" onclick="toggleShipSmug(${sh.id})">${sh.smug?"🏴 "+L("ВКЛ","ON"):L("выкл","off")}</button></td></tr>`}).join("")+`</table>`}
 window.openCoShips=function(){dlg("coships",`<h3>🚢 ${L("Корабли компании","Company ships")}</h3>`+coShipsHtml()+closeBtn,900)};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"){if(d.dataset.kind==="crew")openCrew();else if(d.dataset.kind==="coships")openCoShips()}}catch(e){}return r};
})();

/* ===== РЫНОК: ВКЛАДКИ; СТРАХОВЩИКИ; АССАСИНЫ: КОМПАКТНО, ДЕНЬГИ, ИНТРИГИ; СКРЫТЬ ПОДСКАЗКИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 try{const css=document.createElement("style");css.textContent=".hint{display:none!important}.mbtn .hint{display:block!important}.info{font-size:12px;color:#9fb3c8;margin:4px 0}.asn table{font-size:13px}.asn td,.asn th{padding:2px 6px}.asn details{margin:4px 0}.asn summary{cursor:pointer;font-weight:bold;padding:3px 0}";document.head.appendChild(css)}catch(e){}
 /* ---------- рынок: подразделы вместо окон ---------- */
 const raw={news:window.openNews,black:window.openBlack,courier:window.openCourier,auction:window.openAuction};
 const inMarket=()=>{try{return WIN.open&&WIN.tab==="market"&&!(WIN.sea&&SAIL)}catch(e){return false}};
 function grab(fn){const d=document.getElementById("dlg");if(d.style.display==="flex")return `<div class="info">…</div>`;try{fn()}catch(e){}let h=String(d.innerHTML||"");d.style.display="none";d.innerHTML="";if(d.dataset)d.dataset.kind="";const m=h.match(/^<div class="dbox"[^>]*>([\s\S]*)<\/div>\s*$/);if(m)h=m[1];h=h.replace(/<br><button onclick="closeDlg\(\)">[^<]*<\/button>\s*$/,"");return h}
 const wrap=(name,view)=>{const o=raw[view];if(typeof o!=="function")return;window[name]=function(){if(inMarket()){S.mkView=view;renderWin();return}return o.apply(this,arguments)}};
 wrap("openNews","news");wrap("openBlack","black");wrap("openCourier","courier");wrap("openAuction","auction");
 const oTM=window.tabMarket;
 const avail={news:()=>true,auction:()=>!!(window.__lot&&window.__lot()),black:()=>!!(window.__bmAvail&&window.__bmAvail())};
 const LBL={market:"🛒 "+L("Рынок","Market"),news:"📰 "+L("Новости","News"),auction:"🔨 "+L("Аукцион","Auction"),black:"🕶 "+L("Чёрный рынок","Black market"),courier:"📮 "+L("Курьерская почта","Courier mail")};
 if(typeof oTM==="function")window.tabMarket=function(){let v=S.mkView||"market";if(v!=="market"&&!(avail[v]&&avail[v]()))v=S.mkView="market";
  const hdr=`<div class="srow">${["market","auction","black","news"].filter(k=>k==="market"||avail[k]()).map(k=>`<button class="${v===k?"go":""}" onclick="S.mkView='${k}';renderWin()">${LBL[k]}</button>`).join("")}</div>`;
  if(v==="market")return hdr+oTM.apply(this,arguments);return hdr+grab(raw[v])};
 /* ---------- страховщики ---------- */
 const INS=[
 {id:"lloyd",n:"Кофейня Ллойда (Лондон)",y0:1688,rate:.05,cov:.8,war:2,rel:.96},
 {id:"royal",n:"Королевская страховая палата",y0:1668,rate:.045,cov:.7,war:0,rel:.9},
 {id:"ams",n:"Амстердамская палата страхования",rate:.055,cov:.85,war:1.6,rel:.97},
 {id:"genoa",n:"Генуэзский страховой дом",rate:.07,cov:.95,war:1.3,rel:.92},
 {id:"hansa",n:"Ганзейская касса взаимопомощи",y1:1800,rate:.035,cov:.55,war:0,rel:.85},
 {id:"east",n:"Азиатская торговая гарантия",y0:1700,rate:.06,cov:.9,war:1.5,rel:.88,regions:["I","C","W"]}];
 function availIns(){const y=curY(),war=atWar(pNat());return INS.filter(p=>(!p.y0||y>=p.y0)&&(!p.y1||y<=p.y1)&&!(p.war===0&&war)&&(!p.regions||p.regions.includes(PORTS[S.port].r)))}
 window.__insProv=function(){const own=window.__hasIns&&window.__hasIns(),a=availIns(),sel=S.insProv||"";if(sel==="own"&&own)return{own:true,id:"own",n:L("Моя компания","My company")};return a.find(p=>p.id===sel)||a[0]||(own?{own:true,id:"own",n:L("Моя компания","My company")}:null)};
 window.__insRow=function(){const a=availIns(),own=window.__hasIns&&window.__hasIns(),cur=window.__insProv();let opts=a.map(p=>`<option value="${p.id}" ${cur&&cur.id===p.id?"selected":""}>${p.n} — ${Math.round(p.rate*100)}% · ${L("покрытие","cover")} ${Math.round(p.cov*100)}%</option>`).join("");if(own)opts+=`<option value="own" ${cur&&cur.own?"selected":""}>🏢 ${L("Моя компания","My company")} — ${L("взнос каждый день","daily premium")}</option>`;
  let t="";if(cur){if(cur.own)t=L("Взнос списывается каждый день пути, покрытие 80%, выплата из казны компании.","Premium charged daily, 80% cover, paid from the company treasury.");else{const p=INS.find(x=>x.id===cur.id);t=L("Взнос "+Math.round(p.rate*100)+"%, покрытие "+Math.round(p.cov*100)+"%, надёжность "+Math.round(p.rel*100)+"%"+(p.war===0?", в войну не страхует":p.war>1?", в войну взнос ×"+p.war:"")+(p.regions?", только Индия, Китай, Ближний Восток":""),"Premium "+Math.round(p.rate*100)+"%, cover "+Math.round(p.cov*100)+"%, reliability "+Math.round(p.rel*100)+"%"+(p.war===0?", no cover in wartime":p.war>1?", war premium ×"+p.war:""))}}
  return `<label><input type="checkbox" ${S.insOn?"checked":""} onchange="S.insOn=this.checked"> ${L("страховать груз при отплытии","insure cargo on departure")}</label><br><select onchange="S.insProv=this.value;openShipMenu()">${opts}</select><div class="info">${t}</div>${S.ins?` · ${L("действует","active")}: ${S.ins.name||""} ${S.ins.value}`:""}`};
 /* ---------- ассасины ---------- */
 window.__asnMoney=()=>{const k=K(),m=Math.max(1,(S.gold||0)+(S.co?S.co.gold:0)),x=Math.log10(Math.max(1,m/(1000*k)));return Math.max(-.1,Math.min(.18,.05*(x-1.5)))};
 window.__asnFrame=null;
 const frameFee=()=>Math.round(6000*K()*(1-.06*((S.asn||{}).lvl||0)));
 function startWar(a,b){S.rwars=S.rwars||[];const k=nowK();S.rwars.push({id:"p"+k+a+b+"f",n:`Война: ${NATN[a]} и ${NATN[b]} (интрига)`,a:[a],b:[b],vs:"",sk:k,ek:k+18});altS().ver++;AWC.day=-1}
 function frameEffect(victim,F){const vn=NATN[victim]||victim,fn=NATN[F]||F;if(Math.random()<.7){if(!warBetween(victim,F))startWar(victim,F);const msg=L("Подозрение в убийстве пало на «"+fn+"»: «"+vn+"» готовится к войне с ней.","Suspicion for the murder fell on “"+fn+"”: “"+vn+"” is preparing for war with it.");log("🗡 "+msg,"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:msg})}
  else{if(window.__rep)window.__rep.add(victim,-20);log("🗡 "+L("Интрига раскрыта: «"+vn+"» узнала о вашей причастности (репутация −20).","The plot was exposed: “"+vn+"” learned of your involvement (reputation −20)."),"bad")}}
 function wrapKill(name,natOf){const o=window[name];if(typeof o!=="function")return;window[name]=function(){let F=S.frame||null,nat=null;try{nat=natOf.apply(null,arguments)}catch(e){}
  if(F&&nat&&F!==nat){const fee=frameFee();if(!payGold(fee,S.mayor?S.mayor.port:S.port)){log(L("Не хватает денег на интригу.","Not enough money for the intrigue."),"bad");return}}else F=null;
  const k0=(S.asn&&S.asn.kills)||0;const r=o.apply(this,arguments);try{if(F&&((S.asn&&S.asn.kills)||0)>k0)frameEffect(nat,F)}catch(e){}return r}}
 wrapKill("orderKill",nat=>nat);wrapKill("orderOfficial",(kind,key)=>kind==="m"?PORTS[key].nat:String(key).split("|")[0]);wrapKill("orderHigh",nat=>nat);wrapKill("orderHead",id=>{const c=COMP.find(x=>x.id===id);return c&&c.nat});
 window.__dtA=window.__dtA||{};
 const oTA=window.tabAsn;if(typeof oTA==="function")window.tabAsn=function(){let h=oTA.apply(this,arguments);const a=S.asn||{lvl:0,kills:0};h=h.replace(/<div class="hint">[\s\S]*?<\/div>/g,"").replace(/<span class="hint">[\s\S]*?<\/span>/g,"");
  const parts=h.split(/(?=<h[34]>)/).filter(x=>x.trim());const nats=Object.keys(RUL).filter(n=>n!=="YOU"&&PORTS.some(p=>!p.off&&p.nat===n)&&!(S.alt&&S.alt.gone&&S.alt.gone[n]));
  const fr=`<div class="srow">${L("Доверие","Trust")} ${a.lvl}/5 · ${L("убийств","kills")} ${a.kills} · ${L("деньги в шансе","money in chance")} ${window.__asnMoney()>=0?"+":""}${Math.round(window.__asnMoney()*100)}%</div><div class="srow">${L("Свалить вину на","Frame")}: <select onchange="S.frame=this.value||null"><option value="">${L("никого","nobody")}</option>${nats.map(n=>`<option value="${n}" ${S.frame===n?"selected":""}>${NATN[n]||n}</option>`).join("")}</select> <span class="info">${L("+"+frameFee()+" к цене, шанс войны 70%","+"+frameFee()+" to the price, 70% chance of war")}</span></div>`;
  const acc=parts.map((p,i)=>{const t=(p.match(/<h[34]>([\s\S]*?)<\/h[34]>/)||[0,"…"])[1].replace(/<[^>]+>/g,"");const body=p.replace(/<h[34]>[\s\S]*?<\/h[34]>/,"");const op=window.__dtA[i]===undefined?i===0:window.__dtA[i];return `<details ${op?"open":""} ontoggle="window.__dtA[${i}]=this.open"><summary>${t}</summary>${body}</details>`}).join("");
  return `<div class="asn"><h3>🗡 ${L("Ассасины","Assassins")}</h3>${fr}${acc}</div>`};
})();

/* ===== КОМАНДА И СМОТРИТЕЛИ, СЛУЖБА БЕЗОПАСНОСТИ, ЛИЦЕНЗИИ НА КАЖДОЕ ПРОИЗВОДСТВО ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const dlg=(kind,html,w)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:${w||900}px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 const nm=n=>(typeof NATN!=="undefined"&&NATN[n])||n;
 const payX=c=>SET.god||payGold(c,S.mayor?S.mayor.port:S.port);
 /* ---------- команда ---------- */
 window.__swm=()=>{const a=S&&S.sailors;if(!a||!a.length)return 1;return a.reduce((s,x)=>s+(x.w||1),0)/a.length};
 window.sailWage=function(k,d){const s=S.sailors[k];if(!s)return;s.w=clamp(Math.round(((s.w||1)+d)*100)/100,.6,1.8);redraw()};
 window.sailFire=function(k){if(S.sailors.length<=1){log(L("Нельзя уволить последнего матроса.","You cannot dismiss the last sailor."),"bad");return}const s=S.sailors.splice(k,1)[0];S.crew=S.sailors.length;log(L("Матрос "+s.name+" уволен.","Sailor "+s.name+" dismissed."));redraw()};
 window.sailUp=function(k){const s=S.sailors[k];if(!s||s.skill>=5)return;const c=Math.round(120*K()*s.skill);if(!payX(c)){log(L("Не хватает золота.","Not enough gold."),"bad");return}s.skill++;log(L("Матрос "+s.name+" повышен до уровня "+s.skill+" (−"+c+").","Sailor "+s.name+" promoted to level "+s.skill+" (−"+c+")."),"good");redraw()};
 const mgr=id=>S.managers.find(x=>x.id===id);
 window.mgrWage=function(id,d){const m=mgr(id);if(!m)return;m.w0=m.w0||m.wage||4;m.wm=clamp(Math.round(((m.wm||1)+d)*100)/100,.6,1.8);m.wage=Math.max(1,Math.round(m.w0*m.wm));redraw()};
 window.mgrWageAll=function(d){S.managers.forEach(m=>{m.w0=m.w0||m.wage||4;m.wm=clamp(Math.round(((m.wm||1)+d)*100)/100,.6,1.8);m.wage=Math.max(1,Math.round(m.w0*m.wm))});redraw()};
 window.mgrUp=function(id){const m=mgr(id);if(!m||m.skill>=5)return;const c=Math.round(300*K()*m.skill);if(!payX(c)){log(L("Не хватает золота.","Not enough gold."),"bad");return}m.skill++;log(L("Управляющий "+m.name+" повышен до уровня "+m.skill+" (−"+c+").","Keeper "+m.name+" promoted to level "+m.skill+" (−"+c+")."),"good");redraw()};
 window.mgrFire=function(id){const k=S.managers.findIndex(x=>x.id===id);if(k<0)return;const m=S.managers[k];if(m.at!=null&&S.offices[m.at])S.offices[m.at].mgr=null;S.managers.splice(k,1);log(L("Управляющий "+m.name+" уволен.","Keeper "+m.name+" dismissed."));redraw()};
 const theftP=m=>clamp(.10-.012*m.skill-((m.wage||4)-4)*.01,.01,.15)*(m.forgiven?.5:1);
 function crewHtml(){let h=`<h3>👥 ${L("Команда","Crew")}</h3><div class="srow">${L("Всем матросам","All sailors")}: <button onclick="sailWageAll(-.1)">−0,1</button><button onclick="sailWageAll(.1)">+0,1</button> · ${L("всем управляющим","all managers")}: <button onclick="mgrWageAll(-.1)">−0,1</button><button onclick="mgrWageAll(.1)">+0,1</button> · ${L("всем офицерам","all officers")}: <button onclick="offWageAll(-.1)">−0,1</button><button onclick="offWageAll(.1)">+0,1</button></div>`;
  h+=`<table><tr><th>${L("Матрос","Sailor")}</th><th>${L("Уровень","Level")}</th><th>${L("Жалованье","Wage")}</th><th></th></tr>`+S.sailors.map((s,k)=>`<tr><td>${s.name}</td><td>${skl(s.skill)} ${s.skill<5?`<button onclick="sailUp(${k})">↑ ${Math.round(120*K()*s.skill)}</button>`:""}</td><td><button onclick="sailWage(${k},-.1)">−</button> ×${(s.w||1).toFixed(1)} <button onclick="sailWage(${k},.1)">+</button> ${(s.w||1)<.9?`<span class="bad">${L("недовольство","unrest")}</span>`:""}</td><td><button onclick="sailFire(${k})">${L("Уволить","Dismiss")}</button></td></tr>`).join("")+`</table><div class="info">${L("Жалованье команды","Crew wages")}: ${wage()}/${L("день","day")}</div>`;
  {const OF={navigator:"Штурман",surgeon:"Судовой врач",carpenter:"Плотник",gunner:"Канонир"},ks=Object.keys(S.off||{});if(ks.length)h+=`<h3>🧑‍✈️ ${L("Офицеры","Officers")}</h3><table><tr><th>${L("Должность","Post")}</th><th>${L("Имя","Name")}</th><th>${L("Уровень","Level")}</th><th>${L("Жалованье/день","Wage/day")}</th><th></th></tr>`+ks.map(k=>{const o=S.off[k];return `<tr><td>${OF[k]||k}</td><td>${o.name}</td><td>${skl(o.skill)} ${o.skill<5?`<button onclick="offUp('${k}')">↑ ${Math.round(200*K()*o.skill)}</button>`:""}</td><td><button onclick="offWageMul('${k}',-.1)">−</button> ×${(o.w||1).toFixed(1)} · ${Math.round(1.5*o.skill*(typeof wageK==="function"?wageK():1)*(o.w||1))} <button onclick="offWageMul('${k}',.1)">+</button></td><td><button onclick="fireOff('${k}')">${L("Уволить","Dismiss")}</button></td></tr>`}).join("")+`</table>`}
  h+=`<h3>🧾 ${L("Управляющие и города","Keepers and cities")}</h3>`;
  if(!S.managers.length)h+=`<div class="info">${L("Управляющих нет. Нанимайте в таверне.","No keepers. Hire them in the tavern.")}</div>`;
  else h+=`<table><tr><th>${L("Управляющий","Keeper")}</th><th>${L("Город","City")}</th><th>${L("Уровень","Level")}</th><th>${L("Жалованье/день","Wage/day")}</th><th>${L("Риск воровства","Theft risk")}</th><th></th></tr>`+S.managers.map(m=>`<tr><td>${m.name}</td><td>${m.at!=null?PORTS[m.at].n:L("свободен","free")}</td><td>${skl(m.skill)} ${m.skill<5?`<button onclick="mgrUp(${m.id})">↑ ${Math.round(300*K()*m.skill)}</button>`:""}</td><td><button onclick="mgrWage(${m.id},-.1)">−</button> ×${(m.wm||1).toFixed(1)} · ${m.wage||4} <button onclick="mgrWage(${m.id},.1)">+</button></td><td>${Math.round(theftP(m)*100)}% ${L("в месяц","a month")}</td><td><button onclick="mgrFire(${m.id})">${L("Уволить","Dismiss")}</button></td></tr>`).join("")+`</table>`;
  const of=Object.keys(S.offices||{});if(of.length)h+=`<table><tr><th>${L("Город","City")}</th><th>${L("Статус","Status")}</th><th>${L("Управляющий","Keeper")}</th></tr>`+of.map(k=>{const o=S.offices[k],m=o.mgr!=null?mgr(o.mgr):null;return `<tr><td>${PORTS[k].n}</td><td>${o.hq?L("главный офис","head office"):L("склад/офис","warehouse/office")}</td><td>${m?m.name:"—"}</td></tr>`}).join("")+`</table>`;return h}
 window.openCrew=function(){dlg("crew",crewHtml(),900)};
 /* ---------- Служба безопасности ---------- */
 const sb=()=>{S.sb=S.sb||{agents:[],spies:[],intel:[],cases:[],tips:[],id:0,retal:{},view:"main",cand:null};return S.sb};
 const strength=n=>n==="PI"?.2:n==="YOU"?.5:(typeof STRONG!=="undefined"&&STRONG.includes(n)?.65:.45);
 const rep=(n,d)=>{if(window.__rep)window.__rep.add(n,d)};
 const skillSum=t=>sb().agents.filter(a=>a.task===t).reduce((s,a)=>s+a.skill,0);
 const wageOf=a=>Math.round(60*K()*a.skill),stip=s=>Math.round(40*K()*s.skill),priceOf2=sk=>Math.round(800*K()*sk);
 const addIntel=(t,src)=>{const s=sb();s.intel.unshift({d:dateStr(S.day),t,src});s.intel.length=Math.min(s.intel.length,60)};
 function cands(){const s=sb(),key=S.port*100+Math.floor(S.day/30);if(!s.cand||s.cand.key!==key){const r=mulberry(key*7+11);s.cand={key,list:Array.from({length:4},()=>({name:rname(),skill:1+Math.floor(r()*5)}))}}return s.cand.list}
 window.sbHire=function(i){const c=cands()[i];if(!c)return;if(!payX(priceOf2(c.skill))){log(L("Не хватает денег.","Not enough money."),"bad");return}const s=sb();s.agents.push({id:++s.id,name:c.name,skill:c.skill,task:"intel"});cands().splice(i,1);log("🕵 "+L("В службу безопасности нанят агент "+c.name+" (ассасин, уровень "+c.skill+").","Agent "+c.name+" (assassin, level "+c.skill+") joins the security service."),"good");redraw()};
 window.sbTask=function(id,t){const a=sb().agents.find(x=>x.id===id);if(a){a.task=t;redraw()}};
 window.sbFire=function(id){const s=sb(),k=s.agents.findIndex(x=>x.id===id);if(k>=0){s.agents.splice(k,1);redraw()}};
 window.sbTrain=function(id){const a=sb().agents.find(x=>x.id===id);if(!a||a.skill>=5)return;const c=Math.round(1500*K()*a.skill);if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}a.skill++;redraw()};
 window.sbRecruit=function(kind,tgt){const s=sb(),cost=Math.round((kind==="co"?2000:3500)*K()*(1+(kind==="co"?.3:strength(tgt))));if(!payX(cost)){log(L("Не хватает денег.","Not enough money."),"bad");return}
  const ch=clamp(.5+.06*(skillSum("intel")+skillSum("ops"))-(kind==="state"?strength(tgt)*.3:.1),.25,.9);
  if(Math.random()<ch){const sp={id:++s.id,kind,tgt,name:rname(),skill:1+Math.floor(Math.random()*3),loyal:Math.round(55+Math.random()*45),since:S.day};s.spies.push(sp);log("🕵 "+L("Завербован "+(kind==="co"?"шпион в компании «"+(COMP.find(c=>c.id===tgt)||{n:tgt}).n+"»":"чиновник державы «"+nm(tgt)+"»")+": "+sp.name+".","Recruited "+(kind==="co"?"a spy in “"+(COMP.find(c=>c.id===tgt)||{n:tgt}).n+"”":"an official of “"+nm(tgt)+"”")+": "+sp.name+"."),"good")}
  else{log("🕵 "+L("Вербовка провалилась, деньги потеряны.","Recruitment failed, the money is lost."),"bad");if(kind==="state")rep(tgt,-8)}redraw()};
 window.sbDismissSpy=function(id){const s=sb();s.spies=s.spies.filter(x=>x.id!==id);redraw()};
 /* донесения */
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const rWar=nat=>{try{const k=nowK(),l=allWars().filter(w=>w.sk>k&&w.sk<=k+12&&(!nat||w.a.includes(nat)||w.b.includes(nat)));if(!l.length)return null;const w=pick(l);return L("Через "+(w.sk-k)+" мес. начнётся: "+w.n+".","In "+(w.sk-k)+" months starts: "+w.n+".")}catch(e){return null}};
 const rMarket=()=>{const js=[];for(let j=0;j<GOODS.length;j++)if(goodOn(j)&&!(window.__BLK&&window.__BLK.includes(j)))js.push(j);const j=pick(js);let mn=1e9,mx=0,pa=null,pb=null;PORTS.forEach((p,i)=>{if(p.off||p.inland||!ECON[i]||!ECON[i][j]||ECON[i][j].off)return;const v=priceOf(i,j);if(v<mn){mn=v;pa=i}if(v>mx){mx=v;pb=i}});if(pa==null||pb==null)return null;return L("«"+GOODS[j][0]+"»: дешевле всего в "+PORTS[pa].n+" ("+Math.round(mn)+"), дороже всего в "+PORTS[pb].n+" ("+Math.round(mx)+").","“"+GOODS[j][0]+"”: cheapest in "+PORTS[pa].n+" ("+Math.round(mn)+"), dearest in "+PORTS[pb].n+" ("+Math.round(mx)+").")};
 const rStock=()=>{cityState();const y=curY(),l=COMP.filter(c=>y>=c.y0&&y<=c.y1);if(!l.length)return null;const c=pick(l),v=S.cidx[c.id]||1;return L("Акции «"+c.n+"»: индекс "+v.toFixed(2)+(v>1.2?" — высоко, возможна коррекция":v<.8?" — низко, возможен отскок":" — ровно")+".","Shares of “"+c.n+"”: index "+v.toFixed(2)+".")};
 const rRuler=nat=>{try{const n=nat||pick(Object.keys(RUL).filter(x=>x!=="YOU"&&PORTS.some(p=>!p.off&&p.nat===x)));const r=rulerOf(n);if(!r)return null;if(r.next&&r.next-curY()<=3)return L("В «"+nm(n)+"» ожидается смена власти около "+r.next+" года.","A change of power is expected in “"+nm(n)+"” around "+r.next+".");return L("«"+nm(n)+"»: правит "+rnm(r.title)+" "+rnm(r.name)+".","“"+nm(n)+"”: ruled by "+rnm(r.title)+" "+rnm(r.name)+".")}catch(e){return null}};
 const rEvent=nat=>{const l=(typeof EV!=="undefined"?EV:[]).filter(e=>e.text&&PORTS[e.i]&&(!nat||PORTS[e.i].nat===nat));if(!l.length)return null;const e=pick(l);return PORTS[e.i].n+": "+e.text};
 function worldReport(){const fs=[rWar,rMarket,rStock,rRuler,rEvent];for(let k=0;k<6;k++){const t=pick(fs)();if(t)return t}return null}
 function spyReport(sp){const lie=sp.loyal<30&&Math.random()<.5;
  if(sp.kind==="co"){const c=COMP.find(x=>x.id===sp.tgt);if(!c)return null;cityState();const dir=Math.random()<.5?1:-1;sb().tips.push({id:c.id,dir,when:S.day+30});const said=lie?-dir:dir;return L("Шпион в «"+c.n+"»: в ближайший месяц акции пойдут "+(said>0?"вверх":"вниз")+" (около 8%)"+(lie?" [сведения сомнительны]":"")+".","Spy in “"+c.n+"”: shares will go "+(said>0?"up":"down")+" within a month (about 8%).")}
  const t=rWar(sp.tgt)||rEvent(sp.tgt)||rRuler(sp.tgt);return t?L("Чиновник: ","Official: ")+t:L("Чиновник «"+nm(sp.tgt)+"»: ничего важного.","Official of “"+nm(sp.tgt)+"”: nothing important.")}
 /* дела */
 const detP=t=>clamp(.1+.12*skillSum(t),0,.95);
 function theftCheck(){const s=sb();S.managers.forEach(m=>{if(m.at==null)return;const o=S.offices[m.at];if(!o)return;if(Math.random()<theftP(m)){let val=0;const take=.04+Math.random()*.05;o.stock.forEach((st,j)=>{const q=Math.floor(st.q*take);if(q>0){st.q-=q;val+=q*(st.cost||GOODS[j][1])}});if(val<=0&&S.co){val=Math.round(S.co.gold*.02);S.co.gold-=val}if(val>0){const found=Math.random()<detP("watch");s.cases.push({id:++s.id,type:"theft",mid:m.id,city:m.at,loss:Math.round(val),found,open:found,day:S.day});log(found?"🕵 "+L("СБ: управляющий "+m.name+" ворует на складе в "+PORTS[m.at].n+" (≈"+Math.round(val)+"). Решите, что делать.","SB: keeper "+m.name+" is stealing at the warehouse in "+PORTS[m.at].n+" (≈"+Math.round(val)+"). Decide what to do."):"📦 "+L("Недостача на складе в "+PORTS[m.at].n+" (≈"+Math.round(val)+"): виновник неизвестен.","Shortage at the warehouse in "+PORTS[m.at].n+" (≈"+Math.round(val)+"): culprit unknown."),"bad")}}})}
 function sabotageCheck(){const s=sb(),ks=Object.keys(S.offices||{});if(!ks.length)return;const hot=Object.keys(s.retal).filter(n=>s.retal[n]>S.day);if(Math.random()>.04*(1+hot.length))return;
  const city=+pick(ks),o=S.offices[city];let cul;const y=curY();const rivals=COMP.filter(c=>y>=c.y0&&y<=c.y1);const nats=[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!=="YOU"&&p.nat!==pNat()).map(p=>p.nat))];
  if(hot.length&&Math.random()<.7)cul={kind:"state",id:pick(hot),name:nm(pick(hot))};else if(rivals.length&&Math.random()<.5){const c=pick(rivals);cul={kind:"co",id:c.id,name:c.n}}else{const n=pick(nats);cul={kind:"state",id:n,name:nm(n)}}
  let loss=0;const f=Math.random()<.6?.25:.15;o.stock.forEach((st,j)=>{const q=Math.floor(st.q*f);if(q>0){st.q-=q;loss+=q*(st.cost||GOODS[j][1])}});if(loss<=0&&S.co){loss=Math.round(S.co.gold*.03);S.co.gold-=loss}if(loss<=0)return;
  s.cases.push({id:++s.id,type:"sab",city,loss:Math.round(loss),culprit:cul,found:false,open:false,day:S.day});log("🔥 "+L("Диверсия: на складе в "+PORTS[city].n+" пожар, потери ≈"+Math.round(loss)+". Виновные неизвестны.","Sabotage: fire at the warehouse in "+PORTS[city].n+", loss ≈"+Math.round(loss)+". The culprits are unknown."),"bad")}
 window.sbCase=function(id,act){const s=sb(),c=s.cases.find(x=>x.id===id);if(!c||!c.open)return;const back=v=>{v=Math.round(v);if(S.co)S.co.gold+=v;else S.gold+=v};
  if(c.type==="theft"){const m=mgr(c.mid);if(act==="fire"){if(m)mgrFire(m.id);back(c.loss*.5);log("🕵 "+L("Вор уволен, возвращено "+Math.round(c.loss*.5)+".","Thief dismissed, "+Math.round(c.loss*.5)+" recovered."),"good")}else if(act==="fine"){back(c.loss*.3);log("🕵 "+L("Управляющий оштрафован: возвращено "+Math.round(c.loss*.3)+".","The keeper is fined: "+Math.round(c.loss*.3)+" recovered."),"good")}else{if(m)m.forgiven=true;log(L("Вор прощён: риск воровства снижен.","Thief forgiven: lower theft risk."))}}
  else{const u=c.culprit;if(act==="publish"){if(u.kind==="co"){cityState();S.cidx[u.id]=Math.max(.3,(S.cidx[u.id]||1)*.9)}else rep(u.id,-12);log("🕵 "+L("Вина «"+u.name+"» обнародована.","The guilt of “"+u.name+"” is made public."),"good")}
   else if(act==="revenge"){if(!payX(Math.round(c.loss*.3))){log(L("Не хватает денег.","Not enough money."),"bad");return}doDamage(u);log("🗡 "+L("Ответный удар по «"+u.name+"».","Retaliation against “"+u.name+"”."),"good")}
   else if(act==="comp"){if(Math.random()<.7){const v=c.loss*(u.kind==="co"?.6:.4);back(v);log("🕵 "+L("«"+u.name+"» выплатила компенсацию "+Math.round(v)+".","“"+u.name+"” paid compensation of "+Math.round(v)+"."),"good")}else log("🕵 "+L("«"+u.name+"» отказалась платить.","“"+u.name+"” refused to pay."),"bad")}}
  c.open=false;redraw()};
 function doDamage(u){if(u.kind==="co"){cityState();S.cidx[u.id]=Math.max(.3,(S.cidx[u.id]||1)*.85)}else{const ps=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&PORTS[i].nat===u.id).sort((a,b)=>PORTS[b].wealth-PORTS[a].wealth);if(ps.length)addEv(ps[0],-1,"prod",.6,120,L("Диверсия на производстве в "+PORTS[ps[0]].n,"Sabotage at production in "+PORTS[ps[0]].n))}}
 /* операции */
 const agentsOps=()=>skillSum("ops"),spiesIn=n=>sb().spies.filter(x=>x.kind==="state"&&x.tgt===n).length;
 function opRoll(nat,extra){const p=clamp(.3+.07*agentsOps()+.08*spiesIn(nat)+(extra||0)-.35*strength(nat),.1,.9);return{p,ok:Math.random()<p}}
 function opFail(nat){const s=sb();rep(nat,-15);s.retal[nat]=S.day+240;if(Math.random()<.5){const ops=s.agents.filter(a=>a.task==="ops").sort((a,b)=>b.skill-a.skill);if(ops.length){s.agents=s.agents.filter(a=>a!==ops[0]);log("🕵 "+L("Агент "+ops[0].name+" схвачен.","Agent "+ops[0].name+" was captured."),"bad")}}
  if(S.state&&Math.random()<.3){S.pw=S.pw||[];if(!S.pw.includes(nat))S.pw.push(nat);log("⚔ "+L("«"+nm(nat)+"» объявила вам войну за диверсию.","“"+nm(nat)+"” declared war on you for the sabotage."),"bad")}}
 const needOps=()=>{if(!sb().agents.some(a=>a.task==="ops")){log(L("Для операции нужен агент, назначенный на «Операции».","An agent assigned to “Operations” is needed."),"bad");return false}return true};
 window.sbOp=function(kind,a,b){if(!needOps())return;const K0=K();
  if(kind==="fire"||kind==="prod"){const i=+a,P=PORTS[i];if(!P||P.off||isOwn(i)){log(L("Недопустимая цель.","Invalid target."),"bad");return}const c=Math.round((kind==="fire"?4000:3500)*K0);if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}const r=opRoll(P.nat);
   if(r.ok){if(kind==="fire"){ECON[i].forEach(k=>{k.s=Math.max(3*SC,k.s*.55)});P.wealth=Math.max(5,P.wealth-2);addEv(i,-1,"cons",1.2,90,L("Пожар на складах в "+P.n+": товары дорожают","Warehouse fire in "+P.n+": goods get dearer"));log("🔥 "+L("Склады в "+P.n+" сожжены.","The warehouses in "+P.n+" were burned."),"good")}else{addEv(i,-1,"prod",.45,150,L("Срыв производства в "+P.n,"Production disrupted in "+P.n));log("🏭 "+L("Производство в "+P.n+" сорвано.","Production in "+P.n+" disrupted."),"good")}}
   else{log("🕵 "+L("Операция в "+P.n+" провалилась (шанс был "+Math.round(r.p*100)+"%).","The operation in "+P.n+" failed (chance was "+Math.round(r.p*100)+"%)."),"bad");opFail(P.nat)}}
  else if(kind==="co"){const co=COMP.find(x=>x.id===a);if(!co)return;const c=Math.round(6000*K0);if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}const r=opRoll(co.nat,-.05);if(r.ok){cityState();S.cidx[co.id]=Math.max(.3,(S.cidx[co.id]||1)*.85);log("💣 "+L("Компания «"+co.n+"» понесла убытки: акции упали.","The company “"+co.n+"” suffered losses: its shares fell."),"good")}else{log("🕵 "+L("Диверсия против «"+co.n+"» провалилась.","The sabotage against “"+co.n+"” failed."),"bad");opFail(co.nat)}}
  else if(kind==="war"){if(!a||!b||a===b){log(L("Выберите две разные страны.","Choose two different states."),"bad");return}const c=Math.round(10000*K0);if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}if(warBetween(a,b)){log(L("Они уже воюют.","They are already at war."),"bad");return}const r=opRoll(a,.0+(spiesIn(b)?.04:0));
   if(r.ok){S.rwars=S.rwars||[];const k=nowK();S.rwars.push({id:"p"+k+a+b+"s",n:`Война: ${nm(a)} и ${nm(b)} (интриги)`,a:[a],b:[b],vs:"",sk:k,ek:k+6000,open:true,score:0,m0:k});altS().ver++;AWC.day=-1;log("⚔ "+L("Ваши агенты стравили «"+nm(a)+"» и «"+nm(b)+"».","Your agents set “"+nm(a)+"” and “"+nm(b)+"” against each other."),"good");(S.chron=S.chron||[]).push({d:dateStr(S.day),t:L("Начата война «"+nm(a)+"» и «"+nm(b)+"».","War between “"+nm(a)+"” and “"+nm(b)+"” began.")})}
   else{log("🕵 "+L("Интрига провалилась: подозрение пало на вас.","The intrigue failed: suspicion fell on you."),"bad");opFail(a)}}
  redraw()};
 /* месяц */
 function sbMonth(){const s=sb();
  const wages=s.agents.reduce((t,a)=>t+wageOf(a),0)+s.spies.reduce((t,x)=>t+stip(x),0);if(wages>0){if(!payX(wages)){s.agents=s.agents.filter(()=>Math.random()>.3);s.spies.forEach(x=>x.loyal-=25);log("🕵 "+L("Нет денег на жалованье службы безопасности: часть людей ушла.","No money for security service wages: some people left."),"bad")}else log("🕵 "+L("Служба безопасности: жалованье −"+wages,"Security service wages −"+wages))}
  s.tips=(s.tips||[]).filter(t=>{if(S.day<t.when)return true;cityState();S.cidx[t.id]=Math.max(.3,Math.min(3,(S.cidx[t.id]||1)*(t.dir>0?1.08:.92)));return false});
  s.agents.filter(a=>a.task==="intel").forEach(a=>{for(let k=0;k<Math.ceil(a.skill/2);k++){const t=worldReport();if(t)addIntel(t,L("разведка: "+a.name,"intel: "+a.name))}});
  s.spies=s.spies.filter(sp=>{sp.loyal=clamp(sp.loyal+(Math.random()<.5?-4:3),0,100);const strn=sp.kind==="state"?strength(sp.tgt):.4,ex=.04*strn*(1-.06*Math.min(5,skillSum("watch")));if(Math.random()<ex){log("🕵 "+L("Шпион "+sp.name+" раскрыт и казнён.","Spy "+sp.name+" was exposed and executed."),"bad");if(sp.kind==="state")rep(sp.tgt,-10);return false}if(sp.loyal<8){log("🕵 "+L("Шпион "+sp.name+" перебежал к противнику.","Spy "+sp.name+" defected."),"bad");return false}const t=spyReport(sp);if(t)addIntel(t,L("шпион: "+sp.name,"spy: "+sp.name));return true});
  s.cases.forEach(c=>{if(c.type==="sab"&&!c.found&&Math.random()<clamp(.15+.15*skillSum("hunt"),0,.9)){c.found=true;c.open=true;log("🕵 "+L("СБ нашла виновных в диверсии: «"+c.culprit.name+"». Решите, как поступить.","SB found those behind the sabotage: “"+c.culprit.name+"”. Decide how to respond."),"good")}});
  s.cases=s.cases.filter(c=>c.open||S.day-c.day<180)}
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over&&dateOf(S.day).d===1){
   S.sailors.forEach((x,k)=>{if((x.w||1)<.9&&S.sailors.length>1&&Math.random()<(.9-(x.w||1))*.25){S.sailors.splice(k,1);S.crew=S.sailors.length;log("⚓ "+L("Матрос "+x.name+" дезертировал из-за низкого жалованья.","Sailor "+x.name+" deserted over low wages."),"bad")}});
   if(S.co||S.offices&&Object.keys(S.offices).length){theftCheck();sabotageCheck()}if(S.sb)sbMonth()}}catch(e){}return r};
 /* окно СБ */
 const TASKS=[["intel","🔎 "+L("Разведка","Intel")],["watch","👁 "+L("Контрразведка","Watch")],["hunt","🧭 "+L("Расследование","Hunt")],["ops","💣 "+L("Операции","Operations")]];
 window.sbView=function(v){sb().view=v;redraw()};
 function sbHtml(){const s=sb(),v=s.view||"main",open=s.cases.filter(c=>c.open).length;
  const tabs=[["main","📋 "+L("Обзор","Overview")],["agents","🗡 "+L("Агенты","Agents")],["spies","🕵 "+L("Шпионы","Spies")],["intel","📰 "+L("Донесения","Reports")+(s.intel.length?" ("+s.intel.length+")":"")],["cases","📁 "+L("Дела","Cases")+(open?" ("+open+")":"")],["ops","💣 "+L("Операции","Operations")],["states","🏳 "+L("Государства","States")],["counter","🛡 "+L("Контрразведка","Counter-intel")],["smug","🕳 "+L("Контрабанда","Smuggling")]];
  let h=`<h3>🕵 ${L("Служба безопасности","Security service")}</h3><div class="srow">${tabs.map(([k,t])=>`<button class="${v===k?"go":""}" onclick="sbView('${k}')">${t}</button>`).join("")}</div>`;
  if(v==="main"){const w=s.agents.reduce((t,a)=>t+wageOf(a),0)+s.spies.reduce((t,x)=>t+stip(x),0);h+=`<table><tr><td>${L("Агентов-ассасинов","Assassin agents")}</td><td>${s.agents.length}</td></tr><tr><td>${L("Шпионов","Spies")}</td><td>${s.spies.length} (${L("в компаниях","in companies")} ${s.spies.filter(x=>x.kind==="co").length}, ${L("в государствах","in states")} ${s.spies.filter(x=>x.kind==="state").length})</td></tr><tr><td>${L("Расходы в месяц","Monthly cost")}</td><td>${w}</td></tr><tr><td>${L("Открытых дел","Open cases")}</td><td>${open}</td></tr></table>`+(s.intel.slice(0,3).length?`<h4>${L("Последние донесения","Latest reports")}</h4>`+s.intel.slice(0,3).map(x=>`<div>📰 ${x.d}: ${x.t}</div>`).join(""):"")}
  else if(v==="agents"){h+=`<h4>${L("Ваши агенты","Your agents")}</h4>`+(s.agents.length?`<table><tr><th>${L("Агент","Agent")}</th><th>${L("Уровень","Level")}</th><th>${L("Задание","Task")}</th><th>${L("Жалованье/мес","Wage/mo")}</th><th></th></tr>`+s.agents.map(a=>`<tr><td>${a.name}</td><td>${skl(a.skill)} ${a.skill<5?`<button onclick="sbTrain(${a.id})">↑ ${Math.round(1500*K()*a.skill)}</button>`:""}</td><td>${TASKS.map(([k,t])=>`<button class="${a.task===k?"go":""}" onclick="sbTask(${a.id},'${k}')">${t}</button>`).join("")}</td><td>${wageOf(a)}</td><td><button onclick="sbFire(${a.id})">${L("Уволить","Dismiss")}</button></td></tr>`).join("")+`</table>`:`<div class="info">${L("Агентов нет.","No agents.")}</div>`)+`<h4>${L("Кандидаты в этом городе","Candidates in this city")}</h4><table><tr><th>${L("Имя","Name")}</th><th>${L("Уровень","Level")}</th><th>${L("Цена","Price")}</th><th></th></tr>`+cands().map((c,i)=>`<tr><td>${c.name}</td><td>${skl(c.skill)}</td><td>${priceOf2(c.skill)}</td><td><button onclick="sbHire(${i})">${L("Нанять","Hire")}</button></td></tr>`).join("")+`</table>`}
  else if(v==="spies"){const y=curY(),cos=COMP.filter(c=>y>=c.y0&&y<=c.y1),nats=[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!=="YOU"&&p.nat!=="AS"&&p.nat!==pNat()).map(p=>p.nat))];
   h+=`<h4>${L("Ваши шпионы","Your spies")}</h4>`+(s.spies.length?`<table><tr><th>${L("Шпион","Spy")}</th><th>${L("Где","Where")}</th><th>${L("Уровень","Level")}</th><th>${L("Верность","Loyalty")}</th><th></th></tr>`+s.spies.map(x=>`<tr><td>${x.name}</td><td>${x.kind==="co"?"🏢 "+((COMP.find(c=>c.id===x.tgt)||{}).n||x.tgt):"🏛 "+nm(x.tgt)}</td><td>${skl(x.skill)}</td><td>${Math.round(x.loyal)}%</td><td><button onclick="sbDismissSpy(${x.id})">${L("Отозвать","Recall")}</button></td></tr>`).join("")+`</table>`:`<div class="info">${L("Шпионов нет.","No spies.")}</div>`)+
   `<h4>${L("Вербовка в компаниях","Recruit in companies")}</h4><table>`+cos.map(c=>`<tr><td>${c.n}</td><td>${Math.round(2000*K()*1.3)}</td><td><button onclick="sbRecruit('co','${c.id}')">${L("Завербовать","Recruit")}</button></td></tr>`).join("")+`</table><h4>${L("Вербовка чиновников государств","Recruit state officials")}</h4><table>`+nats.map(n=>`<tr><td>${nm(n)}</td><td>${L("контрразведка","counter-intel")} ${Math.round(strength(n)*100)}%</td><td>${Math.round(3500*K()*(1+strength(n)))}</td><td><button onclick="sbRecruit('state','${n}')">${L("Завербовать","Recruit")}</button></td></tr>`).join("")+`</table>`}
  else if(v==="intel"){h+=s.intel.length?s.intel.map(x=>`<div style="margin:4px 0">📰 <b>${x.d}</b> · <small>${x.src}</small><br>${x.t}</div>`).join(""):`<div class="info">${L("Донесений пока нет: назначьте агентов на разведку и вербуйте шпионов.","No reports yet: assign agents to intel and recruit spies.")}</div>`}
  else if(v==="cases"){const l=s.cases.slice().reverse();h+=l.length?`<table><tr><th>${L("Дело","Case")}</th><th>${L("Потери","Loss")}</th><th>${L("Виновный","Culprit")}</th><th></th></tr>`+l.map(c=>{if(c.type==="theft"){const m=mgr(c.mid);return `<tr><td>${L("Воровство на складе","Warehouse theft")} · ${PORTS[c.city].n}</td><td>${c.loss}</td><td>${c.found?(m?m.name:L("уволен","dismissed")):L("неизвестен","unknown")}</td><td>${c.open?`<button onclick="sbCase(${c.id},'fire')">${L("Уволить","Fire")}</button><button onclick="sbCase(${c.id},'fine')">${L("Штраф","Fine")}</button><button onclick="sbCase(${c.id},'forgive')">${L("Простить","Forgive")}</button>`:"✔"}</td></tr>`}
   return `<tr><td>${L("Диверсия","Sabotage")} · ${PORTS[c.city].n}</td><td>${c.loss}</td><td>${c.found?c.culprit.name:L("ищем…","searching…")}</td><td>${c.open?`<button onclick="sbCase(${c.id},'publish')">${L("Обнародовать","Expose")}</button><button onclick="sbCase(${c.id},'revenge')">${L("Отомстить","Retaliate")}</button><button onclick="sbCase(${c.id},'comp')">${L("Компенсация","Compensation")}</button><button onclick="sbCase(${c.id},'ignore')">${L("Оставить","Leave")}</button>`:c.found?"✔":""}</td></tr>`}).join("")+`</table>`:`<div class="info">${L("Дел нет.","No cases.")}</div>`}
  else if(v==="counter"){h+=window.__sbCounter?window.__sbCounter():""}else if(v==="smug"){h+=window.__sbSmug?window.__sbSmug():""}else if(v==="ops"){const act=PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&!PORTS[i].inland&&!isOwn(i)&&!PORTS[i].pirate),sel=`<select id="sbOpCity">${act.map(i=>`<option value="${i}">${PORTS[i].n} (${nm(PORTS[i].nat)})</option>`).join("")}</select>`;const y=curY(),cos=COMP.filter(c=>y>=c.y0&&y<=c.y1),nats=[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!=="YOU"&&p.nat!=="AS").map(p=>p.nat))],ns=id=>`<select id="${id}">${nats.map(n=>`<option value="${n}">${nm(n)}</option>`).join("")}</select>`;
   h+=`<div class="srow">${L("Сила операций","Operation strength")}: ${agentsOps()}</div><div class="srow">${sel}<button onclick="sbOp('fire',document.getElementById('sbOpCity').value)">🔥 ${L("Поджечь склады","Burn warehouses")} (${Math.round(4000*K())})</button><button onclick="sbOp('prod',document.getElementById('sbOpCity').value)">🏭 ${L("Сорвать производство","Disrupt production")} (${Math.round(3500*K())})</button></div><div class="srow"><select id="sbOpCo">${cos.map(c=>`<option value="${c.id}">${c.n}</option>`).join("")}</select><button onclick="sbOp('co',document.getElementById('sbOpCo').value)">💣 ${L("Подорвать компанию","Undermine the company")} (${Math.round(6000*K())})</button></div><div class="srow">${ns("sbOpA")} ⚔ ${ns("sbOpB")}<button onclick="sbOp('war',document.getElementById('sbOpA').value,document.getElementById('sbOpB').value)">${L("Стравить государства","Set states at war")} (${Math.round(10000*K())})</button></div><div class="srow">${ns("sbOpC")}<button onclick="sbOp2('coup',document.getElementById('sbOpC').value)">🔔 ${L("Организовать переворот","Stage a coup")} (${Math.round(12000*K())})</button></div><div class="srow">${ns("sbOpD")} ✂ ${ns("sbOpE")}<button onclick="sbOp2('breaktr',document.getElementById('sbOpD').value,document.getElementById('sbOpE').value)">${L("Расторгнуть договор","Break the treaty")} (${Math.round(7000*K())})</button><button onclick="sbOp2('embargo',document.getElementById('sbOpD').value,document.getElementById('sbOpE').value)">🚫 ${L("Эмбарго","Embargo")} (${Math.round(8000*K())})</button></div>`}
  else{const nats=[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!=="YOU"&&p.nat!=="AS").map(p=>p.nat))];h+=`<table><tr><th>${L("Государство","State")}</th><th>${L("Контрразведка","Counter-intel")}</th><th>${L("Репутация","Reputation")}</th><th>${L("Наши шпионы","Our spies")}</th><th>${L("Месть до","Revenge until")}</th></tr>`+nats.map(n=>`<tr><td>${nm(n)}</td><td>${Math.round(strength(n)*100)}%</td><td>${Math.round((window.__rep&&window.__rep.of(n))||0)}</td><td>${spiesIn(n)}</td><td>${(s.retal[n]||0)>S.day?dateStr(s.retal[n]):"—"}</td></tr>`).join("")+`</table>`}
  return h}
 window.__sbx={rWar,rEvent,rRuler,addIntel,skillSum,payX,sb,needOps,spiesIn,strength,opFail,opRollPub:opRoll};
 window.openSB=function(){dlg("sb",sbHtml(),980)};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"){if(d.dataset.kind==="sb")openSB();else if(d.dataset.kind==="crew")openCrew()}}catch(e){}return r};
 /* кнопка в мэрии для мэра/губернатора/правителя */

 /* ---------- лицензии на каждое производство ---------- */
 window.__bizLic=(i,id)=>{try{if(S.mayor&&S.mayor.port==i)return true;if(S.lic&&S.lic.biz&&S.lic.biz[i])return true;if(S.lic&&S.lic.bz&&S.lic.bz[i]&&S.lic.bz[i][id])return true;if(S.biz&&S.biz[i]&&S.biz[i].some(e=>e.id===id))return true}catch(e){}return false};
 const bizPrice=(b,i)=>Math.round(1200*K()*(1+PORTS[i].wealth/80)*(.6+b.cost/16000)/10)*10;
 window.buyBizLic=function(id){const i=S.port,b=BIZ.find(x=>x.id===id);if(!b||!S.offices[i]){log(L("Лицензия выдаётся при наличии вашего склада в городе.","The licence is issued if you have a warehouse in the city."),"bad");return}if(window.__bizLic(i,id))return;const c=bizPrice(b,i);if(!payGold(c,i)){log(L("Не хватает золота на лицензию.","Not enough gold for the licence."),"bad");return}S.lic=S.lic||{biz:{},bank:{}};S.lic.bz=S.lic.bz||{};(S.lic.bz[i]=S.lic.bz[i]||{})[id]=1;log("📜 "+PORTS[i].n+": "+L("лицензия на «"+b.n+"» ("+c+").","licence for “"+b.n+"” ("+c+")."),"good");try{sfx.coin()}catch(e){}redraw()};
 window.__bizLicBlock=function(){const i=S.port;let h=`<h4>🏭 ${L("Лицензии на производства","Production licences")}</h4>`;if(!S.offices[i])return h+`<div class="info">${L("Нужен ваш склад в этом городе.","You need your warehouse in this city.")}</div>`;
  const all=BIZ.filter(b=>bizAllowed(b,i)),have=all.filter(b=>window.__bizLic(i,b.id)),need=all.filter(b=>!window.__bizLic(i,b.id));h+=`<div class="info">${L("Есть лицензий","Held")}: ${have.length} ${L("из","of")} ${all.length}</div>`;
  if(need.length)h+=`<table><tr><th>${L("Производство","Production")}</th><th>${L("Выпуск","Output")}</th><th>${L("Цена","Price")}</th><th></th></tr>`+need.map(b=>`<tr><td>${b.n}</td><td>${GOODS[b.out][0]}</td><td>${bizPrice(b,i)}</td><td><button onclick="buyBizLic('${b.id}')">${L("Купить","Buy")}</button></td></tr>`).join("")+`</table>`;return h};
 window.__bizFilter=function(html){const i=S.port;let h=html.replace(/<tr>(?:(?!<\/tr>).)*?buildBiz\('([^']+)'\)">Построить(?:(?!<\/tr>).)*?<\/tr>/gs,(m,id)=>window.__bizLic(i,id)?m:"");const parts=h.split(/(?=<h4>)/);h=parts.filter(p=>!p.startsWith("<h4>")||p.includes("<td")).join("");return `<div class="srow">📜 ${L("Строить можно только то, на что есть лицензия.","You can build only what you hold a licence for.")} <button onclick="closeDlg();WIN.tab='hall';renderWin()">${L("В мэрию","To the city hall")}</button></div>`+h};
})();

/* ===== ВОЙНЫ ПО ВАШЕЙ ВОЛЕ И ПОВСТАНЦЫ В КОЛОНИЯХ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const nm=n=>(typeof NATN!=="undefined"&&NATN[n])||n;
 const rep=(n,d)=>{if(window.__rep)window.__rep.add(n,d)};
 const dlg=(kind,html,w)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:${w||860}px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 try{if(!NATN.FA){NATN.FA="Свободная Африка";SHIPDB.FA=JSON.parse(JSON.stringify(SHIPDB.AR));SHIPDB0.FA=JSON.parse(JSON.stringify(SHIPDB0.AR))}}catch(e){}
 const chron=t=>{(S.chron=S.chron||[]).push({d:dateStr(S.day),t})};
 /* ---------- войны, разожжённые службой безопасности ---------- */
 const portsOf=n=>PORTS.filter(p=>!p.off&&!p.pirate&&p.nat===n);
 const power=n=>portsOf(n).reduce((s,p)=>s+8+p.wealth*.5,0)*(STRONG.includes(n)?1.35:1);
 function endOpen(w){w.ek=nowK();altS().ver++;AWC.day=-1}
 function openWarsMonth(){const k=nowK(),a=altS();(S.rwars||[]).forEach(w=>{if(!w.open||k>=w.ek)return;const A=w.a[0],B=w.b[0];if(!A||!B)return endOpen(w);const mo=k-(w.m0||w.sk);
   if(a.gone[A]||a.gone[B]||!portsOf(A).length||!portsOf(B).length)return endOpen(w);
   const pa=power(A),pb=power(B),pw=clamp(pa/(pa+pb)+.03*(w.score||0),.1,.9);w.score=clamp((w.score||0)+(Math.random()<pw?1:-1),-6,6);
   const win=w.score>0?A:B,lose=w.score>0?B:A,ad=Math.abs(w.score);
   if(ad>=2&&Math.random()<(portsOf(lose).length<=3?.5:.3))flipPort([win],[lose],L("Итог кампании в войне «"+w.n+"»","Campaign result in the war “"+w.n+"”"));
   if(!portsOf(lose).filter(p=>!isOwn(PORTS.indexOf(p))).length){endOpen(w);const m=L("Война «"+w.n+"» окончена: «"+nm(lose)+"» разгромлена.","The war “"+w.n+"” is over: “"+nm(lose)+"” was crushed.");log("📜 "+m,"hist");chron(m);return}
   })}

 function peaceDaily(){const k=nowK(),a=altS();warsNow().list.slice().forEach(w=>{if(a.ended[w.id])return;const A=w.a[0],B=w.b[0];if(!A||!B)return;
   const open=(S.rwars||[]).find(x=>x.id===w.id&&x.open),dur=Math.max(0,k-w.sk);let h=.0005*(1+Math.min(2,dur/48));if(open)h*=1+.12*Math.abs(open.score||0);if(Math.random()>=h)return;
   let extra="";if(open){const ad=Math.abs(open.score||0),win=open.score>0?open.a[0]:open.b[0],lose=open.score>0?open.b[0]:open.a[0];if(ad>=3&&portsOf(lose).filter(p=>!isOwn(PORTS.indexOf(p))).length>2){const n=1+Math.floor(Math.random()*2);for(let q=0;q<n;q++)flipPort([win],[lose],L("Условия мира","Peace terms"));extra=L(" на условиях «"+nm(win)+"»"," on the terms of “"+nm(win)+"”")}endOpen(open)}
   else{a.ended[w.id]={k:nowK()};a.ver++;AWC.day=-1}
   const m=L("Правители договорились"+extra+": война «"+w.n+"» окончена"+(dur>0?" (шла "+(dur>=12?Math.floor(dur/12)+" г. ":"")+(dur%12?dur%12+" мес.":"")+")":" (спустя считанные дни)")+".","The rulers came to terms"+extra+": the war “"+w.n+"” is over.");log("🕊 "+m,"hist");chron(m)});(S.rwars||[]).forEach(w=>{if(w.open&&nowK()<w.ek&&(!w.a[0]||!w.b[0]||a.gone[w.a[0]]||a.gone[w.b[0]]))endOpen(w)})}

 /* ---------- повстанцы ---------- */
 const COLP=["EN","NL","ES","PT","FR","DK","SE","RU","IT","HA","OT"],CREG=["A","Z","I","C","W"];
 const isCol=i=>{const p=PORTS[i];return !!p&&!p.off&&!p.pirate&&COLP.includes(p.nat)&&CREG.includes(p.r)&&!isOwn(i)};
 window.__colonyHere=()=>{try{return isCol(S.port)&&!SAIL}catch(e){return false}};
 const keyOf=i=>PORTS[i].nat+"|"+PORTS[i].r;
 const grp=key=>{const [n,r]=key.split("|");return PORTS.map((p,i)=>i).filter(i=>!PORTS[i].off&&PORTS[i].nat===n&&PORTS[i].r===r&&isCol(i))};
 const need=key=>{const [n]=key.split("|"),c=grp(key).length;return Math.max(150,Math.round(c*55*(STRONG.includes(n)?1.35:1)*(1+Math.max(0,curY()-1640)/250)))};
 const WT={21:3,22:2.4,55:3,56:25,57:80,39:2,38:1.5,27:1.2,7:.6,53:1.2,5:.5,74:.3,2:.25,31:.25,32:.25,33:.25,34:.25,35:.25,3:.2,1:.2};
 const reb=key=>{S.reb=S.reb||{};return S.reb[key]=S.reb[key]||{str:0,phase:0,months:0,heat:0,sent:0,done:null,cool:0}};
 function freeNat(nat,r,i){const p=PORTS[i];if(r==="Z")return nat==="EN"&&p.lat>=24?"US":nat==="PT"?"BR":"LA";if(r==="W")return"AR";if(r==="A")return"FA";if(r==="I")return p.lon>=93?"SEA":"IN";return p.lon>125?"JP":"CN"}
 const expose=(key,val)=>{const [n]=key.split("|"),m=reb(key),R=need(key),p=.06+Math.min(.25,val/R*.8);m.sent=S.day;if(Math.random()<p){m.heat++;rep(n,-15);log("🕵 "+L("Ваша помощь повстанцам раскрыта: «"+nm(n)+"» ожесточила репрессии (репутация −15).","Your help to the rebels was discovered: “"+nm(n)+"” stepped up repression (reputation −15)."),"bad")}}
 window.rebGive=function(j,n){const i=S.port;if(!isCol(i))return;const key=keyOf(i),m=reb(key);if(m.done==="free")return;if(S.day<(m.cool||0)&&m.done==="crushed")return;const q=Math.min(n,S.cargo[j]||0),w=WT[j];if(!q||!w)return;S.cargo[j]-=q;const v=q*w;m.str+=v;log("✊ "+L("Повстанцам передано: "+GOODS[j][0]+" "+q+".","Delivered to the rebels: "+GOODS[j][0]+" "+q+"."),"good");expose(key,v);redraw()};
 window.rebGold=function(x){const i=S.port;if(!isCol(i))return;const key=keyOf(i),m=reb(key);x=Math.round(x*K());if(!payGold(x,i)){log(L("Не хватает золота.","Not enough gold."),"bad");return}const v=x*.03;m.str+=v;log("✊ "+L("Повстанцам передано золото: "+x+".","Gold given to the rebels: "+x+"."),"good");expose(key,v);redraw()};
 window.rebGuns=function(n){const i=S.port;if(!isCol(i))return;const s=S.ship;if(!s||s.none||s.guns-n<2){log(L("На корабле должно остаться хотя бы 2 пушки.","At least 2 guns must remain aboard."),"bad");return}const key=keyOf(i),m=reb(key);s.guns-=n;const v=25*n;m.str+=v;log("✊ "+L("Повстанцам передано пушек: "+n+".","Guns given to the rebels: "+n+"."),"good");expose(key,v);redraw()};
 function rebHtml(){const i=S.port,key=keyOf(i),m=reb(key),R=need(key),pc=Math.round(Math.min(150,m.str/R*100));const st=m.done==="free"?L("колония освобождена","colony liberated"):m.phase===1?L("идёт восстание","uprising in progress"):L("подпольное движение","underground movement");
  let h=`<h3>✊ ${L("Повстанцы","Rebels")}: ${nm(PORTS[i].nat)} · ${REG[PORTS[i].r].n}</h3><div class="srow">${L("Состояние","Status")}: <b>${st}</b> · ${L("силы","strength")} ${Math.round(m.str)}/${R} (${pc}%) · ${L("месяцев","months")} ${m.months}${m.heat?` · ${L("репрессии","repression")} ×${(1+.25*m.heat).toFixed(2)}`:""}</div><div style="background:#223;border:1px solid #556;height:12px;border-radius:6px;overflow:hidden"><div style="width:${Math.min(100,pc)}%;height:100%;background:${pc>=100?"#4c4":pc>=30?"#ec4":"#c55"}"></div></div>`;
  if(m.done==="free")return h+`<div class="info">${L("Страна свободна.","The country is free.")}</div>`;if(m.done==="crushed"&&S.day<(m.cool||0))return h+`<div class="info">${L("Восстание подавлено. Новое движение возможно после "+dateStr(m.cool)+".","The uprising was crushed. A new movement is possible after "+dateStr(m.cool)+".")}</div>`;
  const rows=Object.keys(WT).map(Number).filter(j=>(S.cargo[j]||0)>0&&goodOn(j));h+=`<h4>${L("Передать с корабля","Deliver from the ship")}</h4>`+(rows.length?`<table><tr><th>${L("Товар","Goods")}</th><th>${L("На борту","Aboard")}</th><th>${L("Сила за единицу","Strength per unit")}</th><th></th></tr>`+rows.map(j=>`<tr><td>${GOODS[j][0]}</td><td>${S.cargo[j]}</td><td>${WT[j]}</td><td><button onclick="rebGive(${j},10)">10</button><button onclick="rebGive(${j},50)">50</button><button onclick="rebGive(${j},9999)">${L("всё","all")}</button></td></tr>`).join("")+`</table>`:`<div class="info">${L("На борту нет нужных товаров: оружие, порох, боеприпасы, лошади, лекарства, сталь, зерно, сукно…","No useful goods aboard: arms, powder, ammunition, horses, medicine, steel, grain, cloth…")}</div>`);
  h+=`<div class="srow"><b>${L("Золото","Gold")}:</b> <button onclick="rebGold(500)">500</button><button onclick="rebGold(2000)">2000</button><button onclick="rebGold(10000)">10000</button> <b>${L("Пушки с корабля","Guns from the ship")} (${S.ship.guns||0}):</b> <button onclick="rebGuns(1)">1</button><button onclick="rebGuns(3)">3</button></div>`;
  const all=Object.keys(S.reb||{}).filter(k=>S.reb[k].str>0||S.reb[k].phase||S.reb[k].done);if(all.length)h+=`<h4>${L("Все движения","All movements")}</h4><table><tr><th>${L("Колонии","Colonies")}</th><th>${L("Сила","Strength")}</th><th>${L("Состояние","Status")}</th></tr>`+all.map(k=>{const q=S.reb[k],[n,r]=k.split("|");return `<tr><td>${nm(n)} · ${REG[r].n}</td><td>${Math.round(q.str)}/${need(k)}</td><td>${q.done==="free"?"✔ "+L("свободна","free"):q.done==="crushed"?"✖ "+L("подавлено","crushed"):q.phase?L("восстание","uprising"):L("подполье","underground")}</td></tr>`}).join("")+`</table>`;return h}
 window.openRebels=function(){if(!window.__colonyHere()){return}dlg("reb",rebHtml(),860)};
 function rebMonth(){if(!S.reb)return;const k=nowK();Object.keys(S.reb).forEach(key=>{const m=S.reb[key];if(m.done==="free")return;const ps=grp(key);if(!ps.length)return;const [n,r]=key.split("|"),R=need(key);
   if(m.done==="crushed"){if(S.day>=(m.cool||0)){m.done=null}else return}
   if(m.str<=0&&!m.phase)return;m.months++;const strong=STRONG.includes(n)?1:.55,war=atWar(n)?.6:1,heat=1+.25*(m.heat||0);
   if(!m.phase){m.str=Math.max(0,m.str*.97-R*.008*strong*war*heat);if(m.str>=.3*R){m.phase=1;m.months=0;const t=L("В колониях «"+nm(n)+"» ("+REG[r].n+") вспыхнуло восстание!","An uprising broke out in the colonies of “"+nm(n)+"” ("+REG[r].n+")!");log("✊ "+t,"hist");chron(t);ps.forEach(i=>{PORTS[i].wealth=Math.max(5,PORTS[i].wealth-.5)})}}
   else{m.str=Math.max(0,m.str*.95-R*.025*strong*war*heat*(1+m.months/8));ps.forEach(i=>{PORTS[i].wealth=Math.max(5,PORTS[i].wealth-.2)});
    if(m.str>=R){const a=altS();a.moved=a.moved||{};ps.forEach(i=>{const nn=freeNat(n,r,i);PORTS[i].nat=nn;a.moved[i]=nn});m.done="free";m.phase=0;const gift=R*5;(S.co&&0)||(S.gold+=gift);const t=L("Колонии «"+nm(n)+"» ("+REG[r].n+") освободились! Благодарные повстанцы выплатили вам "+gift+".","The colonies of “"+nm(n)+"” ("+REG[r].n+") are free! The grateful rebels paid you "+gift+".");log("🎉 "+t,"good");chron(t);rep(freeNat(n,r,ps[0]),30);rep(n,-10);AWC.day=-1;try{altS().ver++}catch(e){}}
    else if(m.str<R*.06||m.months>=36){m.done="crushed";m.phase=0;m.str=0;m.cool=S.day+730;ps.forEach(i=>{PORTS[i].wealth=Math.max(5,PORTS[i].wealth-2)});const t=L("Восстание в колониях «"+nm(n)+"» ("+REG[r].n+") подавлено.","The uprising in the colonies of “"+nm(n)+"” ("+REG[r].n+") was crushed.");log("✊ "+t,"bad");chron(t);if(m.heat>0)rep(n,-10)}}})}
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over){peaceDaily();if(dateOf(S.day).d===1){openWarsMonth();rebMonth()}}}catch(e){}return r};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"&&d.dataset.kind==="reb")openRebels()}catch(e){}return r};
})();

window.__wq=j=>{try{const o=S.offices[S.port];return o&&o.stock[j]?Math.floor(o.stock[j].q):0}catch(e){return 0}};
window.__take=(j,n)=>{let k=Math.min(n,S.cargo[j]||0);S.cargo[j]-=k;const rest=n-k,o=S.offices&&S.offices[S.port];if(rest>0&&o&&o.stock[j]){const st=o.stock[j],q=Math.min(rest,Math.floor(st.q));st.q-=q;if(!st.q)st.target=0;k+=q}return k};

/* ===== ВИД ГОРОДА-ПОРТА ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const W=720,H=130;
 const hash=s=>{let h=2166136261;s=String(s);for(let k=0;k<s.length;k++){h^=s.charCodeAt(k);h=Math.imul(h,16777619)}return h>>>0};
 const pick=(R,a)=>a[Math.floor(R()*a.length)];
 const poly=(c,pts,col,a)=>{c.globalAlpha=a==null?1:a;c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.globalAlpha=1};
 const rect=(c,x,y,w,h,col,a)=>{c.globalAlpha=a==null?1:a;c.fillStyle=col;c.fillRect(x,y,w,h);c.globalAlpha=1};
 const circ=(c,x,y,r,col,a,from,to)=>{c.globalAlpha=a==null?1:a;c.fillStyle=col;c.beginPath();c.arc(x,y,r,from||0,to||7);c.fill();c.globalAlpha=1};
 const line=(c,x1,y1,x2,y2,col,w,a)=>{c.globalAlpha=a==null?1:a;c.strokeStyle=col;c.lineWidth=w||1;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.globalAlpha=1};
 const EF={era:0,tier:1};
 const mixc=(a,b,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));try{const A=p(a),B=p(b);return "#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}catch(e){return a}};
 const STY={
  EN:{w:["#a8624a","#b87a5c","#8f5a46","#c9a27a"],r:["#4a4f5a","#5a4a42"],k:"gable",lm:"church"},
  NL:{w:["#a4523c","#8c4a38","#b8704e","#d9c7a0"],r:["#3e3a40","#5a3d36"],k:"step",tall:1,lm:"mill"},
  ES:{w:["#f0e2c0","#e6d3a2","#f4ead2"],r:["#b5522f","#a9482a","#c4633c"],k:"hip",lm:"cathedral"},
  PT:{w:["#f6f1e4","#efe6cf","#f3ead8"],r:["#c0572f","#b04a28"],k:"hip",lm:"twin",acc:"#2f6ea8"},
  FR:{w:["#efe6d0","#e4d8bc","#f2ecdc"],r:["#4b5870","#56627a"],k:"mansard",lm:"chateau"},
  IT:{w:["#e8c89a","#d9a870","#efd6a8"],r:["#b6502e","#c25a35"],k:"hip",lm:"campanile"},
  HA:{w:["#9a4c3a","#a85a46","#8a4234"],r:["#3a3a44"],k:"step",tall:1,lm:"gothic"},
  SE:{w:["#b04a3a","#d8b04a","#e8e0cc","#4a6a9a"],r:["#3a3a3a","#5a4a3a"],k:"gable",lm:"spire"},
  DK:{w:["#c85a42","#e0c060","#efe6d2","#6a8aa8"],r:["#4a4040"],k:"gable",lm:"spire"},
  RU:{w:["#efe8d8","#c9a26a","#b88a58","#9a6a40"],r:["#4a7a5a","#7a4a3a"],k:"gable",lm:"onion"},
  OT:{w:["#f2ead6","#e8d8b0","#f6f0e0"],r:["#b6342a","#d0a040","#9a3a30"],k:"flat",lm:"mosque"},
  AR:{w:["#e0c690","#d4b078","#e8d4a4"],r:["#c8a870"],k:"flat",lm:"mosque"},
  IN:{w:["#e8a8a0","#e8c8a0","#d98a70","#f2e6d0"],r:["#c8503a","#d8a040"],k:"flat",lm:"temple"},
  SEA:{w:["#9a7a4a","#8a6a3a","#a8884e"],r:["#c8a850","#b89840"],k:"thatch",stilt:1,lm:"pagoda3"},
  CN:{w:["#b83a30","#c8502a","#d8c4a0"],r:["#4a4f58","#3e444c"],k:"curve",lm:"pagoda"},
  JP:{w:["#d8c8a8","#c8b48e","#a8885a"],r:["#44484c","#3a3e44"],k:"curve",lm:"castle"},
  PI:{w:["#7a5a3a","#8a6a44","#6a4a30"],r:["#5a4030","#4a3a2a"],k:"shack",lm:"palisade"},
  US:{w:["#efe6d0","#d9c8a0","#a8483a","#e8e0e0"],r:["#4a4f58","#6a4a3a"],k:"gable",lm:"church"},
  BR:{w:["#f2e0a0","#e8c8a0","#f0e8d0","#a8d0c0"],r:["#c0572f"],k:"hip",lm:"twin"},
  LA:{w:["#f0d8a0","#e8b890","#f2e8d0"],r:["#b5522f"],k:"hip",lm:"cathedral"},
  FA:{w:["#b89868","#a88858","#c8a878"],r:["#8a7040","#a08850"],k:"thatch",lm:"fort"}};
 const styOf=nat=>{if(nat==="YOU"&&typeof S!=="undefined"&&S&&S.state)nat=S.state.mother||"EN";return STY[nat]||STY.EN};
 function house(c,x,b,w,h,st,R,snow,a){
  let wc=EF.era>=2?mixc(pick(R,st.w),"#7a7a7a",.1*(EF.era-1)):pick(R,st.w),rc=pick(R,st.r);
  if(EF.mat===0){wc=mixc(wc,"#8a6a44",.7);rc=mixc(rc,"#6a4a2a",.55)}else if(EF.mat===2)wc=mixc(wc,"#a0a0a0",.2);else if(EF.mat===3)wc=mixc(wc,"#d8d4c8",.25);
  if(st.stilt){for(const k of[0,.5,1])line(c,x+w*k,b,x+w*k,b+7,"#4a3418",1.5,a)}
  rect(c,x,b-h,w,h,wc,a);rect(c,x+w*.72,b-h,w*.28,h,"#000",.1*(a||1));
  if(EF.mat===0){for(let y=b-h+3;y<b-1;y+=3)line(c,x,y,x+w,y,"#000",.6,.14*(a||1))}
  else if(EF.mat===1){rect(c,x+w*.33,b-h,1.2,h,"#4a3018",.55*(a||1));rect(c,x+w*.66,b-h,1.2,h,"#4a3018",.55*(a||1));rect(c,x,b-h*.5,w,1.2,"#4a3018",.5*(a||1))}
  else if(EF.mat>=2){for(let y=b-h+4;y<b-1;y+=4){line(c,x,y,x+w,y,"#000",.5,.16*(a||1));for(let q=((y/4)|0)%2?3:6;q<w;q+=7)line(c,x+q,y,x+q,y+4,"#000",.5,.12*(a||1))}if(EF.mat===3){rect(c,x-1,b-h-1,w+2,2.2,"#efe6d0",a);rect(c,x,b-h,2,h,"#efe6d0",.8*(a||1));rect(c,x+w-2,b-h,2,h,"#efe6d0",.8*(a||1))}}
  const t=b-h;
  if(st.k==="gable")poly(c,[[x-2,t],[x+w/2,t-w*.5],[x+w+2,t]],rc,a);
  else if(st.k==="step"){const s=w/6;poly(c,[[x,t],[x,t-s*.6],[x+s,t-s*.6],[x+s,t-s*1.2],[x+2*s,t-s*1.2],[x+2*s,t-s*1.8],[x+4*s,t-s*1.8],[x+4*s,t-s*1.2],[x+5*s,t-s*1.2],[x+5*s,t-s*.6],[x+w,t-s*.6],[x+w,t]],wc,a);line(c,x,t,x+w,t,rc,2,a)}
  else if(st.k==="hip")poly(c,[[x-2,t],[x+w+2,t],[x+w*.82,t-w*.3],[x+w*.18,t-w*.3]],rc,a);
  else if(st.k==="mansard"){poly(c,[[x-1,t],[x+w*.12,t-w*.28],[x+w*.88,t-w*.28],[x+w+1,t]],rc,a);rect(c,x+w*.4,t-w*.2,w*.2,w*.18,wc,a)}
  else if(st.k==="flat"){rect(c,x-1,t-2,w+2,3,rc,a);if(R()<.3)circ(c,x+w/2,t-2,w*.26,rc,a,Math.PI,0)}
  else if(st.k==="curve"){c.globalAlpha=a==null?1:a;c.fillStyle=rc;c.beginPath();c.moveTo(x-6,t+1);c.quadraticCurveTo(x+w*.25,t-2,x+w/2,t-w*.34);c.quadraticCurveTo(x+w*.75,t-2,x+w+6,t+1);c.closePath();c.fill();c.globalAlpha=1}
  else if(st.k==="thatch")poly(c,[[x-4,t+1],[x+w/2,t-w*.62],[x+w+4,t+1]],rc,a);
  else if(st.k==="yurt"){circ(c,x+w/2,t,w*.5,wc,a,Math.PI,0);poly(c,[[x+w*.1,t-w*.25],[x+w/2,t-w*.62],[x+w*.9,t-w*.25]],rc,a)}
  else if(st.k==="round"){poly(c,[[x-3,t+1],[x+w/2,t-w*.7],[x+w+3,t+1]],rc,a)}
  else if(st.k==="chalet"){poly(c,[[x-5,t+2],[x+w/2,t-w*.34],[x+w+5,t+2]],rc,a);rect(c,x+w*.15,t+4,w*.7,2,"#5a3a20",.6*(a||1))}
  else poly(c,[[x-2,t+2],[x+w+2,t-5],[x+w+2,t-2],[x-2,t+4]],rc,a);
  if(snow)rect(c,x-1,t-(st.k==="gable"?w*.38:2),w+2,2,"#f4f8fb",.9*(a||1));
  const rows=Math.max(1,Math.floor(h/11)),cols=Math.max(1,Math.floor(w/9));
  for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)rect(c,x+(q+.5)*w/cols-1.5,t+3+r*10,3,4,(EF.night&&R()<.75)||(EF.dusk&&R()<.35)?"#ffd66a":"#2d3a4a",.8*(a||1));
  rect(c,x+w/2-2,b-6,4,6,"#3a2a1a",.7*(a||1));
  if(EF.era>=2&&R()<.3&&st.k!=="thatch"&&st.k!=="yurt"&&st.k!=="round"){rect(c,x+w*.7,t-w*.3-6,3,8,"#6a3a2a",a);for(let q=0;q<2;q++)circ(c,x+w*.7+1.5-q*2,t-w*.3-8-q*5,2+q,"#aaa",.45*(a||1))}}
 function flag(c,x,y,nat){try{c.strokeStyle="#2a1a08";c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-12);c.stroke();drawFlag(c,{nat:nat,flag:"#c22"},x+11,y-12,0)}catch(e){}}
 function landmark(c,kind,x,b,s,st,nat,snow){const wc=st.w[0],rc=st.r[0];
  if(kind==="church"){rect(c,x,b-18*s,34*s,18*s,wc);poly(c,[[x-1,b-18*s],[x+17*s,b-30*s],[x+35*s,b-18*s]],rc);rect(c,x+34*s,b-40*s,10*s,40*s,wc);poly(c,[[x+33*s,b-40*s],[x+39*s,b-62*s],[x+45*s,b-40*s]],rc);line(c,x+39*s,b-62*s,x+39*s,b-69*s,"#d8c070",1.5);rect(c,x+37*s,b-34*s,4*s,6*s,"#2d3a4a")}
  else if(kind==="cathedral"){rect(c,x,b-16*s,50*s,16*s,wc);rect(c,x+14*s,b-30*s,22*s,14*s,wc);circ(c,x+25*s,b-30*s,13*s,rc,1,Math.PI,0);rect(c,x+23*s,b-50*s,4*s,8*s,"#e8d8a0");poly(c,[[x+22*s,b-50*s],[x+25*s,b-58*s],[x+28*s,b-50*s]],rc);rect(c,x-6*s,b-36*s,9*s,36*s,wc);rect(c,x+47*s,b-36*s,9*s,36*s,wc);poly(c,[[x-7*s,b-36*s],[x-1.5*s,b-48*s],[x+4*s,b-36*s]],rc);poly(c,[[x+46*s,b-36*s],[x+51.5*s,b-48*s],[x+57*s,b-36*s]],rc)}
  else if(kind==="twin"){rect(c,x,b-20*s,40*s,20*s,wc);rect(c,x,b-44*s,10*s,44*s,wc);rect(c,x+30*s,b-44*s,10*s,44*s,wc);poly(c,[[x-1,b-44*s],[x+5*s,b-58*s],[x+11*s,b-44*s]],rc);poly(c,[[x+29*s,b-44*s],[x+35*s,b-58*s],[x+41*s,b-44*s]],rc);poly(c,[[x+10*s,b-20*s],[x+20*s,b-30*s],[x+30*s,b-20*s]],"#f4ead2");rect(c,x+17*s,b-12*s,6*s,12*s,st.acc||"#3a2a1a")}
  else if(kind==="campanile"){rect(c,x,b-56*s,12*s,56*s,"#b6603a");rect(c,x+1*s,b-62*s,10*s,6*s,"#e8d8a0");poly(c,[[x-1,b-62*s],[x+6*s,b-78*s],[x+13*s,b-62*s]],"#4a8a6a");for(let k=0;k<3;k++)rect(c,x+4*s,b-52*s+k*14*s,4*s,7*s,"#2d3a4a");rect(c,x+14*s,b-20*s,34*s,20*s,wc);circ(c,x+31*s,b-20*s,11*s,rc,1,Math.PI,0)}
  else if(kind==="gothic"){rect(c,x,b-24*s,36*s,24*s,wc);for(const q of[2,24]){rect(c,x+q*s,b-52*s,10*s,52*s,wc);poly(c,[[x+(q-1)*s,b-52*s],[x+(q+5)*s,b-82*s],[x+(q+11)*s,b-52*s]],rc)}rect(c,x+14*s,b-14*s,8*s,14*s,"#3a2a1a")}
  else if(kind==="spire"){rect(c,x,b-16*s,26*s,16*s,wc);rect(c,x+8*s,b-34*s,10*s,18*s,wc);poly(c,[[x+7*s,b-34*s],[x+13*s,b-62*s],[x+19*s,b-34*s]],"#4a9a8a");line(c,x+13*s,b-62*s,x+13*s,b-68*s,"#d8c070",1.5)}
  else if(kind==="onion"){rect(c,x,b-20*s,34*s,20*s,"#f4efe4");const cols=["#2f6a9a","#c8a030","#3a8a5a","#b83a30"];[[17,-20,9],[3,-18,5],[31,-18,5]].forEach(([q,y,r],k)=>{rect(c,x+(q-2)*s,b+(y-8)*s,4*s,8*s,"#f4efe4");circ(c,x+q*s,b+(y-10)*s,r*s,cols[k%4]);poly(c,[[x+(q-r*.5)*s,b+(y-14)*s],[x+q*s,b+(y-14-r*1.5)*s],[x+(q+r*.5)*s,b+(y-14)*s]],cols[k%4]);line(c,x+q*s,b+(y-14-r*1.5)*s,x+q*s,b+(y-18-r*1.5)*s,"#d8c070",1.2)})}
  else if(kind==="mosque"){rect(c,x,b-16*s,40*s,16*s,wc);circ(c,x+20*s,b-16*s,15*s,rc,1,Math.PI,0);circ(c,x+10*s,b-16*s,7*s,rc,1,Math.PI,0);circ(c,x+30*s,b-16*s,7*s,rc,1,Math.PI,0);for(const q of[-8,46]){rect(c,x+q*s,b-52*s,5*s,52*s,"#f6f0e0");rect(c,x+(q-1)*s,b-40*s,7*s,2*s,"#c8a870");poly(c,[[x+(q-1)*s,b-52*s],[x+(q+2.5)*s,b-62*s],[x+(q+6)*s,b-52*s]],rc)}line(c,x+20*s,b-31*s,x+20*s,b-37*s,"#d8c070",1.5)}
  else if(kind==="temple"){let w0=40*s,y=b;for(let k=0;k<5;k++){rect(c,x+(40*s-w0)/2,y-8*s,w0,8*s,k%2?"#e8c8a0":"#e8a8a0");y-=8*s;w0*=.78}poly(c,[[x+14*s,y],[x+20*s,y-12*s],[x+26*s,y]],"#d8a040");line(c,x+20*s,y-12*s,x+20*s,y-18*s,"#d8a040",1.5)}
  else if(kind==="pagoda"||kind==="pagoda3"){const n=kind==="pagoda"?5:3,col=kind==="pagoda"?"#c8502a":"#c8a850";let y=b,w0=34*s;for(let k=0;k<n;k++){rect(c,x+(34*s-w0)/2+3*s,y-10*s,w0-6*s,10*s,k%2?"#d8c4a0":"#b83a30");c.fillStyle=col;c.beginPath();c.moveTo(x+(34*s-w0)/2-5*s,y-9*s);c.quadraticCurveTo(x+17*s,y-14*s,x+(34*s+w0)/2+5*s,y-9*s);c.lineTo(x+(34*s+w0)/2,y-12*s);c.quadraticCurveTo(x+17*s,y-20*s,x+(34*s-w0)/2,y-12*s);c.closePath();c.fill();y-=11*s;w0*=.84}line(c,x+17*s,y,x+17*s,y-10*s,"#d8c070",1.5)}
  else if(kind==="castle"){rect(c,x,b-12*s,48*s,12*s,"#8a8a86");let w0=36*s,y=b-12*s;for(let k=0;k<3;k++){rect(c,x+(48*s-w0)/2,y-12*s,w0,12*s,"#f2eee4");c.fillStyle="#44484c";c.beginPath();c.moveTo(x+(48*s-w0)/2-5*s,y-11*s);c.quadraticCurveTo(x+24*s,y-17*s,x+(48*s+w0)/2+5*s,y-11*s);c.lineTo(x+(48*s+w0)/2,y-13*s);c.quadraticCurveTo(x+24*s,y-20*s,x+(48*s-w0)/2,y-13*s);c.closePath();c.fill();y-=12*s;w0*=.7}circ(c,x+24*s,y-2*s,2.5*s,"#d8c070")}
  else if(kind==="chateau"){rect(c,x,b-24*s,46*s,24*s,wc);poly(c,[[x-2,b-24*s],[x+6*s,b-32*s],[x+40*s,b-32*s],[x+48*s,b-24*s]],rc);for(const q of[-5,41]){rect(c,x+q*s,b-40*s,10*s,40*s,wc);poly(c,[[x+(q-1)*s,b-40*s],[x+(q+5)*s,b-62*s],[x+(q+11)*s,b-40*s]],rc)}}
  else if(kind==="mill"){poly(c,[[x+4*s,b],[x+22*s,b],[x+19*s,b-32*s],[x+7*s,b-32*s]],"#d9c7a0");poly(c,[[x+6*s,b-32*s],[x+13*s,b-42*s],[x+20*s,b-32*s]],"#5a3d36");const cx=x+13*s,cy=b-30*s;for(let k=0;k<4;k++){const a=k*Math.PI/2+.5;line(c,cx,cy,cx+Math.cos(a)*24*s,cy+Math.sin(a)*24*s,"#6a4a2a",1.6);poly(c,[[cx+Math.cos(a)*8*s,cy+Math.sin(a)*8*s],[cx+Math.cos(a)*24*s,cy+Math.sin(a)*24*s],[cx+Math.cos(a)*24*s+Math.cos(a+1.57)*4*s,cy+Math.sin(a)*24*s+Math.sin(a+1.57)*4*s],[cx+Math.cos(a)*8*s+Math.cos(a+1.57)*4*s,cy+Math.sin(a)*8*s+Math.sin(a+1.57)*4*s]],"#efe6d0",.9)}}
  else if(kind==="palisade"){for(let k=0;k<12;k++){const hh=14*s+((k*7)%5)*s;poly(c,[[x+k*4*s,b],[x+k*4*s,b-hh],[x+k*4*s+2*s,b-hh-3*s],[x+k*4*s+4*s,b-hh],[x+k*4*s+4*s,b]],k%2?"#6a4a30":"#7a5a3a")}rect(c,x+18*s,b-30*s,12*s,16*s,"#5a4030");poly(c,[[x+16*s,b-30*s],[x+24*s,b-38*s],[x+32*s,b-30*s]],"#4a3a2a");circ(c,x+24*s,b-46*s,3,"#111");rect(c,x+24*s-1,b-44*s,2,14*s,"#222")}
  else if(kind==="palace"){rect(c,x,b-22*s,64*s,22*s,"#efe6d0");rect(c,x+22*s,b-34*s,20*s,34*s,"#efe6d0");circ(c,x+32*s,b-34*s,11*s,"#3a7a9a",1,Math.PI,0);rect(c,x+31*s,b-52*s,2*s,7*s,"#d8c070");for(let k=0;k<9;k++){rect(c,x+(3+k*7)*s,b-18*s,2.5*s,10*s,"#2d3a4a",.8)}for(const q of[-4,60]){rect(c,x+q*s,b-30*s,8*s,30*s,"#e4dac0");poly(c,[[x+(q-1)*s,b-30*s],[x+(q+4)*s,b-40*s],[x+(q+9)*s,b-30*s]],"#3a7a9a")}for(let k=0;k<5;k++)rect(c,x+(24+k*3.5)*s,b-10*s,1.5*s,10*s,"#fff")}
  else{rect(c,x,b-18*s,34*s,18*s,wc);for(let k=0;k<5;k++)rect(c,x+k*7*s,b-22*s,4*s,4*s,wc);rect(c,x+24*s,b-34*s,12*s,16*s,wc);for(let k=0;k<2;k++)rect(c,x+24*s+k*8*s,b-38*s,4*s,4*s,wc)}
  if(["castle","chateau","fort","palisade","cathedral","onion","church","palace"].includes(kind))flag(c,x+14*s,b-(kind==="palace"?54:kind==="castle"?44:kind==="palisade"?46:kind==="chateau"?64:kind==="church"?70:kind==="onion"?44:kind==="cathedral"?60:36)*s,nat)}
 function palm(c,x,b,s,R){c.strokeStyle="#6a4a2a";c.lineWidth=2*s;c.beginPath();c.moveTo(x,b);c.quadraticCurveTo(x+4*s*(R()-.5)*2,b-16*s,x+3*s,b-30*s);c.stroke();for(let k=0;k<6;k++){const a=-Math.PI*(.1+.16*k);c.strokeStyle="#2f8a3a";c.lineWidth=2*s;c.beginPath();c.moveTo(x+3*s,b-30*s);c.quadraticCurveTo(x+3*s+Math.cos(a)*10*s,b-30*s+Math.sin(a)*10*s-4*s,x+3*s+Math.cos(a)*18*s,b-30*s+Math.sin(a)*14*s+6*s);c.stroke()}}
 function pine(c,x,b,s,snow){rect(c,x-1*s,b-4*s,2*s,4*s,"#5a3a20");for(let k=0;k<3;k++)poly(c,[[x-(8-k*2)*s,b-4*s-k*8*s],[x,b-16*s-k*8*s],[x+(8-k*2)*s,b-4*s-k*8*s]],snow?"#dfe9ee":"#2f6a4a")}
 function tree(c,x,b,s,col){rect(c,x-1*s,b-8*s,2*s,8*s,"#5a3a20");circ(c,x,b-13*s,7*s,col);circ(c,x-4*s,b-10*s,5*s,col);circ(c,x+4*s,b-10*s,5*s,col)}
 function boat(c,x,y,s,R,y0){const hull="#4a3018",sail=pick(R,["#f4efe4","#efe6cf","#e8dcc0"]);
  if(y0>=1920&&R()<.6){rect(c,x-22*s,y-6*s,44*s,8*s,"#4a5560");rect(c,x-14*s,y-14*s,14*s,8*s,"#c8c8c0");rect(c,x+6*s,y-12*s,3*s,6*s,"#8a2a20");line(c,x+14*s,y-6*s,x+14*s,y-18*s,"#555",1.5);return}
  if(y0>=1840&&R()<.35){poly(c,[[x-20*s,y-4*s],[x+22*s,y-4*s],[x+16*s,y+3*s],[x-16*s,y+3*s]],"#2a2a30");rect(c,x-4*s,y-14*s,5*s,10*s,"#8a2a20");circ(c,x-1*s,y-18*s,3*s,"#999",.6);line(c,x-14*s,y-4*s,x-14*s,y-18*s,"#444",1.2);return}
  poly(c,[[x-18*s,y-3*s],[x+18*s,y-3*s],[x+13*s,y+3*s],[x-13*s,y+3*s]],hull);rect(c,x-12*s,y-6*s,10*s,3*s,hull);
  for(const q of[-9,2,12]){line(c,x+q*s,y-3*s,x+q*s,y-24*s,"#3a2410",1.2);poly(c,[[x+q*s,y-22*s],[x+(q+7)*s,y-10*s],[x+q*s,y-6*s]],sail)}}

 /* ---- постройки игрока ---- */
 function sigOf(i){const o=[];try{const of=S.offices&&S.offices[i];if(of)o.push(of.hq?"oh":"ow");((S.biz&&S.biz[i])||[]).slice(0,5).forEach(e=>o.push("b"+e.id+e.lvl));const cd=S.cd&&S.cd[i];if(cd&&cd.done)Object.keys(cd.done).sort().forEach(k=>o.push("p"+k));if(S.terms&&S.terms.includes(i))o.push("T");if(S.apts&&S.apts.includes(i))o.push("A");if(S.banks&&S.banks[i])o.push("B");if(S.mayor&&S.mayor.port==i)o.push("M")}catch(e){}return o.join(",")}
 function objsOf(i){const o=[];try{const of=S.offices&&S.offices[i];if(of)o.push(of.hq?"hq":"wh");const bs=(S.biz&&S.biz[i])||[];bs.slice(0,5).forEach(e=>{const b=BIZ.find(x=>x.id===e.id);if(b)o.push("biz:"+b.k)});const cd=S.cd&&S.cd[i];if(cd&&cd.done)Object.keys(cd.done).forEach(k=>o.push("p:"+k));if(S.terms&&S.terms.includes(i))o.push("station");if(S.apts&&S.apts.includes(i))o.push("airfield");if(S.banks&&S.banks[i])o.push("bank");if(S.mayor&&S.mayor.port==i)o.push("hall")}catch(e){}return o}
 function smoke(c,x,y,n,s){for(let q=0;q<n;q++)circ(c,x-q*3*s,y-q*7*s,(3+q*1.6)*s,"#9a9a9a",.5-q*.1)}
 function obj(c,kind,x,b,s,ground,R){
  rect(c,x-4,b-1,60*s,8,ground,.9);
  if(kind==="wh"){rect(c,x,b-16*s,46*s,16*s,"#8a5a3a");poly(c,[[x-2,b-16*s],[x+23*s,b-26*s],[x+48*s,b-16*s]],"#4a3a30");for(let k=0;k<3;k++){rect(c,x+(5+k*14)*s,b-11*s,9*s,11*s,"#3a2a1a");}rect(c,x+19*s,b-22*s,8*s,4*s,"#ffd34d")}
  else if(kind==="hq"){rect(c,x,b-24*s,50*s,24*s,"#c9b890");for(let k=0;k<5;k++)rect(c,x+(4+k*9)*s,b-22*s,3*s,22*s,"#efe6d0");poly(c,[[x-2,b-24*s],[x+25*s,b-33*s],[x+52*s,b-24*s]],"#6a4a3a");rect(c,x+20*s,b-46*s,10*s,13*s,"#c9b890");circ(c,x+25*s,b-40*s,3*s,"#fff");poly(c,[[x+19*s,b-46*s],[x+25*s,b-56*s],[x+31*s,b-46*s]],"#6a4a3a");circ(c,x+25*s,b-58*s,2.5*s,"#ffd34d")}
  else if(kind==="biz:pl"){for(let k=0;k<6;k++)poly(c,[[x+k*8*s,b+2],[x+k*8*s+10*s,b-12*s],[x+k*8*s+14*s,b-12*s],[x+k*8*s+4*s,b+2]],k%2?"#4a8a3a":"#6aa84a");rect(c,x+46*s,b-14*s,14*s,12*s,"#e8d8b0");poly(c,[[x+44*s,b-14*s],[x+53*s,b-22*s],[x+62*s,b-14*s]],"#8a4a2a")}
  else if(kind==="biz:fm"){rect(c,x,b-16*s,26*s,16*s,"#a8483a");poly(c,[[x-2,b-16*s],[x+13*s,b-26*s],[x+28*s,b-16*s]],"#5a3a2a");rect(c,x+9*s,b-10*s,8*s,10*s,"#e8d8b0");for(let k=0;k<6;k++){rect(c,x+30*s+k*5*s,b-8*s,1.5,8*s,"#6a4a2a")}line(c,x+30*s,b-6*s,x+60*s,b-6*s,"#6a4a2a",1.5);line(c,x+30*s,b-2*s,x+60*s,b-2*s,"#6a4a2a",1.5)}
  else if(kind==="biz:mn"){poly(c,[[x+4*s,b],[x+14*s,b-34*s],[x+24*s,b]],"#5a4a3a");circ(c,x+14*s,b-34*s,5*s,"#8a7a6a");line(c,x+14*s,b-34*s,x+14*s,b-6*s,"#333",1);poly(c,[[x+28*s,b],[x+40*s,b-12*s],[x+54*s,b]],"#7a7a7a");poly(c,[[x+34*s,b],[x+46*s,b-8*s],[x+60*s,b]],"#6a6a6a")}
  else if(kind==="biz:fc"||kind==="biz:mil"){rect(c,x,b-14*s,44*s,14*s,kind==="biz:mil"?"#6a7078":"#9a4a3a");for(let k=0;k<4;k++)poly(c,[[x+k*11*s,b-14*s],[x+k*11*s,b-22*s],[x+k*11*s+11*s,b-14*s]],"#444850");rect(c,x+36*s,b-40*s,6*s,40*s,"#7a3a2a");smoke(c,x+39*s,b-42*s,3,s);if(kind==="biz:mil"){circ(c,x+10*s,b+1,3*s,"#333");line(c,x+10*s,b+1,x+22*s,b-6*s,"#333",2)}}
  else if(kind==="p:school"||kind==="p:gym"){rect(c,x,b-14*s,34*s,14*s,"#d8c8a0");poly(c,[[x-1,b-14*s],[x+17*s,b-22*s],[x+35*s,b-14*s]],"#7a4a3a");rect(c,x+13*s,b-30*s,8*s,10*s,"#d8c8a0");poly(c,[[x+12*s,b-30*s],[x+17*s,b-37*s],[x+22*s,b-30*s]],"#7a4a3a");circ(c,x+17*s,b-26*s,2*s,"#e8c040")}
  else if(kind==="p:univ"){rect(c,x,b-18*s,50*s,18*s,"#efe6d0");for(let k=0;k<6;k++)rect(c,x+(4+k*8)*s,b-17*s,3*s,17*s,"#fff");poly(c,[[x-2,b-18*s],[x+25*s,b-28*s],[x+52*s,b-18*s]],"#c8b890");circ(c,x+25*s,b-28*s,9*s,"#6a8a9a",1,Math.PI,0)}
  else if(kind==="p:infirm"||kind==="p:hosp"||kind==="p:clinic"){rect(c,x,b-20*s,40*s,20*s,"#f4f4f0");rect(c,x+17*s,b-18*s,6*s,14*s,"#d33");rect(c,x+14*s,b-14*s,12*s,6*s,"#d33");poly(c,[[x-1,b-20*s],[x+20*s,b-26*s],[x+41*s,b-20*s]],"#9aa4ac")}
  else if(kind==="p:alms"){rect(c,x,b-12*s,34*s,12*s,"#b8a888");poly(c,[[x-2,b-12*s],[x+17*s,b-19*s],[x+36*s,b-12*s]],"#6a5a4a");for(let k=0;k<4;k++)rect(c,x+(4+k*8)*s,b-8*s,3*s,4*s,"#2d3a4a")}
  else if(kind==="p:fair"){for(let k=0;k<5;k++){rect(c,x+k*10*s,b-6*s,8*s,6*s,"#7a5a3a");poly(c,[[x+k*10*s-1,b-6*s],[x+k*10*s+4*s,b-14*s],[x+k*10*s+9*s,b-6*s]],["#c83a30","#efe6d0","#3a6ac8","#e8c040","#3a8a4a"][k])}}
  else if(kind==="p:baths"){for(let k=0;k<6;k++){rect(c,x+k*9*s,b-14*s,9*s,14*s,"#d8c8a8");circ(c,x+k*9*s+4.5*s,b,3.5*s,"#7aa8c8",1,Math.PI,0)}rect(c,x,b-17*s,54*s,3*s,"#c8b890")}
  else if(kind==="p:housing"){for(let k=0;k<3;k++){const hh=(24+k*6)*s;rect(c,x+k*17*s,b-hh,15*s,hh,["#b8a890","#a89880","#c8b8a0"][k]);for(let r=0;r<hh/7;r++)for(let q=0;q<2;q++)rect(c,x+k*17*s+3*s+q*6*s,b-hh+3+r*7,3,3,"#2d3a4a")}}
  else if(kind==="p:roads"){rect(c,x-20,b+1,100*s,3,"#7a746a");for(let k=0;k<10;k++)rect(c,x-18+k*10*s,b+1.5,5*s,1,"#a8a296");circ(c,x+30*s,b+1,8*s,"#8a8478",1,Math.PI,0);rect(c,x+22*s,b-8*s,16*s,2,"#8a8478")}
  else if(kind==="p:harbor"){rect(c,x,b+4,70*s,4,"#7a746a");rect(c,x+50*s,b-20*s,2*s,24*s,"#555");line(c,x+51*s,b-20*s,x+28*s,b-12*s,"#555",2);line(c,x+28*s,b-12*s,x+28*s,b-4*s,"#333",1);rect(c,x+4*s,b-10*s,20*s,10*s,"#9a6a3a")}
  else if(kind==="p:power"){rect(c,x,b-18*s,34*s,18*s,"#7a7a80");for(const q of[8,22]){rect(c,x+q*s,b-44*s,6*s,28*s,"#5a3a2a");smoke(c,x+(q+3)*s,b-46*s,3,s)}line(c,x+44*s,b,x+48*s,b-30*s,"#444",1.5);line(c,x+52*s,b,x+48*s,b-30*s,"#444",1.5);line(c,x+42*s,b-24*s,x+54*s,b-24*s,"#444",1.2)}
  else if(kind==="p:aero"){c.fillStyle="#7a8088";c.beginPath();c.moveTo(x,b);c.lineTo(x,b-10*s);c.quadraticCurveTo(x+22*s,b-26*s,x+44*s,b-10*s);c.lineTo(x+44*s,b);c.closePath();c.fill();poly(c,[[x+50*s,b-8*s],[x+64*s,b-10*s],[x+50*s,b-12*s]],"#ddd");line(c,x+56*s,b-14*s,x+56*s,b-6*s,"#ddd",3)}
  else if(kind==="p:rail"||kind==="station"){rect(c,x,b-14*s,40*s,14*s,"#b88a5a");c.fillStyle="#6a4a3a";c.beginPath();c.moveTo(x-2,b-14*s);c.quadraticCurveTo(x+20*s,b-30*s,x+42*s,b-14*s);c.closePath();c.fill();rect(c,x+16*s,b-24*s,8*s,8*s,"#efe6d0");circ(c,x+20*s,b-20*s,2.5*s,"#222");rect(c,x-6,b+1,70*s,2,"#444");rect(c,x+44*s,b-8*s,22*s,8*s,"#3a3a40");rect(c,x+46*s,b-14*s,4*s,6*s,"#222");smoke(c,x+48*s,b-16*s,2,s)}
  else if(kind==="p:barracks"){rect(c,x,b-14*s,50*s,14*s,"#a89878");for(let k=0;k<6;k++)rect(c,x+(3+k*8)*s,b-10*s,4*s,5*s,"#2d3a4a");rect(c,x-2,b-17*s,54*s,3*s,"#6a5a4a");flag(c,x+25*s,b-17*s,"RU")}
  else if(kind==="p:fort"){poly(c,[[x,b],[x+8*s,b-26*s],[x+44*s,b-26*s],[x+52*s,b]],"#9a9484");for(let k=0;k<5;k++)rect(c,x+(10+k*7)*s,b-30*s,4*s,4*s,"#9a9484");for(const q of[14,30])line(c,x+q*s,b-22*s,x+(q+8)*s,b-26*s,"#222",2.5)}
  else if(kind==="p:prison"){rect(c,x,b-22*s,34*s,22*s,"#5a5a60");for(let k=0;k<4;k++)for(let r=0;r<2;r++)rect(c,x+(4+k*7.5)*s,b-18*s+r*9*s,3*s,5*s,"#111");rect(c,x+14*s,b-8*s,7*s,8*s,"#222")}
  else if(kind==="p:parks"){rect(c,x,b-2,58*s,7,"#4a9a3a");rect(c,x+4*s,b+1,50*s,2,"#d8c898");for(const q of[8,22,44]){rect(c,x+q*s,b-9*s,2*s,9*s,"#5a3a20");circ(c,x+(q+1)*s,b-12*s,6*s,"#3f8a3a");circ(c,x+(q-3)*s,b-9*s,4*s,"#4a9a40")}circ(c,x+32*s,b,5*s,"#7aa8c8",1,Math.PI,0);line(c,x+32*s,b-5*s,x+32*s,b-11*s,"#bde",1.5);rect(c,x+14*s,b-3*s,6*s,2,"#6a4a2a")}
  else if(kind==="p:water"){if(EF.era<2){for(let k=0;k<7;k++){rect(c,x+k*8*s,b-16*s,8*s,16*s,"#d8c8a0");circ(c,x+k*8*s+4*s,b,3.5*s,"#6aa0c0",1,Math.PI,0)}rect(c,x,b-19*s,56*s,3*s,"#c8b890")}else{for(const q of[6,26])rect(c,x+q*s,b-22*s,2*s,22*s,"#555");circ(c,x+16*s,b-26*s,10*s,"#8a9aa8");rect(c,x+6*s,b-26*s,20*s,8*s,"#8a9aa8");poly(c,[[x+4*s,b-34*s],[x+16*s,b-42*s],[x+28*s,b-34*s]],"#4a5560")}}
  else if(kind==="p:sewer"){rect(c,x,b-12*s,30*s,12*s,"#9a5a4a");poly(c,[[x-2,b-12*s],[x+15*s,b-19*s],[x+32*s,b-12*s]],"#4a4a50");rect(c,x+34*s,b-28*s,4*s,28*s,"#7a5a4a");circ(c,x+36*s,b-30*s,3*s,"#999",.5);line(c,x+30*s,b-2*s,x+58*s,b+4*s,"#555",3)}
  else if(kind==="p:heating"){rect(c,x,b-14*s,34*s,14*s,"#8a5a4a");rect(c,x+24*s,b-48*s,6*s,34*s,"#6a3a2a");smoke(c,x+27*s,b-50*s,3,s);line(c,x+34*s,b-8*s,x+62*s,b-8*s,"#888",2);for(let k=0;k<3;k++)circ(c,x+42*s+k*8*s,b-12*s,2*s,"#ddd",.6)}
  else if(kind==="airfield"){rect(c,x-10,b+2,80*s,3,"#555");for(let k=0;k<6;k++)rect(c,x-6+k*13*s,b+3,6*s,1,"#ddd");poly(c,[[x+14*s,b-3*s],[x+34*s,b-6*s],[x+14*s,b-9*s]],"#e8e8e8");line(c,x+22*s,b-12*s,x+22*s,b,"#ccc",3)}
  else if(kind==="bank"){rect(c,x,b-16*s,36*s,16*s,"#efe6d0");for(let k=0;k<5;k++)rect(c,x+(3+k*7)*s,b-15*s,3*s,15*s,"#fff");poly(c,[[x-2,b-16*s],[x+18*s,b-26*s],[x+38*s,b-16*s]],"#c8b890");circ(c,x+18*s,b-20*s,3*s,"#e8c040")}
  else if(kind==="hall"){rect(c,x,b-22*s,46*s,22*s,"#d8d0b8");poly(c,[[x-2,b-22*s],[x+23*s,b-30*s],[x+48*s,b-22*s]],"#7a6a5a");rect(c,x+19*s,b-44*s,8*s,14*s,"#d8d0b8");poly(c,[[x+18*s,b-44*s],[x+23*s,b-54*s],[x+28*s,b-44*s]],"#7a6a5a");flag(c,x+23*s,b-54*s,"EN")}
 }
 /* ---- география ---- */
 function landFrac(P){let l=0,n=0;try{const cx=Math.round(P.lon+170),cy=Math.round(80-P.lat);for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const gx=cx+dx,gy=cy+dy;if(gx<0||gy<0||gx>=GW||gy>=GH)continue;n++;if(!water[gy*GW+gx])l++}}catch(e){return 1}return n?l/n:1}
 function geoOf(P,nat,desert,trop){const lat=P.lat,lon=P.lon,a=Math.abs(lat),h=hash(P.n0||P.n)%100,lf=landFrac(P);
  if(P.inland){if(lon>45&&lon<110&&lat>38&&lat<57&&["N","C","W","I"].includes(P.r))return "steppe";if(lat>42&&lat<50&&lon>-8&&lon<25)return "alpine";if(desert||P.r==="W")return "oasis";return "river"}
  if(a>=64)return "arctic";if(a>=57&&lon<22&&["N","B","E"].includes(P.r))return "fjord";
  if((nat==="NL"&&["E","B","I"].includes(P.r))||/Венец/.test(P.n))return "canal";
  if(lf<.3&&trop&&(lon>150||lon<-140))return "polynesia";if(lf<.3&&trop)return "island";
  if(desert)return "oasis";if(P.r==="A"&&!desert&&a<20)return "savanna";
  if(P.r==="Z"&&trop&&["EN","FR","ES","PT","NL","DK"].includes(nat))return "plantation";
  if(P.r==="M"||P.r==="E"){if(h%3===0)return "cliff";if(h%3===1)return "terrace"}
  return "plain"}
 const GEOSTY={fjord:{w:["#b04a3a","#c85a42","#e0c060","#efe6d2"],r:["#3a3a3a","#4a3a2a"],k:"gable",lm:"spire"},arctic:{w:["#d8483a","#3a7ac8","#e8c040","#4aa860"],r:["#5a4a3a","#4a6a3a"],k:"gable",lm:"church",small:1},
  island:{w:["#b89868","#a88858","#c8a878"],r:["#c8a850","#b89840"],k:"thatch",lm:"fort"},polynesia:{w:["#a8885a","#b89868"],r:["#c8b060","#b8a050"],k:"thatch",lm:"fort",small:1},
  steppe:{w:["#efe6d0","#e8dcc0","#d8c8a0"],r:["#a8483a","#3a6a9a"],k:"yurt",lm:"mosque"},alpine:{w:["#e8d8b8","#c8a070","#a87a50"],r:["#6a4a30","#5a3a28"],k:"chalet",lm:"church"},
  savanna:{w:["#b89868","#a88858","#c8a070"],r:["#8a7040","#a08850"],k:"round",lm:"fort"},oasis:{w:["#d4b07a","#c8a066","#dcc08a"],r:["#c8a870"],k:"flat",lm:"mosque"},
  plantation:{w:["#f2ecdc","#efe0b8","#e8d8c0"],r:["#a8483a","#7a4a3a"],k:"hip",lm:"church"},terrace:{k:"hip"},cliff:{},canal:{},river:{},plain:{}};
 function isMuslim(nat){return["OT","AR"].includes(nat)}
 function geoBack(c,geo,P,R,yQ,snow,desert){
  if(geo==="fjord"){poly(c,[[0,yQ+4],[0,6],[W*.2,26],[W*.3,yQ+4]],"#46525e");poly(c,[[W,yQ+4],[W,6],[W*.78,22],[W*.68,yQ+4]],"#46525e");poly(c,[[0,6],[W*.08,20],[W*.14,12],[W*.2,26],[W*.1,34]],"#f4f8fb",.9);for(let k=0;k<3;k++)line(c,W*(.22+k*.02),24,W*(.22+k*.02),yQ-4,"#dfe9ee",1.5,.7)}
  else if(geo==="arctic"){poly(c,[[0,yQ],[W*.2,28],[W*.45,44],[W*.7,22],[W,yQ]],"#dbe8f0",.95);poly(c,[[W*.3,yQ],[W*.5,36],[W*.8,yQ]],"#c4d8e6",.8)}
  else if(geo==="island"||geo==="polynesia"){poly(c,[[W*.55,yQ],[W*.7,18],[W*.85,yQ]],"#3f7a4a");poly(c,[[W*.66,26],[W*.7,18],[W*.74,26],[W*.7,30]],"#6a5a4a");circ(c,W*.7,17,5,"#d8d0c0",.6)}
  else if(geo==="oasis"){let pts=[[0,yQ]];for(let x=0;x<=W;x+=24)pts.push([x,yQ-14-Math.sin(x/70+R()*3)*12]);pts.push([W,yQ]);poly(c,pts,"#dcc28a",.9)}
  else if(geo==="alpine"){poly(c,[[0,yQ],[W*.15,16],[W*.3,yQ-30],[W*.5,12],[W*.7,yQ-34],[W*.9,20],[W,yQ]],"#8a9aaa");poly(c,[[W*.15-16,38],[W*.15,16],[W*.15+16,38]],"#f4f8fb");poly(c,[[W*.5-16,34],[W*.5,12],[W*.5+16,34]],"#f4f8fb");poly(c,[[W*.9-14,38],[W*.9,20],[W*.9+14,38]],"#f4f8fb")}
  else if(geo==="cliff"){const sd=R()<.5?0:W*.55;poly(c,[[sd,yQ+6],[sd+W*.06,yQ-40],[sd+W*.2,yQ-48],[sd+W*.32,yQ-30],[sd+W*.45,yQ+6]],"#8a7f72");poly(c,[[sd+W*.06,yQ-40],[sd+W*.2,yQ-48],[sd+W*.24,yQ-44],[sd+W*.1,yQ-36]],"#a89c8c")}
 }
 function geoFront(c,geo,P,R,yQ,snow,st,nat,a){
  if(geo==="canal"){const x=W*(.3+R()*.4);rect(c,x,yQ-34,22,36,"#3a86b8");poly(c,[[x-6,yQ-26],[x+28,yQ-26],[x+28,yQ-23],[x-6,yQ-23]],"#8a8478");circ(c,x+11,yQ-22,13,"#8a8478",1,Math.PI,0);poly(c,[[x+3,yQ-24],[x+19,yQ-24],[x+11,yQ-31]],"#3a86b8");poly(c,[[x+4,yQ-6],[x+18,yQ-6],[x+16,yQ-2],[x+6,yQ-2]],"#2a2a30")}
  else if(geo==="steppe"){for(let k=0;k<4;k++){const x=R()*W,y=yQ+8+R()*20;rect(c,x,y-5,10,4,"#6a4a30");rect(c,x+8,y-9,3,5,"#6a4a30");line(c,x+1,y-1,x+1,y+4,"#333");line(c,x+8,y-1,x+8,y+4,"#333")}}
  else if(geo==="oasis"){for(let k=0;k<3;k++){const x=W*(.1+.8*R());rect(c,x,yQ-36,4,38,"#c8a870");rect(c,x-1,yQ-36,6,5,"#a88858");rect(c,x+1,yQ-30,2,5,"#2d3a4a")}for(let k=0;k<4;k++){const x=R()*W;palm(c,x,yQ+2,1.1,R)}for(let k=0;k<3;k++){const x=W*(.2+k*.2)+R()*20,y=yQ+16+R()*10;rect(c,x,y-5,9,4,"#8a6a40");rect(c,x+7,y-9,2,5,"#8a6a40");line(c,x+1,y-1,x+1,y+3,"#333");line(c,x+7,y-1,x+7,y+3,"#333")}}
  else if(geo==="savanna"){for(let k=0;k<3;k++){const x=R()*W;rect(c,x,yQ-14,4,16,"#6a5a3a");circ(c,x+2,yQ-18,10,"#6a8a3a",.9);rect(c,x-8,yQ-20,20,3,"#6a8a3a")}for(let k=0;k<2;k++){const x=R()*W;rect(c,x,yQ-20,8,22,"#7a6a52");circ(c,x+4,yQ-24,9,"#4a7a3a")}}
  else if(geo==="plantation"){for(let k=0;k<6;k++)poly(c,[[W*.02+k*14,H*.86],[W*.02+k*14+30,H*.7],[W*.02+k*14+34,H*.7],[W*.02+k*14+4,H*.86]],k%2?"#3f8a3a":"#5aa046",.9);const x=W*(.55+R()*.2);rect(c,x,yQ-22,46,24,"#f6f0e0");for(let k=0;k<7;k++)rect(c,x+3+k*6.2,yQ-18,2.5,18,"#fff");poly(c,[[x-3,yQ-22],[x+23,yQ-34],[x+49,yQ-22]],"#8a4a3a");rect(c,x+2,yQ-8,42,2,"#c8b890");rect(c,x+60,yQ-26,5,28,"#7a3a2a");smoke(c,x+62,yQ-28,3,1)}
  else if(geo==="arctic"){for(let k=0;k<4;k++){const x=R()*W,y=yQ+16+R()*(H-yQ-24);poly(c,[[x,y],[x+7,y-12],[x+16,y]],"#e8f2f8");poly(c,[[x+3,y],[x+7,y-6],[x+13,y]],"#b8d4e4")}}
  else if(geo==="polynesia"||geo==="island"){rect(c,0,yQ-2,W,5,"#eadfae");for(let k=0;k<3;k++){const x=W*(.15+.3*k)+R()*30,y=yQ+18+R()*(H-yQ-30);poly(c,[[x-14,y],[x+14,y],[x+10,y+4],[x-10,y+4]],"#6a4a2a");line(c,x-6,y+6,x+6,y+6,"#6a4a2a",1.5);line(c,x+8,y,x+8,y+7,"#6a4a2a",1.5);poly(c,[[x-1,y],[x-1,y-14],[x+9,y]],"#efe6d0")}}
  else if(geo==="river"){for(let k=0;k<3;k++){const x=W*(.2+.3*k)+R()*30,y=H*.84+R()*8;poly(c,[[x-12,y],[x+12,y],[x+9,y+4],[x-9,y+4]],"#5a3a22");rect(c,x-6,y-5,12,5,"#c8a860")}rect(c,W*.42,H*.74,40,3,"#7a746a");for(let k=0;k<4;k++)rect(c,W*.42+k*12,H*.74,3,10,"#6a645a")}
  else if(geo==="terrace"){for(let k=0;k<7;k++)rect(c,W*(.55+k*.06),H*.58-k*3,10,2,"#b8ac98")}
 }
 /* ---- инфраструктура по эпохам ---- */
 function eraPort(c,era,yQ,R,wealth,ground){
  if(era>=1){rect(c,0,yQ,W,2,"#9a9486")}
  if(era>=2&&wealth>30)for(let k=0;k<2+Math.floor(wealth/40);k++){const x=W*(.1+.8*R());rect(c,x,yQ-30,3,32,"#555");line(c,x+1.5,yQ-30,x+24,yQ-22,"#555",2.5);line(c,x+24,yQ-22,x+24,yQ-8,"#333",1);line(c,x+1.5,yQ-30,x-8,yQ-27,"#555",2)}
  if(era>=3&&wealth>35)for(let k=0;k<3;k++){const x=W*(.12+.25*k+R()*.1);for(let q=0;q<5;q++)rect(c,x+q*7,yQ-6,6,5,["#c83a30","#3a6ac8","#e8a030","#3a8a4a"][(k+q)%4]);for(let q=0;q<3;q++)rect(c,x+q*7+3,yQ-11,6,5,["#3a6ac8","#c83a30","#e8a030"][(k+q)%3])}
  if(era>=3&&wealth>50){const x=W*(.45+R()*.3);rect(c,x,yQ-14,14,14,"#cfcfcf");rect(c,x+18,yQ-12,12,12,"#cfcfcf");rect(c,x+34,yQ-10,10,10,"#cfcfcf")}
 }
 function sky(c,era,R,snow){if(era>=3)for(let k=0;k<1+Math.floor(R()*2);k++){const x=R()*W,y=14+R()*30;poly(c,[[x,y],[x+16,y+1],[x+2,y+3]],"#e8e8e8");line(c,x+6,y-3,x+8,y+5,"#ddd",2.5);line(c,x+14,y-1,x+14,y+3,"#ddd",1.5)}
  if(era>=2)for(let k=0;k<3;k++){const x=R()*W;c.strokeStyle="rgba(60,60,60,.2)";c.lineWidth=1}}
 const eraOf=y=>y<1700?0:y<1830?1:y<1900?2:y<1950?3:4;
 const tierOf=w=>w<25?0:w<45?1:w<65?2:3;

 
 function popOf(i,era){const P=PORTS[i];if(era==null)era=eraOf(dateOf(S.day).y);const w=P.wealth||20;let base=60+Math.pow(w/100,2.1)*22000;base*=[1,1.5,2.4,4,7][era];
  const cd=S.cd&&S.cd[i],d=(cd&&cd.done)||{};const mul={housing:1.25,water:1.12,sewer:1.18,heating:1.06,parks:1.04,hosp:1.06,clinic:1.06,rail:1.08};Object.keys(d).forEach(k=>{if(mul[k])base*=mul[k]});
  base*=(window.__popMul?window.__popMul(i):1);if(isCap(i))base*=1.3;base*=.9+(hash(P.n0||P.n)%25)/100;return Math.max(80,Math.round(base/10)*10)}
 function isCap(i){try{const P=PORTS[i];if(S.state&&P.nat==="YOU"){const cp=S.state.cap!=null?S.state.cap:(S.mayor?S.mayor.port:null);return cp===i}const a=S.alt&&S.alt.gone;return NATCAP[P.nat]===P.n&&!(a&&a[P.nat])}catch(e){return false}}
 window.__pop=i=>popOf(i);window.__isCapital=isCap;
 function skyscraper(c,x,b,w,h,era,R){
  if(era<=1){rect(c,x,b-h,w,h,pick(R,["#b8a890","#a89880","#c8b8a0"]));poly(c,[[x-1,b-h],[x+w/2,b-h-w*.6],[x+w+1,b-h]],"#4a5870");for(let r=0;r<h/8;r++)for(let q=0;q<3;q++)rect(c,x+2+q*(w-4)/3,b-h+4+r*8,3,4,"#2d3a4a",.75)}
  else if(era===2){rect(c,x,b-h,w,h,pick(R,["#9a4c3a","#a85a46","#8a4a38"]));for(let r=0;r<h/8;r++)for(let q=0;q<3;q++){rect(c,x+2+q*(w-4)/3,b-h+4+r*8,3,4,"#f2e6b0",.6)}rect(c,x+w*.3,b-h-10,w*.4,10,"#9a4c3a");circ(c,x+w/2,b-h-5,2.5,"#fff");poly(c,[[x+w*.25,b-h-10],[x+w/2,b-h-22],[x+w*.75,b-h-10]],"#3a4a50")}
  else if(era===3){const cols=pick(R,["#a8a49a","#b8b0a0","#9a9aa0"]);let ww=w,hh=h*.55,yy=b;for(let k=0;k<3;k++){rect(c,x+(w-ww)/2,yy-hh,ww,hh,cols);for(let r=0;r<hh/6;r++)rect(c,x+(w-ww)/2+2,yy-hh+3+r*6,ww-4,2,"#dfe8f0",.7);yy-=hh;ww*=.74;hh*=.62}rect(c,x+w/2-.7,yy-8,1.4,8,"#888")}
  else{rect(c,x,b-h,w,h,pick(R,["#5a8ab0","#4a7aa0","#6a9ac0"]));for(let r=0;r<h/5;r++)rect(c,x,b-h+r*5,w,1.2,"#cfe8ff",.55);rect(c,x+w*.15,b-h,w*.1,h,"#fff",.25);poly(c,[[x,b-h],[x+w/2,b-h-5],[x+w,b-h]],"#3a5a78");rect(c,x+w/2-.7,b-h-16,1.4,12,"#888")}}
 function fxKey(i){try{const f=window.__cityFx(i);return[f.tod,f.wx,f.ev,JSON.stringify(f.dist||0),JSON.stringify(f.pd||0)].join("~")}catch(e){return""}}
 function cacheKey(i,nat,mode){const t=dateOf(S.day),P=PORTS[i];return[fxKey(i),i,nat,mode,Math.floor((t.m%12)/3),Math.floor(((P&&P.wealth)||0)/8),eraOf(t.y),sigOf(i),isCap(i)?1:0,S.mayor?1:0,S.co?1:0].join("|")}


 let HITS=[];
 const hitAdd=(x,y,w,h,tab,label,fn)=>{HITS.push({x:Math.max(0,x),y:Math.max(0,y),w,h,tab,label,fn})};
 const objTab=k=>{if(k==="wh")return["ware","Склад компании"];if(k==="hq")return["co","Офис компании"];if(k==="bank")return["bank","Банк"];if(k==="hall")return["hall","Мэрия"];if(k==="station")return["term","Вокзал"];if(k==="airfield")return["air","Аэропорт"];if(k==="p:univ")return[null,"Университет","openUni"];if(k==="p:harbor")return["yard","Порт и верфь"];if(k.startsWith("biz"))return[null,"Предприятия","openBiz"];return["hall","Городской объект"]};
 function label(c,t,x,y){c.font="bold 9px Georgia";c.textAlign="center";c.strokeStyle="#000";c.lineWidth=2.5;c.strokeText(t,x,y);c.fillStyle="#fff";c.fillText(t,x,y);c.textAlign="left"}
 function svcBuild(c,kind,x,b,st,nat,R,P,wealth,era,flagNat){
  const wc=st.w[0],wc2=st.w[1]||st.w[0],rc=st.r[0],night=EF.night;
  const win=(wx,wy)=>rect(c,wx,wy,3,4,night?"#ffd66a":"#2d3a4a",.85);
  if(kind==="market"){const n=3+Math.min(3,Math.floor(wealth/25)),w=n*9.4;rect(c,x,b-20,w,20,wc);poly(c,[[x-2,b-20],[x+w+2,b-20],[x+w-5,b-28],[x+5,b-28]],rc);for(let k=0;k<n;k++){rect(c,x+k*9.4,b-13,9.4,5,k%2?"#c83a30":"#efe6d0");rect(c,x+k*9.4+2,b-5,5,5,"#8a6a3a")}rect(c,x+w/2-12,b-34,24,7,"#5a3a20");c.font="bold 6px Georgia";c.fillStyle="#f4e8c0";c.textAlign="center";c.fillText(L("РЫНОК","MARKET"),x+w/2,b-28.6);c.textAlign="left";return{w,h:34}}
  if(kind==="tavern"){rect(c,x,b-28,30,28,wc2);rect(c,x,b-28,30,3,"#4a3018");rect(c,x+10,b-28,1.4,28,"#4a3018",.7);rect(c,x+20,b-28,1.4,28,"#4a3018",.7);rect(c,x,b-15,30,1.4,"#4a3018",.7);poly(c,[[x-3,b-28],[x+15,b-40],[x+33,b-28]],rc);rect(c,x+22,b-46,4,10,"#6a3a2a");circ(c,x+24,b-50,3,"#aaa",.5);win(x+4,b-24);win(x+22,b-24);win(x+4,b-12);rect(c,x+12,b-10,7,10,"#3a2a1a");line(c,x+30,b-22,x+38,b-22,"#3a2a1a",1.4);rect(c,x+34,b-22,9,8,"#e8c040");rect(c,x+36,b-20,5,5,"#fff8d8");rect(c,x+42,b-20,2.5,4,"#e8c040");return{w:44,h:46}}
  if(kind==="hall"){const pirate=P.pirate;rect(c,x,b-24,44,24,pirate?"#6a4a30":"#d8d0b8");poly(c,[[x-2,b-24],[x+22,b-30],[x+46,b-24]],pirate?"#3a2a1a":"#7a6a5a");rect(c,x+17,b-48,10,26,pirate?"#6a4a30":"#d8d0b8");poly(c,[[x+15,b-48],[x+22,b-60],[x+29,b-48]],pirate?"#3a2a1a":"#7a6a5a");circ(c,x+22,b-41,3.4,"#fff");line(c,x+22,b-41,x+22,b-43.5,"#222",.8);line(c,x+22,b-41,x+24,b-41,"#222",.8);for(let k=0;k<4;k++)win(x+4+k*10-(k>1?0:0),b-19);rect(c,x+19,b-9,6,9,"#3a2a1a");flag(c,x+22,b-60,pirate?"PI":flagNat);return{w:46,h:66}}
  if(kind==="bank"){const w=38;rect(c,x,b-20,w,20,"#efe6d0");for(let k=0;k<5;k++)rect(c,x+3+k*7.2,b-19,2.6,19,"#fff");poly(c,[[x-2,b-20],[x+w/2,b-31],[x+w+2,b-20]],"#c8b890");circ(c,x+w/2,b-24,3.2,"#e8c040");rect(c,x-2,b-2,w+4,2,"#bbb");return{w,h:32}}
  if(kind==="yard"){rect(c,x-6,b-3,56,3,"#6a4a2a");poly(c,[[x,b-3],[x+4,b-14],[x+40,b-14],[x+46,b-3]],"#8a5a2e");for(let k=0;k<7;k++)line(c,x+6+k*6,b-14,x+6+k*6,b-3,"#4a3018",1);line(c,x+2,b-14,x+44,b-14,"#4a3018",1.6);line(c,x+22,b-14,x+22,b-34,"#4a3018",1.6);poly(c,[[x+22,b-34],[x+34,b-26],[x+22,b-22]],"#efe6d0");rect(c,x+48,b-30,3,30,"#555");line(c,x+49,b-30,x+30,b-24,"#555",2);line(c,x+31,b-24,x+31,b-12,"#333",1);return{w:54,h:36}}
  if(kind==="office"){rect(c,x,b-18,28,18,"#c9b890");poly(c,[[x-2,b-18],[x+14,b-25],[x+30,b-18]],"#6a4a3a");rect(c,x+8,b-30,12,6,"#ffd34d");c.font="bold 5px Georgia";c.fillStyle="#3a2a10";c.textAlign="center";c.fillText(L("ОФИС","OFFICE"),x+14,b-25.6);c.textAlign="left";win(x+3,b-14);win(x+22,b-14);rect(c,x+12,b-9,5,9,"#3a2a1a");return{w:30,h:30}}
  return{w:30,h:30}}
 function services(c,st,nat,P,i,R,coast,wealth,era,gcol){
  const flagNat=nat==="YOU"?"YOU":nat,base=H*.618;
  const list=[["market",.17,L("Рынок","Market"),"market"],["tavern",.31,L("Таверна","Tavern"),"tavern"],["hall",.455,P.pirate?L("Совет капитанов","Captains' council"):L("Мэрия","City hall"),"hall"]];
  if(!P.pirate)list.push(["bank",.60,L("Банк","Bank"),"bank"]);
  if(coast)list.push(["yard",.76,L("Верфь","Shipyard"),"yard"]);
  if(S.co&&!(S.offices&&S.offices[i]&&S.offices[i].hq))list.push(["office",coast?.90:.78,L("Офис","Office"),"co"]);
  list.forEach(([k,fx,lb,tab])=>{if(S.mayor&&["tavern","yard"].includes(k))return;const x=W*fx;rect(c,x-4,base-1,62,4,gcol,.95);const bb=svcBuild(c,k,x,base,st,nat,R,P,wealth,era,flagNat);label(c,lb,x+bb.w/2,base+9.5);hitAdd(x-2,base-bb.h,bb.w+4,bb.h+12,tab,lb)})}
 function eventFx(c,ev,R,yQ,coast){
  if(ev==="fire"){for(let k=0;k<3;k++){const x=W*(.15+R()*.7),b=H*(.5+R()*.08);poly(c,[[x-7,b],[x-2,b-16],[x+1,b-8],[x+5,b-20],[x+9,b]],"#ff7a1a");poly(c,[[x-3,b],[x,b-10],[x+3,b]],"#ffd23a");for(let q=0;q<5;q++)circ(c,x+q*3,b-26-q*9,4+q*2,"#2a2a2a",.45-q*.06)}}
  else if(ev==="plague"){rect(c,0,0,W,H,"#7a8a4a",.14);for(let k=0;k<6;k++){const x=W*(.08+R()*.84),b=H*(.4+R()*.15);line(c,x,b,x,b-10,"#444",1);poly(c,[[x,b-10],[x+7,b-8],[x,b-5]],"#e8c040")}}
  else if(ev==="famine"){rect(c,0,0,W,H,"#555",.16);for(let k=0;k<9;k++){const x=W*(.05+R()*.9),b=H*(.46+R()*.12);rect(c,x,b-7,10,7,"#2a2018",.75);line(c,x,b-7,x+10,b,"#6a4a2a",1.2)}}
  else if(ev==="riot"){for(let k=0;k<45;k++)circ(c,W*(.3+R()*.4),H*(.58+R()*.04),1.6,"#1a1a1a",.85);for(let k=0;k<6;k++){const x=W*(.3+R()*.4);line(c,x,H*.58,x,H*.52,"#6a4a2a",1);circ(c,x,H*.52,2.4,"#ff8a1a");for(let q=0;q<3;q++)circ(c,x+q*2,H*.5-q*7,3+q*2,"#333",.4)}}
  else if(ev==="fair"){const cols=["#c83a30","#efe6d0","#3a6ac8","#e8c040","#3a8a4a"];line(c,W*.1,H*.48,W*.5,H*.42,"#6a4a2a",1);line(c,W*.5,H*.42,W*.9,H*.48,"#6a4a2a",1);for(let k=0;k<22;k++){const u=k/21,x=W*(.1+.8*u),y=u<.5?H*(.48-.12*u):H*(.36+.12*u);poly(c,[[x-4,y],[x+4,y],[x,y+9]],cols[k%5])}for(let k=0;k<3;k++){const x=W*(.25+k*.2),b=H*.6;poly(c,[[x,b],[x+20,b-22],[x+40,b]],cols[(k*2)%5]);rect(c,x+14,b-8,12,8,"#3a2a1a")}for(let k=0;k<4;k++){const x=W*(.15+R()*.7);line(c,x,H*.3,x,H*.4,"#555",.8);circ(c,x,H*.27,6,cols[k%5])}}
  else if(ev==="siege"){if(coast)for(let k=0;k<3;k++){const x=W*(.15+.3*k+R()*.1),y=yQ+26+R()*30;poly(c,[[x-20,y-3],[x+20,y-3],[x+14,y+4],[x-14,y+4]],"#2a1a10");line(c,x,y-3,x,y-26,"#222",1.4);poly(c,[[x,y-26],[x+13,y-22],[x,y-18]],"#a02020");poly(c,[[x,y-22],[x-8,y-12],[x,y-8]],"#ccc");circ(c,x+22,y-4,3,"#ddd",.7);circ(c,x+26,y-8,4,"#bbb",.5)}for(let k=0;k<2;k++){const x=W*(.3+R()*.4),b=H*.52;poly(c,[[x-6,b],[x,b-14],[x+6,b]],"#ff7a1a");for(let q=0;q<4;q++)circ(c,x+q*3,b-22-q*9,4+q*2,"#2a2a2a",.4)}rect(c,0,0,W,H,"#442222",.1)}
 }
 function weatherFx(c,wx,R,yQ,snow){
  if(wx==="cloud"){rect(c,0,0,W,yQ,"#8a96a4",.1)}
  else if(wx==="rain"||wx==="storm"){rect(c,0,0,W,H,wx==="storm"?"#1a2030":"#445566",wx==="storm"?.3:.14);const n=wx==="storm"?160:80;for(let k=0;k<n;k++){const x=R()*W,y=R()*H;line(c,x,y,x-4,y+10,"#cfe0f0",1,.5)}if(wx==="storm"){const x=W*(.2+R()*.6);poly(c,[[x,0],[x-6,28],[x+1,28],[x-8,58],[x+10,22],[x+2,22],[x+8,0]],"#fff7a0",.9)}}
  else if(wx==="fog"){const g=c.createLinearGradient(0,yQ-60,0,yQ+40);g.addColorStop(0,"rgba(235,240,245,0)");g.addColorStop(.5,"rgba(235,240,245,.75)");g.addColorStop(1,"rgba(235,240,245,.25)");c.fillStyle=g;c.fillRect(0,yQ-60,W,100);rect(c,0,0,W,H,"#e8eef4",.14)}
  else if(wx==="snow"){for(let k=0;k<110;k++)circ(c,R()*W,R()*H,1+R()*1.2,"#fff",.85);rect(c,0,0,W,H,"#dfe8f0",.08)}
 }
 const CC={};
 function paint(c,i,nat,mode){
  const P=PORTS[i],R=mulberry(hash((P.n0||P.n)+"|"+nat)+i*7),t=dateOf(S.day),mo=t.m,yr=t.y;
  const lat=P.lat,wealth=P.wealth||20,coast=!P.inland,ghost=mode==="ghost";
  const FX=(window.__cityFx&&window.__cityFx(i))||{};EF.night=FX.tod===2;EF.dusk=FX.tod===1;
  const era=eraOf(yr),tier=tierOf(wealth),pop=popOf(i,era),mat=pop<=1000?0:wealth<45?1:wealth<65?2:3,cap=isCap(i);EF.era=era;EF.tier=tier;EF.mat=mat;
  const boreal=Math.abs(lat)>52,snow=(boreal&&![6,7,8].includes(mo))||(Math.abs(lat)>38&&[12,1,2].includes(mo)&&P.lon>-30)||(Math.abs(lat)>45&&[12,1,2,3].includes(mo));
  const desert=P.r==="W"||(P.r==="A"&&lat>18)||(P.r==="Z"&&P.lon<-100&&lat<36&&lat>20),trop=Math.abs(lat)<24&&!desert;
  const geo=geoOf(P,nat,desert,trop);window.__lastGeo=geo;
  let st=Object.assign({},styOf(nat));if(!(geo==="oasis"&&isMuslim(nat)))Object.assign(st,GEOSTY[geo]||{});
  const gcol=snow?"#e6eef2":desert?"#d6bd88":trop?"#5a9a46":boreal?"#6f8a6a":"#6a9a52";
  const yQ=H*.62;
  let g=c.createLinearGradient(0,0,0,yQ);g.addColorStop(0,snow?"#a9b8c6":desert?"#82bbe6":"#78aedc");g.addColorStop(1,snow?"#e3eaee":desert?"#f2e6c8":"#dcecf5");c.fillStyle=g;c.fillRect(0,0,W,H);
  circ(c,W*(.15+R()*.7),20+R()*14,9,"#fff6c8",.9);
  for(let k=0;k<4;k++){const x=R()*W,y=10+R()*30;circ(c,x,y,9+R()*8,"#fff",.55);circ(c,x+12,y+2,8+R()*5,"#fff",.55);circ(c,x-11,y+3,7,"#fff",.55)}
  sky(c,era,R,snow);
  if(FX.tod===2){rect(c,0,0,W,yQ,"#0a1236",.7);for(let k=0;k<40;k++)circ(c,R()*W,R()*yQ*.8,.8,"#fff",.8);circ(c,W*(.2+R()*.6),22,8,"#f4f0d0",.95)}else if(FX.tod===1){rect(c,0,0,W,yQ,"#ff8a3a",.18)}
  const backGeo=["fjord","arctic","island","polynesia","oasis","alpine","cliff"].includes(geo);
  if(backGeo)geoBack(c,geo,P,R,yQ,snow,desert);
  else{const mh=geo==="steppe"?false:(P.r==="N"||P.r==="W"||P.r==="C"||R()<.45);
   if(mh){const col=snow||boreal?"#aab8c8":desert?"#c2a273":"#7f8fa6";let pts=[[0,yQ-18]];for(let x=0;x<=W;x+=36)pts.push([x,yQ-22-R()*(32+(P.r==="N"?20:0))]);pts.push([W,yQ-18]);poly(c,pts,col,.75);if(boreal||P.r==="N"||R()<.4)pts.forEach(p=>{if(p[1]<yQ-44)poly(c,[[p[0]-8,p[1]+9],[p[0],p[1]],[p[0]+8,p[1]+9]],"#f4f8fb",.9)})}}
  let hp=[[0,yQ-6]];for(let x=0;x<=W;x+=40)hp.push([x,yQ-10-R()*14]);hp.push([W,yQ-6]);poly(c,hp,desert?"#cdb27a":snow?"#d4dfe4":geo==="steppe"?"#a8b86a":"#5f8a4e",.9);
  rect(c,0,yQ-6,W,H-yQ+6,geo==="steppe"&&!snow?"#a8b86a":gcol);
  if(coast){g=c.createLinearGradient(0,yQ+8,0,H);g.addColorStop(0,trop?"#35b0c0":boreal?"#5a7a92":"#3a86b8");g.addColorStop(1,trop?"#1f8aa0":boreal?"#3f5a72":"#245f8e");c.fillStyle=g;c.fillRect(0,yQ+6,W,H-yQ-6);for(let k=0;k<26;k++){const x=R()*W,y=yQ+14+R()*(H-yQ-18);c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=1;c.beginPath();c.arc(x,y,3+R()*3,Math.PI*1.15,Math.PI*1.85);c.stroke()}}
  else{c.strokeStyle=trop?"#2a8aa0":"#3a78a8";c.lineWidth=12+R()*6;c.beginPath();c.moveTo(0,H*.88);c.bezierCurveTo(W*.3,H*.7+R()*14,W*.6,H*1.0,W,H*.8);c.stroke();for(let k=0;k<18;k++){const x=R()*W;rect(c,x,yQ+16+R()*(H-yQ-30),10+R()*14,2,snow?"#c8d4da":"#caa84a",.5)}}
  const a=ghost?.45:1,dense=Math.max(.3,Math.min(.97,.25+wealth/95)),sm=st.small?.72:1,hm=(1+.1*era)*(tier>=3?1.25:tier>=2?1.1:tier===0?.8:1)*(1+Math.min(.5,pop/60000));
  const rows=tier===0?[[.50,.8,.8],[.58,1,1]]:tier<3?[[.40,.62,.62],[.49,.78,.8],[.58,1,1]]:[[.33,.5,.5],[.40,.62,.62],[.49,.78,.8],[.58,1,1]];
  const lmPos=[W*(.14+R()*.18),W*(.52+R()*.2),W*(.36+R()*.1)],lmN=tier===0?0:tier===1?1:tier===2?2:(cap?3:2),mid=rows.length-2;
  rows.forEach(([by,sc,sz],ri)=>{const base=H*by;if(pop>10000&&ri===Math.min(1,rows.length-1)){const n=Math.min(12,1+Math.floor((pop-10000)/9000)),hmax=Math.min(64,26+(pop-10000)/2200);for(let k=0;k<n;k++){const sx=W*(.05+.9*((k+R())/n)),sw=14+R()*8,sh=hmax*(.55+.45*R());skyscraper(c,sx,H*.52,sw,sh,era,R)}}let x=-8-R()*10;while(x<W+10){const w=(15+R()*14)*sz*(st.tall?.78:1)*sm,h=(13+R()*16)*sz*(st.tall?1.5:1)*hm*sm+(tier>=3&&ri===0?8:0);
   const yy=base+R()*3-(geo==="terrace"?(x/W)*22:0);
   const inLm=ri===mid&&lmPos.slice(0,lmN).some(q=>x>q-14&&x<q+54);
   const zn=x<W*.36?"craft":x<W*.6?"res":"port",lv=(FX.dist&&FX.dist[zn])||0;
   if(R()<Math.min(.98,dense*(1+.05*lv))&&!inLm){house(c,x,yy,w,h*(1+.05*lv),st,R,snow,a)}x+=w+(R()<.25?6+R()*10:1+R()*3)}
   if(ri===mid){const kinds=[cap?"palace":st.lm,(st.lm==="church"||st.lm==="spire")?"church":R()<.5?st.lm:"church",st.lm];lmPos.slice(0,lmN).forEach((x,k)=>{landmark(c,kinds[k],x,base+4,k===0?1:.75,st,nat,snow)})}});
  const walled=tier>=2&&(STRONG.includes(nat)||["CN","JP","OT","ES","PT","AR","IN","FA","PI"].includes(nat)||wealth>66)&&era<4;
  if(walled){const wx=R()<.5?W*.0:W*.7,ww=W*.3,wy=H*.60;rect(c,wx,wy-14,ww,16,"#b7ad98",a);for(let q=0;q<ww;q+=9)rect(c,wx+q,wy-18,5,4,"#b7ad98",a);for(const tx of[wx+4,wx+ww-24]){rect(c,tx,wy-30,20,32,"#a8a08a",a);for(let q=0;q<20;q+=7)rect(c,tx+q,wy-34,4,4,"#a8a08a",a);if(!ghost)flag(c,tx+10,wy-34,nat)}}
  if(era>=2&&tier>=2)for(let k=0;k<(era>=3?3:2);k++){const x=W*(.25+R()*.55);rect(c,x,H*.33,5,H*.22,"#7a3a2a");for(let q=0;q<3;q++)circ(c,x+3-q*3,H*.31-q*7,4+q*2,"#999",.5-q*.12)}
  const sgi=objsOf(i),zr={port:[.6,.94],craft:[.02,.36],res:[.36,.6]},cn={port:0,craft:0,res:0},pdm=FX.pd||{},ZL=["port","craft","res"];
  const dz=k=>{if(k.startsWith("p:")){const id=k.slice(2);if(pdm[id])return pdm[id];if(["harbor","fort"].includes(id))return"port";if(["power","aero","rail","prison","barracks"].includes(id))return"craft";return"res"}if(k==="wh"||k==="hq")return"port";if(k.startsWith("biz")||k==="station"||k==="airfield")return"craft";return"res"};
  sgi.forEach(k=>{let z=dz(k),x=W*(zr[z][0]+cn[z]*.08);cn[z]++;if(x>W*zr[z][1]){z=ZL[(ZL.indexOf(z)+1)%3];x=W*(zr[z][0]+(cn[z]++)*.08)}const s=(k.startsWith("p:")||k.startsWith("biz")?.85:.95)*.85,ox=Math.min(W-72,x),ot=objTab(k);obj(c,k,ox,H*.545,s,gcol,R);hitAdd(ox-2,H*.545-46*s,62*s,46*s+4,ot[0],ot[1],ot[2])});
  services(c,st,nat,P,i,R,coast,wealth,era,gcol);
  if(coast){rect(c,0,yQ,W,6,era>=2?"#7a7a78":"#8a8070");rect(c,0,yQ+5,W,2,"#5a5448");for(let k=0;k<18;k++)rect(c,k*W/18+4,yQ-3,3,3,"#3a3028");
   const np=2+Math.floor(R()*3)+(tier>=2?1:0);for(let k=0;k<np;k++){const x=W*(.08+.84*R());rect(c,x,yQ+6,8,10+R()*16,era>=2?"#555":"#6a4a2a")}
   if(tier>=1&&R()<.85){const lx=R()<.5?W*.04:W*.93;rect(c,lx,yQ-34,9,36,"#f4efe4");for(let q=0;q<3;q++)rect(c,lx,yQ-30+q*11,9,4,"#c83a30");rect(c,lx-1,yQ-40,11,6,"#333");poly(c,[[lx-1,yQ-40],[lx+4.5,yQ-48],[lx+10,yQ-40]],"#8a2a20")}
   eraPort(c,era,yQ,R,wealth,gcol);
   const nb=1+Math.floor(wealth/28)+(tier>=2?1:0);for(let k=0;k<nb;k++)boat(c,W*(.1+.8*R()),yQ+22+R()*(H-yQ-36),.55+R()*.5,R,yr)}
  else{rect(c,0,yQ,W,3,"#9a8f78");for(let k=0;k<10;k++){const x=R()*W;rect(c,x,H*.78+R()*12,14+R()*20,3,snow?"#dfe6ea":desert?"#c8a860":"#d8c24a",.6)}}
  geoFront(c,geo,P,R,yQ,snow,st,nat,a);
  const nt=3+Math.floor(R()*5);for(let k=0;k<nt;k++){const x=R()*W,b=yQ-2+R()*4,s=.8+R()*.4;if(trop||(P.r==="A"&&!desert))palm(c,x,b,s,R);else if(boreal||snow||geo==="alpine"||geo==="fjord")pine(c,x,b,s,snow);else if(!desert&&geo!=="steppe")tree(c,x,b,s,pick(R,["#3f7a3a","#4a8a40","#5a9a48"]))}
  if(era>=2&&tier>=2)rect(c,0,0,W,yQ,"#6a6a6a",.05*(era-1));
  if(FX.ev)eventFx(c,FX.ev,R,yQ,coast);
  if(FX.tod===2)rect(c,0,0,W,H,"#0a1236",.22);
  weatherFx(c,FX.wx,R,yQ,snow);
  c.font="bold 11px Georgia";c.textAlign="left";c.lineWidth=3;c.strokeStyle="#000";const pt="👥 "+String(pop).replace(/\B(?=(\d{3})+(?!\d))/g," ")+(cap?"   ★ "+L("Столица","Capital"):"");c.strokeText(pt,8,H-8);c.fillStyle=cap?"#ffe14d":"#fff";c.fillText(pt,8,H-8);
  c.strokeStyle="rgba(0,0,0,.35)";c.lineWidth=2;c.strokeRect(0,0,W,H)}
 function paintSite(c,i,nat){const P=PORTS[i],R=mulberry(hash(P.n0||P.n)+3);const lat=P.lat,trop=Math.abs(lat)<24,boreal=Math.abs(lat)>52;
  let g=c.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,"#78aedc");g.addColorStop(1,"#dcecf5");c.fillStyle=g;c.fillRect(0,0,W,H);circ(c,W*.8,22,9,"#fff6c8",.9);for(let k=0;k<3;k++){const x=R()*W;circ(c,x,14+R()*20,10,"#fff",.55);circ(c,x+12,18,8,"#fff",.55)}
  g=c.createLinearGradient(0,H*.55,0,H);g.addColorStop(0,trop?"#35b0c0":"#3a86b8");g.addColorStop(1,trop?"#1f8aa0":"#245f8e");c.fillStyle=g;c.fillRect(0,H*.55,W,H*.45);
  let pts=[[W*.05,H*.7]];for(let x=W*.08;x<W*.95;x+=30){const u=(x-W*.5)/(W*.45);pts.push([x,H*.7-(1-u*u)*(40+R()*18)])}pts.push([W*.95,H*.7]);poly(c,pts,boreal?"#6f8a6a":trop?"#4a9a46":"#5f8a4e");rect(c,W*.05,H*.69,W*.9,5,trop?"#e8d49a":"#cbbf9a");
  for(let k=0;k<14;k++){const x=W*(.1+.8*R()),b=H*.7-R()*20;if(trop)palm(c,x,b,.9+R()*.5,R);else if(boreal)pine(c,x,b,1+R()*.5,false);else tree(c,x,b,1+R()*.5,"#3f7a3a")}
  for(let k=0;k<3;k++){const x=W*(.42+.1*k);poly(c,[[x,H*.72],[x+10,H*.72-14],[x+20,H*.72]],"#d8cfa8")}
  line(c,W*.52,H*.72,W*.52,H*.72-34,"#4a3018",2);poly(c,[[W*.52,H*.72-34],[W*.52+18,H*.72-29],[W*.52,H*.72-24]],"#c22");
  c.setLineDash([5,4]);c.strokeStyle="#ffe14d";c.lineWidth=2;c.strokeRect(W*.3,H*.38,W*.4,H*.34);c.setLineDash([]);
  const st=styOf(nat);for(let k=0;k<5;k++){house(c,W*.32+k*W*.075,H*.7,18,14+R()*10,st,R,false,.35)}landmark(c,st.lm,W*.42,H*.62,.7,st,nat,false);
  c.font="bold 13px Georgia";c.textAlign="center";c.strokeStyle="#000";c.lineWidth=3;const tx=L("🏗 Свободный остров: здесь можно основать город","🏗 A free island: a city can be founded here");c.strokeText(tx,W/2,16);c.fillStyle="#ffe14d";c.fillText(tx,W/2,16);c.textAlign="left";c.strokeStyle="rgba(0,0,0,.35)";c.lineWidth=2;c.strokeRect(0,0,W,H)}
 window.__cityCanvas=function(i,opt){try{const P=PORTS[i];if(!P)return null;opt=opt||{};const site=P.site&&P.off,nat=opt.nat||(site?(pNat()||"EN"):P.nat),mode=site?"site":"city";const key=cacheKey(i,nat,mode);if(CC[key])return CC[key];const cv=document.createElement("canvas");cv.width=W;cv.height=H;HITS=[];cv.hits=HITS;const c=cv.getContext("2d");if(site)paintSite(c,i,nat);else paint(c,i,nat,"city");const ks=Object.keys(CC);if(ks.length>60)delete CC[ks[0]];return CC[key]=cv}catch(e){window.__cityErr=e;return null}};
 const oRW=window.renderWin;if(typeof oRW==="function")window.renderWin=function(){const r=oRW.apply(this,arguments);try{if(WIN.open&&!(WIN.sea&&SAIL)){const hd=document.getElementById("whead");if(hd){const cv=null,src=null;if(cv&&src&&cv.getContext)cv.getContext("2d").drawImage(src,0,0);if(cv&&src){cv.onclick=function(ev){try{const rc=cv.getBoundingClientRect(),x=(ev.clientX-rc.left)*(src.width||W)/(rc.width||W),y=(ev.clientY-rc.top)*(src.height||H)/(rc.height||H);if(!window.__cityClick(src.hits||[],x,y)&&window.openCityFull)window.openCityFull()}catch(e){}};cv.onmousemove=function(ev){try{const rc=cv.getBoundingClientRect(),x=(ev.clientX-rc.left)*(src.width||W)/(rc.width||W),y=(ev.clientY-rc.top)*(src.height||H)/(rc.height||H),h=window.__cityHitAt(src.hits||[],x,y);cv.style.cursor=h?"pointer":"default";cv.title=h?h.label:""}catch(e){}}}}}}catch(e){}return r};
 window.__cityHitAt=function(hits,x,y){for(let k=hits.length-1;k>=0;k--){const h=hits[k];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h}return null};
 window.__cityClick=function(hits,x,y){const h=window.__cityHitAt(hits,x,y);if(!h)return false;if(h.fn&&typeof window[h.fn]==="function"){window[h.fn]();return true}let tab=h.tab;if(!tab)return false;if(S.mayor&&["yard","tavern","refit","pax"].includes(tab))tab="hall";if(tab==="term"&&!(typeof termOK==="function"&&termOK())){log(L("Здесь нет вокзала.","There is no station here."),"bad");return true}WIN.tab=tab;renderWin();return true};
 const oOF=window.openFound;if(typeof oOF==="function")window.openFound=function(i){const r=oOF.apply(this,arguments);try{const d=document.getElementById("dlg"),src=window.__cityCanvas(i,{nat:pNat()||"EN"});if(src){d.innerHTML=d.innerHTML.replace("<h3>🏗",`<canvas id="foundv" width="${(src&&src.width)||W}" height="${(src&&src.height)||H}" style="display:block;width:100%;height:auto;border-radius:6px;margin-bottom:6px"></canvas><h3>🏗`);const cv=document.getElementById("foundv");if(cv&&cv.getContext)cv.getContext("2d").drawImage(src,0,0)}}catch(e){}return r};
 window.__cm={hash,pick,poly,rect,circ,line,STY,styOf,EF,mixc,flag,geoOf,GEOSTY,objsOf,sigOf,popOf,isCap,eraOf,tierOf,isMuslim,landFrac};
})();

/* ===== ГОРОД: СОБЫТИЯ, ПОГОДА, РАЙОНЫ; ДИПЛОМАТИЯ; БЮДЖЕТ; ГИЛЬДИИ; АКЦИИ; ПАРТНЁРЫ; КОНТРРАЗВЕДКА; КОНТРАБАНДА ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const nm=n=>(typeof NATN!=="undefined"&&NATN[n])||n;
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const dlg=(kind,html,w)=>{const d=document.getElementById("dlg");let sc=0;try{const o=d.querySelector(".dbox");if(o&&d.dataset&&d.dataset.kind===kind)sc=o.scrollTop}catch(e){}d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:${w||900}px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`;try{const o=d.querySelector(".dbox");if(o)o.scrollTop=sc}catch(e){}};
 const payX=c=>SET.god||payGold(c,S.mayor?S.mayor.port:S.port);
 const rep=(n,d)=>{if(window.__rep)window.__rep.add(n,d)},repOf=n=>(window.__rep&&window.__rep.of(n))||0;
 const chron=t=>{(S.chron=S.chron||[]).push({d:dateStr(S.day),t})};
 const hs=s=>{let h=2166136261;s=String(s);for(let k=0;k<s.length;k++){h^=s.charCodeAt(k);h=Math.imul(h,16777619)}return h>>>0};
 const natsAll=()=>[...new Set(PORTS.filter(p=>!p.off&&!p.pirate&&p.nat!=="YOU"&&p.nat!=="AS"&&NATCAP[p.nat]).map(p=>p.nat))].filter(n=>!(S.alt&&S.alt.gone&&S.alt.gone[n]));
 const strengthOf=n=>n==="PI"?.2:n==="YOU"?.5:(typeof STRONG!=="undefined"&&STRONG.includes(n)?.65:.45);
 const flagNat=()=>{try{return pNat()||homeNat()||"EN"}catch(e){return"EN"}};
 /* ---------- погода и время суток для панорамы ---------- */
 const todOf=()=>{const h=new Date().getHours();return(h>=21||h<5)?2:(h>=18||h<7)?1:0};
 function wxOf(i){const P=PORTS[i],t=dateOf(S.day),r=mulberry(hs(i*31+S.day)),x=r(),cold=Math.abs(P.lat)>38&&[12,1,2,3].includes(t.m),trop=Math.abs(P.lat)<24;
  if(x<.03)return"storm";if(cold&&x<.2)return"snow";if(trop&&x<.2)return"rain";if(x<.13)return"rain";if(!P.inland&&!trop&&x<.2)return"fog";if(x<.34)return"cloud";return"clear"}
 window.__cityFx=function(i){const cd=S.cd&&S.cd[i],ev=S.cev&&S.cev[i];return{ev:ev?ev.type:null,wx:wxOf(i),tod:todOf(),dist:(cd&&cd.dist)||null,pd:(cd&&cd.pd)||{}}};
 /* ---------- события города ---------- */
 const EVT={fire:{ic:"🔥",n:L("Пожар","Fire"),dur:[1,2],w:-3,pm:.93},plague:{ic:"☠",n:L("Чума","Plague"),dur:[2,5],w:-3,pm:.88},famine:{ic:"🌾",n:L("Голод","Famine"),dur:[3,6],w:-2,pm:.92},riot:{ic:"⚔",n:L("Бунт","Riot"),dur:[1,2],w:-2,pm:.97},fair:{ic:"🎪",n:L("Ярмарка","Fair"),dur:[1,1],w:1.5,pm:1.03},siege:{ic:"🛡",n:L("Осада","Siege"),dur:[1,4],w:-1.5,pm:.97}};
 window.__evt=EVT;
 const has=(i,id)=>{try{return !!(S.cd&&S.cd[i]&&S.cd[i].done&&S.cd[i].done[id])}catch(e){return false}};
 window.__popMul=function(i){const cd=S.cd&&S.cd[i],d=(cd&&cd.dist)||{};return((S.pm&&S.pm[i])||1)*(1+.06*(d.res||0))*(1+.03*(d.port||0))};
 function startEv(i,type){const P=PORTS[i],E=EVT[type];S.cev=S.cev||{};S.pm=S.pm||{};const mo=Math.round(E.dur[0]+Math.random()*(E.dur[1]-E.dur[0]));S.cev[i]={type,start:S.day,until:S.day+mo*30};P.wealth=clamp(P.wealth+E.w,5,100);S.pm[i]=(S.pm[i]||1)*E.pm;
  try{if(type==="fire"){addEv(i,G.wood,"cons",1.6,60,"",1);addEv(i,G.stone,"cons",1.4,60,"",1)}else if(type==="plague"){addEv(i,-1,"prod",.6,mo*30,"",1);addEv(i,G.medic,"cons",2.5,mo*30,"",1)}else if(type==="famine"){addEv(i,G.grain,"cons",2.5,mo*30,"",1);addEv(i,G.grain,"prod",.4,mo*30,"",1)}else if(type==="riot")addEv(i,-1,"prod",.7,30,"",1);else if(type==="fair")addEv(i,-1,"cons",1.15,30,"",1);else if(type==="siege"){addEv(i,G.arms,"cons",2.5,mo*30,"",1);addEv(i,G.grain,"cons",2,mo*30,"",1)}}catch(e){}
  const pop=window.__pop?window.__pop(i):0,mine=i===S.port||(S.offices&&S.offices[i])||isOwn(i);const t=E.ic+" "+L(E.n+" в городе "+P.n+".",E.n+" in "+P.n+".");if(mine||pop>15000)log(t,type==="fair"?"good":"bad");if(pop>20000)chron(t)}
 function endEv(i){const e=S.cev[i];if(!e)return;const P=PORTS[i];if(e.type==="siege"&&!isOwn(i)&&Math.random()<.25){let en=null;warsNow().list.forEach(w=>{if(w.a.includes(P.nat))en=w.b[0];else if(w.b.includes(P.nat))en=w.a[0]});if(en&&en!==P.nat){const a=altS();a.moved=a.moved||{};const old=P.nat;P.nat=en;a.moved[i]=en;const m=L("Город "+P.n+" пал после осады: теперь он принадлежит «"+nm(en)+"» (прежде «"+nm(old)+"»).","The city of "+P.n+" fell after a siege: it now belongs to “"+nm(en)+"”.");log("🛡 "+m,"hist");chron(m)}}delete S.cev[i]}
 function cevMonth(){S.cev=S.cev||{};S.pm=S.pm||{};Object.keys(S.pm).forEach(k=>{S.pm[k]=1+(S.pm[k]-1)*.85;if(Math.abs(S.pm[k]-1)<.005)delete S.pm[k]});
  Object.keys(S.cev).forEach(k=>{if(S.day>=S.cev[k].until)endEv(k)});if(Object.keys(S.cev).length>=12)return;
  PORTS.forEach((P,i)=>{if(P.off||P.slot||S.cev[i])return;const w=P.wealth||20,pop=window.__pop?window.__pop(i):1000,r=Math.random();let p;
   const fire=.004*(pop>3000?1.5:1)*(has(i,"water")?.5:1),pl=.003*(pop>8000?1.6:1)*(has(i,"sewer")?.3:1)*(has(i,"water")?.6:1)*(has(i,"hosp")?.6:1)*(has(i,"clinic")?.5:1),fa=.003*(w<30?2:1)*(has(i,"roads")?.7:1),ri=.003*(w<25?2:1),fr=w>30?.006:.001,sg=(atWar(P.nat)&&!P.inland&&w>20)?.02:0;
   const tbl=[["fire",fire],["plague",pl],["famine",fa],["riot",ri],["fair",fr],["siege",sg]];let acc=0;for(const [t,pp] of tbl){acc+=pp;if(r<acc){startEv(i,t);break}}});
  Object.keys(S.cev).forEach(k=>{const e=S.cev[k];if(e.type==="famine"&&Math.random()<.15&&!S.cev[k].riot){S.cev[k].riot=1;PORTS[k].wealth=clamp(PORTS[k].wealth-1,5,100)}});
  /* районы */
  PORTS.forEach((P,i)=>{const cd=S.cd&&S.cd[i];if(!cd||!cd.dist)return;const d=cd.dist;P.wealth=clamp(P.wealth+.03*(d.craft||0)+.02*(d.port||0),5,100)})}
 function distMonth(){S.cev={};S.pm={};PORTS.forEach((P,i)=>{const cd=S.cd&&S.cd[i];if(!cd||!cd.dist)return;const d=cd.dist;P.wealth=clamp(P.wealth+.03*(d.craft||0)+.02*(d.port||0),5,100)})}
 window.cityHelp=function(){const i=S.port,e=S.cev&&S.cev[i];if(!e)return;const pop=window.__pop?window.__pop(i):2000,c=Math.round(3500*K()*Math.pow(Math.max(.4,pop/3000),.3));if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}e.until=Math.min(e.until,S.day+5);PORTS[i].wealth=clamp(PORTS[i].wealth+1,5,100);cityState();cdOf(i).don=(cdOf(i).don||0)+c;rep(PORTS[i].nat,2);log("🤝 "+L("Вы помогли городу "+PORTS[i].n+" (−"+c+"): бедствие скоро закончится.","You helped "+PORTS[i].n+" (−"+c+"): the calamity will soon end."),"good");redraw()};
 /* районы */
 const ZN=["port","craft","res"],ZNAME={port:L("Портовый","Port"),craft:L("Ремесленный","Crafts"),res:L("Жилой","Residential")};
 const DEFZ=id=>({harbor:"port",power:"craft",aero:"craft",rail:"craft",prison:"craft",barracks:"craft",fort:"port"})[id]||"res";
 const distCost=(i,l)=>Math.round(2500*K()*(l+1)*(1+PORTS[i].wealth/80));
 const canPlan=i=>S.mayor&&S.mayor.port==i||isOwn(i);
 window.distUp=function(z){const i=S.port;if(!canPlan(i)){return}cityState();const c=cdOf(i);c.dist=c.dist||{port:0,craft:0,res:0};const l=c.dist[z]||0;if(l>=5)return;const cost=distCost(i,l);if(!payGold(cost,i)){log(L("Не хватает золота.","Not enough gold."),"bad");return}c.dist[z]=l+1;log("🏘 "+L("Район «"+ZNAME[z]+"» в "+PORTS[i].n+" развит до уровня "+(l+1)+".","District “"+ZNAME[z]+"” of "+PORTS[i].n+" is now level "+(l+1)+"."),"good");redraw()};
 window.distMove=function(id,z){const i=S.port;if(!canPlan(i))return;cityState();const c=cdOf(i);c.pd=c.pd||{};c.pd[id]=z;redraw()};
 function distBlock(){const i=S.port;if(!canPlan(i))return"";cityState();const c=cdOf(i),d=c.dist||{port:0,craft:0,res:0},pd=c.pd||{};let h=`<h4>🏘 ${L("Районы города","City districts")}</h4><table><tr><th>${L("Район","District")}</th><th>${L("Уровень","Level")}</th><th>${L("Эффект","Effect")}</th><th></th></tr>`+ZN.map(z=>`<tr><td>${ZNAME[z]}</td><td>${d[z]||0}/5</td><td>${z==="port"?L("торговля +1%/ур., рост населения","trade +1%/lvl, growth"):z==="craft"?L("процветание +0,03/мес. за ур.","prosperity +0.03/mo per lvl"):L("население +6% за ур.","population +6% per lvl")}</td><td>${(d[z]||0)<5?`<button onclick="distUp('${z}')">↑ ${distCost(i,d[z]||0)}</button>`:"max"}</td></tr>`).join("")+`</table>`;
  const built=Object.keys(c.done||{});if(built.length)h+=`<table><tr><th>${L("Здание","Building")}</th><th>${L("Район","District")}</th></tr>`+built.map(id=>{const pr=PROJ.find(x=>x.id===id);if(!pr||pr.rail)return"";const cur=pd[id]||DEFZ(id);return `<tr><td>${pr.n}</td><td>${ZN.map(z=>`<button class="${cur===z?"go":""}" onclick="distMove('${id}','${z}')">${ZNAME[z]}</button>`).join("")}</td></tr>`}).join("")+`</table>`;return h}
 const oTH=window.tabHall;if(typeof oTH==="function")window.tabHall=function(){let h=oTH.apply(this,arguments);try{const i=S.port,e=S.cev&&S.cev[i];if(e)h+=`<div class="debt">${EVT[e.type].ic} <b>${EVT[e.type].n}</b> ${L("до","until")} ${dateStr(e.until)} <button onclick="cityHelp()">${L("Помочь городу","Help the city")}</button></div>`;h+=distBlock()}catch(x){}return h};
 /* баннер события и партнёрства в окне порта */
 const oRW2=window.renderWin;if(typeof oRW2==="function")window.renderWin=function(){const r=oRW2.apply(this,arguments);try{if(WIN.open&&!(WIN.sea&&SAIL)){const hd=document.getElementById("whead"),i=WIN.at;let add="";const e=S.cev&&S.cev[i];if(e)add+=`<div class="info">${EVT[e.type].ic} <b>${EVT[e.type].n}</b> · ${L("до","until")} ${dateStr(e.until)} <button onclick="cityHelp()">${L("Помочь","Help")}</button></div>`;const pr=prtInfo(i);if(pr.tier>0)add+=`<div class="info">🤝 ${L("Партнёр","Partner")}: ${pr.name} · ${L("скидка","discount")} ${Math.round(pr.d*100)}%</div>`;if(add&&hd)hd.innerHTML+=add}}catch(x){}return r};
 /* ---------- репутация в порту (партнёры) ---------- */
 const TIERS=[[0,L("Незнакомец","Stranger"),0],[400,L("Знакомый","Acquaintance"),.02],[2000,L("Партнёр","Partner"),.04],[6000,L("Доверенное лицо","Trusted"),.06]];
 function prtInfo(i){const p=(S.prt&&S.prt[i])||0;let t=0;TIERS.forEach((x,k)=>{if(p>=x[0])t=k});return{tier:t,name:TIERS[t][1],d:TIERS[t][2],pts:p}}
 window.__prt=prtInfo;
 function wrapTrade(name){const o=window[name];if(typeof o!=="function")return;window[name]=function(){const g0=S.gold+(S.co?S.co.gold:0),P=S.port;const r=o.apply(this,arguments);try{const d=Math.abs(S.gold+(S.co?S.co.gold:0)-g0);if(d>0&&!PORTS[P].pirate){S.prt=S.prt||{};S.prt[P]=(S.prt[P]||0)+d/10}}catch(e){}return r}}
 ["buy","sell","buyWare","sellWare"].forEach(wrapTrade);
 /* ---------- дипломатия ---------- */
 const dip=()=>{S.dip=S.dip||{al:[],tr:[],emb:[],priv:{}};return S.dip};
 const pairHas=(l,a,b)=>l.some(x=>(x[0]===a&&x[1]===b)||(x[0]===b&&x[1]===a));
 const embHas=(a,b)=>dip().emb.some(x=>x[0]===a&&x[1]===b&&(!x[2]||x[2]>S.day));
 window.__tarInfo=function(){const P=PORTS[S.port],n=P.nat,f=flagNat(),D=dip();if(P.pirate||isOwn(S.port)||n===f)return{emb:0,tr:0,al:0,priv:0};return{emb:embHas(n,f)||embHas(f,n)?1:0,tr:pairHas(D.tr.filter(x=>x[2]>S.day),n,f)?1:0,al:pairHas(D.al,n,f)?1:0,priv:(D.priv[n]||0)>S.day?1:0,emba:S.emb&&S.emb[n]?1:0}};
 function sellF(){try{const t=window.__tarInfo(),pr=prtInfo(S.port).d,e=S.cev&&S.cev[S.port],dz=(S.cd&&S.cd[S.port]&&S.cd[S.port].dist)||{},mn=monoBonus(S.port);return(1-.2*t.emb+.03*t.tr+.04*t.al+.05*t.priv+(t.emba?.01:0))*(1+pr)*(e&&e.type==="fair"?1.05:1)*(1+.01*(dz.port||0))*(1+mn)*(e&&e.type==="siege"?.9:1)}catch(x){return 1}}
 function buyF(){try{const t=window.__tarInfo(),pr=prtInfo(S.port).d;return(1+.2*t.emb-.02*t.tr-.03*t.al-.04*t.priv)*(1-pr)}catch(x){return 1}}
 window.__sm=()=>sellF()*(1+.01*((S.uni&&S.uni.trade)||0));window.__bm=()=>buyF()*(1-.01*((S.uni&&S.uni.trade)||0));
 function dipMonth(){const D=dip(),nats=natsAll(),wl=warsNow().list;
  D.emb=D.emb.filter(x=>x[2]?x[2]>S.day:wl.some(w=>w.id===x[3]));wl.forEach(w=>{const a=w.a[0],b=w.b[0];if(!a||!b)return;[[a,b],[b,a]].forEach(([x,y])=>{if(!D.emb.some(e=>e[0]===x&&e[1]===y))D.emb.push([x,y,0,w.id])})});
  D.al=D.al.filter(x=>nats.includes(x[0])&&nats.includes(x[1])&&!warBetween(x[0],x[1])&&Math.random()>.01);
  wl.forEach(w=>{const A=w.a[0],B=w.b[0];nats.forEach(C=>{if(C===A||C===B||D.al.some(x=>x.includes(C)&&(x.includes(A)||x.includes(B))))return;if(Math.random()<.04&&!atWar(C)){D.al.push([C,Math.random()<.5?A:B]);const m=L("Союз: «"+nm(D.al[D.al.length-1][0])+"» и «"+nm(D.al[D.al.length-1][1])+"».","Alliance: “"+nm(D.al[D.al.length-1][0])+"” and “"+nm(D.al[D.al.length-1][1])+"”.");if(nats.length<20)chron(m)}})});
  D.tr=D.tr.filter(x=>x[2]>S.day);if(Math.random()<.4){const a=pick(nats),b=pick(nats);if(a!==b&&!warBetween(a,b)&&!pairHas(D.tr,a,b))D.tr.push([a,b,S.day+60*30])}
  Object.keys(D.priv).forEach(k=>{if(D.priv[k]<=S.day)delete D.priv[k]})}
 window.dipPriv=function(n){const c=Math.round(4000*K()*(1+strengthOf(n)));if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}if(Math.random()<clamp(.6+repOf(n)/200+(S.emb&&S.emb[n]?.12:0),.2,.95)){dip().priv[n]=S.day+5*365;log("🏳 "+L("«"+nm(n)+"» даровала вашей компании торговые привилегии на 5 лет.","“"+nm(n)+"” granted your company trade privileges for 5 years."),"good")}else{rep(n,-3);log("🏳 "+L("«"+nm(n)+"» отказала в привилегиях.","“"+nm(n)+"” refused the privileges."),"bad")}redraw()};
 window.dipEmbassy=function(n){S.emb=S.emb||{};if(S.emb[n]){delete S.emb[n];redraw();return}const c=Math.round(5000*K());if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}S.emb[n]={since:S.day,skill:1+Math.floor(Math.random()*3)};rep(n,5);log("🏛 "+L("В «"+nm(n)+"» отправлен посол.","An ambassador was sent to “"+nm(n)+"”."),"good");redraw()};
 window.dipTreaty=function(n,kind){if(!S.state){return}const D=dip(),c=Math.round((kind==="al"?15000:8000)*K());if(kind==="al"&&!pairHas(D.tr,"YOU",n)){log(L("Союзу должен предшествовать торговый договор.","A trade treaty must come before an alliance."),"bad");return}if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}if(Math.random()<clamp((kind==="al"?.3:.5)+repOf(n)/250,.1,.9)){if(kind==="al")D.al.push(["YOU",n]);else D.tr.push(["YOU",n,S.day+60*30]);log("🏳 "+L("С «"+nm(n)+"» подписан "+(kind==="al"?"союз":"торговый договор")+".","A "+(kind==="al"?"treaty of alliance":"trade treaty")+" is signed with “"+nm(n)+"”."),"good")}else log("🏳 "+L("«"+nm(n)+"» отклонила предложение.","“"+nm(n)+"” rejected the offer."),"bad");redraw()};
 window.dipMediate=function(id){const w=warsNow().list.find(x=>x.id===id);if(!w)return;const emb=[...w.a,...w.b].map(n=>S.emb&&S.emb[n]).filter(Boolean);if(!emb.length){log(L("Нужен посол в одной из воюющих стран.","An ambassador in one of the warring states is needed."),"bad");return}const c=Math.round(6000*K());if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}const sk=Math.max(...emb.map(e=>e.skill));if(Math.random()<clamp(.3+.08*sk,.1,.8)){const a=altS();a.ended[id]={k:nowK()};a.ver++;(S.rwars||[]).forEach(r=>{if(r.id===id)r.ek=Math.min(r.ek,nowK())});AWC.day=-1;const m=L("Ваше посредничество остановило войну «"+w.n+"».","Your mediation stopped the war “"+w.n+"”.");log("🕊 "+m,"good");chron(m)}else log("🕊 "+L("Посредничество не удалось.","Mediation failed."),"bad");redraw()};
 function embMonth(){S.emb=S.emb||{};Object.keys(S.emb).forEach(n=>{const e=S.emb[n];const up=Math.round(100*K());if(!payX(up)){delete S.emb[n];log(L("Посольство в «"+nm(n)+"» закрыто: нет денег.","The embassy in “"+nm(n)+"” closed: no money."),"bad");return}rep(n,.4);try{if(window.__sbx&&S.co){const t=window.__sbx.rWar(n)||window.__sbx.rEvent(n)||window.__sbx.rRuler(n);if(t)window.__sbx.addIntel(L("Посол: ","Ambassador: ")+t,L("посольство","embassy"))}}catch(x){}})}
 function dipHtml(){const D=dip(),nats=natsAll(),f=flagNat(),wl=warsNow().list;
  let h=`<h3>🏳 ${L("Дипломатия","Diplomacy")}</h3><table><tr><th>${L("Государство","State")}</th><th>${L("Репутация","Reputation")}</th><th>${L("Статус","Status")}</th><th>${L("Посол","Ambassador")}</th><th></th></tr>`+nats.map(n=>{const st=[];if(embHas(n,f)||embHas(f,n))st.push("🚫 "+L("эмбарго","embargo"));if(pairHas(D.al,n,f))st.push("🤝 "+L("союз","alliance"));if(pairHas(D.tr.filter(x=>x[2]>S.day),n,f))st.push("📜 "+L("договор","treaty"));if((D.priv[n]||0)>S.day)st.push("⭐ "+L("привилегии до ","privileges until ")+dateStr(D.priv[n]));if(atWar(n))st.push("⚔");
   return `<tr><td>${nm(n)}</td><td>${Math.round(repOf(n))}</td><td>${st.join(" · ")||"—"}</td><td>${S.emb&&S.emb[n]?"✔ "+skl(S.emb[n].skill):"—"}</td><td><button onclick="dipPriv('${n}')">${L("Привилегии","Privileges")} (${Math.round(4000*K()*(1+strengthOf(n)))})</button><button onclick="dipEmbassy('${n}')">${S.emb&&S.emb[n]?L("Отозвать посла","Recall"):L("Посол","Ambassador")+" ("+Math.round(5000*K())+")"}</button>${S.state?`<button onclick="dipTreaty('${n}','tr')">${L("Договор","Treaty")}</button><button onclick="dipTreaty('${n}','al')">${L("Союз","Alliance")}</button>`:""}</td></tr>`}).join("")+`</table>`;
  h+=`<h4>${L("Мировая дипломатия","World diplomacy")}</h4><div>🤝 ${D.al.map(x=>nm(x[0])+" — "+nm(x[1])).join("; ")||"—"}</div><div>📜 ${D.tr.filter(x=>x[2]>S.day).map(x=>nm(x[0])+" — "+nm(x[1])).join("; ")||"—"}</div><div>🚫 ${D.emb.filter(x=>x[2]?x[2]>S.day:true).map(x=>nm(x[0])+" → "+nm(x[1])).join("; ")||"—"}</div>`;
  if(wl.length)h+=`<h4>${L("Войны","Wars")}</h4><table>`+wl.map(w=>`<tr><td>${w.n}</td><td><button onclick="dipMediate('${w.id}')">🕊 ${L("Посредничество","Mediate")} (${Math.round(6000*K())})</button></td></tr>`).join("")+`</table>`;return h}
 window.openDip=function(){dlg("dip",dipHtml(),980)};
 /* ---------- гильдии и монополии ---------- */
 const MONO=()=>{S.mono=S.mono||{};return S.mono};
 const incEst=(i,j)=>{const k=ECON[i][j];return Math.round(priceOf(i,j)*Math.max(15,(k.s||0)*.03)*.25)};
 function monoBonus(i){let b=0;try{const m=MONO();Object.keys(m).forEach(k=>{const [ci]=k.split("|");if(+ci===i)b+=.01})}catch(e){}return Math.min(.05,b)}
 window.monoBuy=function(j){const i=S.port,k=i+"|"+j;if(MONO()[k])return;const c=incEst(i,j)*14;if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}MONO()[k]={since:S.day};log("🏛 "+L("Куплена монополия на «"+GOODS[j][0]+"» в "+PORTS[i].n+" (−"+c+").","Bought the monopoly on “"+GOODS[j][0]+"” in "+PORTS[i].n+" (−"+c+")."),"good");redraw()};
 window.monoSell=function(j){const k=S.port+"|"+j;if(MONO()[k]){delete MONO()[k];redraw()}};
 function monoHtml(){const i=S.port;let h=`<h3>🏛 ${L("Гильдии и монополии","Guilds and monopolies")}: ${PORTS[i].n}</h3>`;const js=GOODS.map((g,j)=>j).filter(j=>goodOn(j)&&ECON[i][j]&&!ECON[i][j].off&&!(window.__BLK&&window.__BLK.includes(j))).sort((a,b)=>incEst(i,b)-incEst(i,a)).slice(0,14);
  h+=`<table><tr><th>${L("Товар","Goods")}</th><th>${L("Гильдия","Guild")}</th><th>${L("Доход в мес.","Income/mo")}</th><th>${L("Цена","Price")}</th><th></th></tr>`+js.map(j=>{const own=MONO()[i+"|"+j],inc=incEst(i,j),gl=hs(i+"|"+j)%4===0;return `<tr><td>${GOODS[j][0]}</td><td>${gl?L("Гильдия «"+PORTS[i].n.slice(0,6)+"»","Guild"):"—"}</td><td>${inc}</td><td>${inc*14}</td><td>${own?`<button class="go" onclick="monoSell(${j})">✔ ${L("Отказаться","Release")}</button>`:`<button onclick="monoBuy(${j})">${L("Купить","Buy")}</button>`}</td></tr>`}).join("")+`</table><div class="info">${L("Монополий у вас","You hold")}: ${Object.keys(MONO()).length}</div>`;return h}
 window.openMono=function(){dlg("mono",monoHtml(),860)};
 function monoMonth(){const m=MONO();let tot=0;Object.keys(m).forEach(k=>{const [i,j]=k.split("|").map(Number);if(!PORTS[i]||PORTS[i].off){delete m[k];return}const inc=Math.round(incEst(i,j)*rnd(.8,1.2));tot+=inc});if(tot>0){if(S.co)S.co.gold+=tot;else S.gold+=tot;log("🏛 "+L("Монополии принесли "+tot+".","Monopolies earned "+tot+"."),"co")}}
 /* ---------- акции компании ---------- */
 const IPO=()=>{if(!S.co)return null;S.co.ipo=S.co.ipo||{sh:1000,own:1000,price:0,div:0,raider:0,listed:false};return S.co.ipo};
 function bookValue(){if(!S.co)return 0;let v=S.co.gold;Object.keys(S.offices||{}).forEach(k=>{S.offices[k].stock.forEach((st,j)=>{v+=st.q*(st.cost||GOODS[j][1])})});S.co.ships.forEach(sh=>{v+=(sh.def&&sh.def.price)||2500});return Math.round(v)}
 const priceNow=()=>{const o=IPO();return Math.max(1,Math.round(bookValue()/o.sh*(o.mood||1)*10)/10)};
 window.ipoSell=function(n){const o=IPO();if(!o)return;const maxPub=Math.floor(o.sh*.49)-(o.sh-o.own-o.raider*0),room=Math.floor(o.sh*.49)-(o.sh-o.own);const q=Math.min(n,room,o.own);if(q<=0){log(L("Нельзя продать больше 49% акций.","You cannot sell more than 49% of the shares."),"bad");return}const p=priceNow(),sum=Math.round(q*p*.97);o.own-=q;o.listed=true;S.co.gold+=sum;log("📈 "+L("Выпущено "+q+" акций по "+p+": получено "+sum+".","Issued "+q+" shares at "+p+": received "+sum+"."),"good");redraw()};
 window.ipoBuy=function(n){const o=IPO();if(!o)return;const pub=o.sh-o.own,q=Math.min(n,pub);if(q<=0)return;const c=Math.round(q*priceNow()*1.05);if(!payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}o.own+=q;o.raider=Math.max(0,o.raider-q);log("📈 "+L("Выкуплено "+q+" акций (−"+c+").","Bought back "+q+" shares (−"+c+")."),"good");redraw()};
 window.ipoDiv=function(p){const o=IPO();if(o){o.div=p;redraw()}};
 window.ipoDefend=function(){const o=IPO();if(!o||!o.takeover)return;const q=Math.round(o.sh*.25),c=Math.round(q*priceNow()*1.3);if(!payX(c)){log(L("Не хватает денег на защиту.","Not enough money to defend."),"bad");return}o.own+=q;o.raider=Math.max(0,o.raider-q);o.takeover=false;log("🛡 "+L("Поглощение отражено: выкуплено "+q+" акций (−"+c+").","Takeover repelled: "+q+" shares bought (−"+c+")."),"good");closeDlg();redraw()};
 window.ipoYield=function(){const o=IPO();if(!o||!o.takeover)return;S.co.gold=Math.round(S.co.gold*.5);o.own=Math.round(o.sh*.51);o.raider=Math.round(o.sh*.3);o.takeover=false;log("📉 "+L("Вы уступили часть компании рейдерам: казна уменьшилась вдвое.","You gave in to the raiders: the treasury is halved."),"bad");closeDlg();redraw()};
 function ipoMonth(){const o=IPO();if(!o||!o.listed)return;o.mood=clamp((o.mood||1)+rnd(-.06,.06),.7,1.5);const pub=o.sh-o.own,pf=pub/o.sh;
  if(o.div>0&&pf>0){const d=Math.round(bookValue()*.015*(o.div/100)*pf);if(d>0&&S.co.gold>=d){S.co.gold-=d;o.lastDiv=d}}
  if(pf>0&&!o.takeover){o.raider=Math.min(pub,o.raider+Math.round(o.sh*.015*(o.mood<.95?2:1)));if(o.raider>=o.sh*.4&&o.own<o.sh*.5){o.takeover=true;const q=Math.round(o.sh*.25),c=Math.round(q*priceNow()*1.3);dlg("ipo",`<h3>📉 ${L("Враждебное поглощение","Hostile takeover")}</h3><p>${L("Рейдеры скупили "+o.raider+" акций вашей компании и требуют контроль.","Raiders have bought "+o.raider+" shares of your company and demand control.")}</p><div class="srow"><button class="go" onclick="ipoDefend()">🛡 ${L("Защитить: выкупить 25% акций","Defend: buy back 25%")} (${c})</button><button onclick="ipoYield()">${L("Уступить: казна −50%","Yield: treasury −50%")}</button></div>`,640)}}}
 function ipoHtml(){const o=IPO();if(!o)return`<p>${L("Нужна компания.","A company is needed.")}</p>`;const p=priceNow(),pub=o.sh-o.own;return `<h3>📈 ${L("Акции компании","Company shares")}</h3><table><tr><td>${L("Стоимость компании","Book value")}</td><td>${bookValue()}</td></tr><tr><td>${L("Курс акции","Share price")}</td><td>${p}</td></tr><tr><td>${L("Ваши акции","Your shares")}</td><td>${o.own}/${o.sh} (${Math.round(o.own/o.sh*100)}%)</td></tr><tr><td>${L("В обращении","Public")}</td><td>${pub}${o.raider>0?` · ${L("у рейдеров","raiders")} ${Math.round(o.raider)}`:""}</td></tr><tr><td>${L("Дивиденды","Dividends")}</td><td>${[0,25,50,75].map(v=>`<button class="${o.div===v?"go":""}" onclick="ipoDiv(${v})">${v}%</button>`).join("")}${o.lastDiv?` · ${L("выплачено","paid")} ${o.lastDiv}`:""}</td></tr></table><div class="srow"><button onclick="ipoSell(100)">${L("Выпустить 10%","Issue 10%")}</button><button onclick="ipoSell(250)">${L("Выпустить 25%","Issue 25%")}</button><button onclick="ipoBuy(100)">${L("Выкупить 10%","Buy back 10%")}</button></div>`}
 window.openIpo=function(){dlg("ipo",ipoHtml(),700)};
 /* ---------- бюджет государства ---------- */
 const BUD=()=>{S.bud=S.bud||{tr:0,tax:1,unrest:0,last:null};return S.bud};
 const ownList=()=>Object.keys(S.own||{}).map(Number).filter(i=>PORTS[i]&&!PORTS[i].off);
 function budCalc(){const b=BUD(),rate=[.7,1,1.3][b.tax],cs=ownList();let inc=0;cs.forEach(i=>{inc+=(window.__pop?window.__pop(i):1000)*.08*rate*(1+(PORTS[i].wealth||20)/200)});inc=Math.round(inc*K());const army=Math.round((typeof armyPow==="function"?armyPow():0)*12*K()),navy=Math.round((S.navy||0)*80*K()),off=Math.round(cs.length*80*K());return{inc,army,navy,off,net:inc-army-navy-off,n:cs.length}}
 window.budTax=function(k){BUD().tax=k;redraw()};
 window.budMove=function(x){const b=BUD();if(x>0){if(S.gold<x){log(L("Не хватает золота.","Not enough gold."),"bad");return}S.gold-=x;b.tr+=x}else{x=-x;if(b.tr<x)x=Math.max(0,Math.floor(b.tr));b.tr-=x;S.gold+=x}redraw()};
 function budMonth(){if(!S.state)return;const b=BUD(),c=budCalc();b.tr+=c.net;b.last=c;
  if(b.tr<0){b.unrest=Math.min(100,b.unrest+8);if(S.army)["inf","cav","art"].forEach(t=>S.army[t]=Math.round(S.army[t]*.97));log("💰 "+L("Казна государства пуста: армия не получает жалованья, растёт недовольство.","The state treasury is empty: the army is unpaid and unrest grows."),"bad")}else b.unrest=Math.max(0,b.unrest-3);
  b.unrest=clamp(b.unrest+(b.tax===2?4:b.tax===0?-2:0),0,100);
  if(b.unrest>60&&Math.random()<.2){const cs=ownList();if(cs.length){const i=pick(cs);if(!S.cev||!S.cev[i])startEv(i,"riot")}}
  if(b.unrest>90&&Math.random()<.25){const cs=ownList().filter(i=>!(S.state&&S.state.cap===i));if(cs.length){const i=pick(cs);delete S.own[i];const a=altS();a.moved=a.moved||{};const old=PORTS[i].nat0||S.state.mother||"EN";PORTS[i].nat=old;a.moved[i]=old;b.unrest=45;b.tr=Math.round(b.tr*.5);const m=L("Мятеж: город "+PORTS[i].n+" вышел из-под вашей власти.","Mutiny: the city of "+PORTS[i].n+" left your rule.");log("⚔ "+m,"bad");chron(m)}}}
 window.tabBudget=function(){const b=BUD(),c=b.last||budCalc();return `<h3>💰 ${L("Бюджет государства","State budget")}</h3><table><tr><td>${L("Казна","Treasury")}</td><td><b>${Math.round(b.tr)}</b> <button onclick="budMove(1000)">+1000</button><button onclick="budMove(10000)">+10000</button><button onclick="budMove(-1000)">−1000</button><button onclick="budMove(-10000)">−10000</button></td></tr><tr><td>${L("Налоги","Taxes")}</td><td>${[L("низкие","low"),L("обычные","normal"),L("высокие","high")].map((n,k)=>`<button class="${b.tax===k?"go":""}" onclick="budTax(${k})">${n}</button>`).join("")}</td></tr><tr><td>${L("Города","Cities")}</td><td>${c.n}</td></tr><tr><td>${L("Доход в месяц","Monthly income")}</td><td>+${c.inc}</td></tr><tr><td>${L("Армия","Army")}</td><td>−${c.army}</td></tr><tr><td>${L("Флот","Navy")}</td><td>−${c.navy}</td></tr><tr><td>${L("Чиновники","Officials")}</td><td>−${c.off}</td></tr><tr><td>${L("Итого","Net")}</td><td><b>${c.net>=0?"+":""}${c.net}</b></td></tr><tr><td>${L("Недовольство","Unrest")}</td><td>${Math.round(b.unrest)}%</td></tr></table>`};
 /* ---------- контрразведка, суд, контрабанда (вкладки СБ) ---------- */
 const X=()=>window.__sbx;
 function sbS(){return X().sb()}
 function moleMonth(){if(!S.co)return;const s=sbS();s.moles=s.moles||[];s.pris=s.pris||[];s.dbl=s.dbl||[];s.deza=s.deza||{};const nats=natsAll().filter(n=>n!==flagNat());if(!nats.length)return;const p=.03*(1+(S.state?1:0)+(warsNow().list.length>2?1:0))*(s.fear&&s.fear>S.day?.5:1);
  if(Math.random()<p){const n=pick(nats);if(!(s.deza[n]&&s.deza[n]>S.day))s.moles.push({id:++s.id,nat:n,name:rname(),skill:1+Math.floor(Math.random()*3),since:S.day,prog:0,found:false})}
  const ws=X().skillSum("watch");s.moles.forEach(m=>{if(m.found)return;m.prog+=8+12*ws+Math.random()*6;const leak=Math.min(S.co.gold*.01,800*K());S.co.gold-=Math.round(leak);if(m.prog>=100){m.found=true;log("🛡 "+L("СБ раскрыла шпиона «"+nm(m.nat)+"»: "+m.name+". Решите его судьбу.","SB uncovered a spy of “"+nm(m.nat)+"”: "+m.name+". Decide his fate."),"good")}});
  s.dbl.forEach(d=>{const t=X().rWar(d.nat)||X().rEvent(d.nat);if(t)X().addIntel(L("Двойной агент: ","Double agent: ")+t,L("двойной агент","double agent"))});
  s.moles=s.moles.filter(m=>!(m.found&&m.gone))}
 window.sbMole=function(id,act){const s=sbS(),m=(s.moles||[]).find(x=>x.id===id);if(!m||!m.found)return;
  if(act==="arrest"){s.pris.push({id:++s.id,nat:m.nat,name:m.name,skill:m.skill});m.gone=true;rep(m.nat,-4);log("🛡 "+L("Шпион "+m.name+" арестован.","Spy "+m.name+" arrested."))}
  else if(act==="turn"){const c=Math.round(2000*K());if(!X().payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}if(Math.random()<clamp(.45+.08*X().skillSum("ops"),.2,.85)){s.dbl.push({id:++s.id,nat:m.nat,name:m.name,since:S.day});m.gone=true;log("🕵 "+L("Шпион "+m.name+" перевербован: теперь он двойной агент.","Spy "+m.name+" has been turned into a double agent."),"good")}else{m.gone=true;log("🕵 "+L("Перевербовка не удалась: шпион бежал.","The turning failed: the spy escaped."),"bad")}}
  else if(act==="ignore"){m.prog=-1e9;m.found=true;m.gone=true}
  s.moles=s.moles.filter(x=>!x.gone);redraw()};
 window.sbTrial=function(id,act){const s=sbS(),p=(s.pris||[]).find(x=>x.id===id);if(!p)return;
  if(act==="execute"){rep(p.nat,-8);s.fear=S.day+365;log("⚖ "+L("Шпион "+p.name+" казнён: чужие агенты станут осторожнее.","Spy "+p.name+" was executed: foreign agents will be more cautious."),"good")}
  else if(act==="ransom"){if(repOf(p.nat)<-20){log(L("«"+nm(p.nat)+"» не хочет платить.","“"+nm(p.nat)+"” will not pay."),"bad");return}const g=Math.round(2500*K()*(1+p.skill));S.gold+=g;rep(p.nat,1);log("⚖ "+L("За шпиона получен выкуп "+g+".","A ransom of "+g+" was received for the spy."),"good")}
  else{rep(p.nat,6);log("⚖ "+L("Шпион отпущен: репутация у «"+nm(p.nat)+"» выросла.","Spy released: reputation with “"+nm(p.nat)+"” improved."))}
  s.pris=s.pris.filter(x=>x.id!==id);redraw()};
 window.sbDeza=function(id){const s=sbS(),d=(s.dbl||[]).find(x=>x.id===id);if(!d)return;const c=Math.round(3000*K());if(!X().payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}s.deza=s.deza||{};s.deza[d.nat]=S.day+180;if(s.retal)delete s.retal[d.nat];log("🕵 "+L("Двойной агент скормил «"+nm(d.nat)+"» дезинформацию: полгода от неё не ждать подвохов.","The double agent fed “"+nm(d.nat)+"” disinformation: no tricks from it for half a year."),"good");redraw()};
 window.__sbCounter=function(){const s=sbS(),ml=(s.moles||[]).filter(m=>m.found),pl=s.pris||[],dl=s.dbl||[],hid=(s.moles||[]).filter(m=>!m.found).length;
  let h=`<div class="srow">${L("Идёт расследование","Under investigation")}: ${hid>0?L("есть признаки утечки","signs of a leak"):L("всё спокойно","all quiet")} · ${L("Агентов на контрразведке","Counter-intel agents")}: ${X().skillSum("watch")}</div>`;
  h+=`<h4>${L("Раскрытые шпионы","Uncovered spies")}</h4>`+(ml.length?`<table>`+ml.map(m=>`<tr><td>${m.name} (${nm(m.nat)}) ${skl(m.skill)}</td><td><button onclick="sbMole(${m.id},'arrest')">${L("Арестовать","Arrest")}</button><button onclick="sbMole(${m.id},'turn')">${L("Перевербовать","Turn")} (${Math.round(2000*K())})</button><button onclick="sbMole(${m.id},'ignore')">${L("Оставить","Leave")}</button></td></tr>`).join("")+`</table>`:`<div class="info">—</div>`);
  h+=`<h4>⚖ ${L("Суд","Trial")}</h4>`+(pl.length?`<table>`+pl.map(p=>`<tr><td>${p.name} (${nm(p.nat)})</td><td><button onclick="sbTrial(${p.id},'execute')">${L("Казнить","Execute")}</button><button onclick="sbTrial(${p.id},'ransom')">${L("Выкуп","Ransom")}</button><button onclick="sbTrial(${p.id},'release')">${L("Отпустить","Release")}</button></td></tr>`).join("")+`</table>`:`<div class="info">—</div>`);
  h+=`<h4>${L("Двойные агенты","Double agents")}</h4>`+(dl.length?`<table>`+dl.map(d=>`<tr><td>${d.name} (${nm(d.nat)})</td><td><button onclick="sbDeza(${d.id})">${L("Скормить дезу","Feed disinformation")} (${Math.round(3000*K())})</button></td></tr>`).join("")+`</table>`:`<div class="info">—</div>`);return h};
 /* контрабанда */
 const SN=()=>{S.sn=S.sn||{caches:{},fronts:{}};return S.sn};
 const cacheCost=i=>Math.round(3000*K()*(1+PORTS[i].wealth/60)),frontCost=i=>Math.round(5000*K()*(1+PORTS[i].wealth/60));
 window.snBuild=function(kind){const i=S.port,sn=SN();if(kind==="cache"){if(sn.caches[i])return;const c=cacheCost(i);if(!X().payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}sn.caches[i]={stock:{},since:S.day}}else{if(sn.fronts[i])return;const c=frontCost(i);if(!X().payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}sn.fronts[i]={since:S.day}}redraw()};
 window.snMove=function(j,n,dir){const i=S.port,c=SN().caches[i];if(!c)return;const cap=150,load=Object.values(c.stock).reduce((a,b)=>a+b,0);if(dir>0){n=Math.min(n,S.cargo[j]||0,cap-load);if(n<=0)return;S.cargo[j]-=n;c.stock[j]=(c.stock[j]||0)+n}else{n=Math.min(n,c.stock[j]||0,ship().cap-load_());if(n<=0)return;c.stock[j]-=n;if(!c.stock[j])delete c.stock[j];S.cargo[j]=(S.cargo[j]||0)+n}redraw()};
 const load_=()=>S.cargo.reduce((a,b)=>a+b,0);
 const raidP=i=>Math.min(.4,.03*(STRONG.includes(PORTS[i].nat)?1.4:1)*(SN().fronts[i]?.4:1)*Math.pow(.9,X().skillSum("watch")));
 function snMonth(){const sn=SN();Object.keys(sn.caches).forEach(k=>{const rent=Math.round(80*K());if(!X().payX(rent)){delete sn.caches[k];return}if(sn.fronts[k]&&!X().payX(Math.round(150*K())))delete sn.fronts[k];if(Math.random()<raidP(+k)){const c=sn.caches[k],tot=Object.values(c.stock).reduce((a,b)=>a+b,0);delete sn.caches[k];delete sn.fronts[k];const fine=Math.round(1500*K());if(S.co)S.co.gold=Math.max(0,S.co.gold-fine);rep(PORTS[k].nat,-6);log("🚔 "+L("Облава: тайный склад в "+PORTS[k].n+" вскрыт, потеряно "+tot+" ед. и штраф "+fine+".","Raid: the secret cache in "+PORTS[k].n+" was found, "+tot+" units lost and a fine of "+fine+"."),"bad")}})}
 window.__sbSmug=function(){const i=S.port,sn=SN(),c=sn.caches[i],bl=(window.__BLK||[]).filter(j=>goodOn(j));let h=`<h4>${PORTS[i].n}</h4>`;
  h+=c?`<table><tr><th>${L("Товар","Goods")}</th><th>${L("На корабле","Aboard")}</th><th>${L("В тайнике","In cache")}</th><th></th></tr>`+bl.map(j=>`<tr><td>${GOODS[j][0]}</td><td>${S.cargo[j]||0}</td><td>${c.stock[j]||0}</td><td><button onclick="snMove(${j},10,1)">→10</button><button onclick="snMove(${j},999,1)">→${L("всё","all")}</button><button onclick="snMove(${j},10,-1)">←10</button><button onclick="snMove(${j},999,-1)">←${L("всё","all")}</button></td></tr>`).join("")+`</table>`:`<div class="srow"><button onclick="snBuild('cache')">${L("Построить тайный склад","Build a secret cache")} (${cacheCost(i)})</button></div>`;
  h+=`<div class="srow">${sn.fronts[i]?`✔ ${L("Подставная фирма работает: риск облавы ниже","A front firm operates: lower raid risk")}`:`<button onclick="snBuild('front')">${L("Основать подставную фирму","Set up a front firm")} (${frontCost(i)})</button>`} · ${L("риск облавы в месяц","raid risk per month")}: ${Math.round(raidP(i)*100)}%</div>`;
  const all=Object.keys(sn.caches);if(all.length)h+=`<h4>${L("Все тайники","All caches")}</h4><table>`+all.map(k=>`<tr><td>${PORTS[k].n}</td><td>${Object.values(sn.caches[k].stock).reduce((a,b)=>a+b,0)}/150</td><td>${sn.fronts[k]?"🏢":""}</td><td>${Math.round(raidP(+k)*100)}%</td></tr>`).join("")+`</table>`;return h};
 /* дополнительные операции СБ */
 window.sbOp2=function(kind,a,b){const x=X();if(!x.needOps())return;const K0=K();
  if(kind==="coup"){const nat=a;if(x.spiesIn(nat)<1){log(L("Для переворота нужен шпион в этом государстве.","A spy in this state is needed for a coup."),"bad");return}const c=Math.round(12000*K0);if(!x.payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}const p=clamp(.2+.08*x.skillSum("ops")+.12*x.spiesIn(nat)-.4*x.strength(nat),.05,.8);
   if(Math.random()<p){revolution(nat,true)}else{log("🕵 "+L("Переворот в «"+nm(nat)+"» провалился (шанс был "+Math.round(p*100)+"%).","The coup in “"+nm(nat)+"” failed (chance "+Math.round(p*100)+"%)."),"bad");x.opFail(nat)}}
  else if(kind==="breaktr"||kind==="embargo"){if(!a||!b||a===b)return;const D=dip();if(kind==="breaktr"&&!pairHas(D.tr,a,b)&&!pairHas(D.al,a,b)){log(L("Между ними нет договора.","There is no treaty between them."),"bad");return}const c=Math.round((kind==="embargo"?8000:7000)*K0);if(!x.payX(c)){log(L("Не хватает денег.","Not enough money."),"bad");return}const r=x.opRollPub(a,x.spiesIn(b)?.04:0);
   if(r.ok){if(kind==="breaktr"){D.tr=D.tr.filter(t=>!((t[0]===a&&t[1]===b)||(t[0]===b&&t[1]===a)));D.al=D.al.filter(t=>!((t[0]===a&&t[1]===b)||(t[0]===b&&t[1]===a)));log("✂ "+L("Договор между «"+nm(a)+"» и «"+nm(b)+"» расторгнут вашими интригами.","The treaty between “"+nm(a)+"” and “"+nm(b)+"” was broken by your intrigues."),"good")}else{D.emb.push([a,b,S.day+24*30,"s"]);log("🚫 "+L("«"+nm(a)+"» ввела эмбарго против «"+nm(b)+"» на два года.","“"+nm(a)+"” imposed an embargo on “"+nm(b)+"” for two years."),"good")}}
   else{log("🕵 "+L("Интрига провалилась.","The intrigue failed."),"bad");x.opFail(a)}}
  redraw()};
 function revolution(nat,byYou){try{const a=altS(),y=curY(),r=rulerOf(nat);if(r&&!r.dead){a.dead=a.dead||{};a.dead[nat]={k0:r.start,until:Math.min(r.next||y+8,y+6),name:r.name};a.smut=a.smut||{};a.smut[nat]=nowK()+18}
  warsNow().list.forEach(w=>{if(w.a.includes(nat)||w.b.includes(nat)){a.ended[w.id]={k:nowK()};(S.rwars||[]).forEach(q=>{if(q.id===w.id)q.ek=Math.min(q.ek,nowK())})}});
  PORTS.forEach(p=>{if(p.nat===nat&&!p.off&&!isOwn(PORTS.indexOf(p)))p.wealth=clamp(p.wealth-2,5,100)});a.ver++;AWC.day=-1;
  const m=byYou?L("В «"+nm(nat)+"» произошёл переворот: правитель свергнут, войны прекращены. Новая власть обязана вам.","A coup in “"+nm(nat)+"”: the ruler is deposed, wars end. The new regime owes you."):L("В «"+nm(nat)+"» вспыхнула революция: правитель свергнут, войны прекращены.","A revolution broke out in “"+nm(nat)+"”: the ruler is deposed and wars end.");
  if(byYou){rep(nat,25);dip().priv[nat]=S.day+5*365;dip().emb=dip().emb.filter(e=>e[0]!==nat&&e[1]!==nat)}log("🔔 "+m,"hist");chron(m)}catch(e){}}
 function revMonth(){const nats=natsAll();nats.forEach(n=>{const wl=warsNow().list.filter(w=>w.a.includes(n)||w.b.includes(n)).length,p=.0008*(1+wl)*(1+((S.alt&&S.alt.smut&&S.alt.smut[n])?1:0));if(Math.random()<p)revolution(n,false)})}
 /* ---------- месячный тик ---------- */
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over&&dateOf(S.day).d===1){const run=f=>{try{f()}catch(e){window.__e30=e}};run(distMonth);run(dipMonth);run(embMonth);run(monoMonth);run(ipoMonth);run(budMonth);run(moleMonth);run(snMonth);run(revMonth);run(partnerContracts)}}catch(e){}return r};
 function partnerContracts(){if(!S.prt)return;Object.keys(S.prt).forEach(k=>{const i=+k,pr=prtInfo(i);if(pr.tier<2||Math.random()>.08||(S.contracts||[]).filter(c=>c.excl).length>=4)return;const n=PORTS[i].nat;const ok=CTYPES.filter(ct=>ct.cond(n,i)&&ct.g().some(j=>j!=null&&goodOn(j)));if(!ok.length)return;const ct=pick(ok),gl=ct.g().filter(j=>j!=null&&goodOn(j)),j=pick(gl),q=Math.round((ct.q[0]+Math.random()*(ct.q[1]-ct.q[0]))*Math.max(1,vol())),pr2=Math.round(Math.max(Math.round(GOODS[j][1]*1.3),priceOf(i,j)*(ct.m[0]+Math.random()*(ct.m[1]-ct.m[0])))*1.35);S.contracts.push({id:++S.cid,k:ct.k,t:L("Эксклюзивный контракт","Exclusive contract"),ic:"🤝",nat:n,port:i,j,q,pr:pr2,due:S.day+ct.d+30,excl:1});log("🤝 "+L("Партнёры в "+PORTS[i].n+" предлагают эксклюзивный контракт: "+q+" ед. «"+GOODS[j][0]+"» по "+pr2+".","Partners in "+PORTS[i].n+" offer an exclusive contract: "+q+" units of “"+GOODS[j][0]+"” at "+pr2+"."),"co")})}
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"){const k=d.dataset.kind;if(k==="dip")openDip();else if(k==="mono")openMono();else if(k==="ipo"&&!(IPO()&&IPO().takeover))openIpo()}}catch(e){}return r};
})();

/* ===== ТОВАРЫ, НОВОСТИ/ТАВЕРНА, УНИВЕРСИТЕТ, ПРОЕКТЫ ГОРОДОВ, ЦЕЛЫЕ ДЕНЬГИ ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a,K=()=>{try{return hallK()}catch(e){return 1}};
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const redraw=()=>{try{render();if(WIN.open)renderWin()}catch(e){}};
 const dlg=(kind,html,w)=>{const d=document.getElementById("dlg");d.style.display="flex";if(d.dataset)d.dataset.kind=kind;d.innerHTML=`<div class="dbox" style="max-width:${w||760}px;width:96vw;max-height:92vh;overflow:auto">${html}<br><button onclick="closeDlg()">${L("Закрыть","Close")}</button></div>`};
 const payX=c=>SET.god||payGold(c,S.mayor?S.mayor.port:S.port);
 try{const css=document.createElement("style");css.textContent=".mkt{width:auto!important;min-width:0}.mkt td,.mkt th{padding:4px 7px}.mkt td:first-child{white-space:nowrap;padding-right:10px}";document.head.appendChild(css)}catch(e){}
 /* ---------- разделённые товары ---------- */
 (function(){if(G.brick!==undefined)return;
  GOODS[36][0]="Камень";GOODS[37][0]="Бумага";GOODS[47][0]="Портвейн";GOODS[G.pitch][0]="Смола";
  [["brick","Кирпич",36],["books","Книги",110],["sherry","Херес",85],["tar","Дёготь",42]].forEach(([k,n,p])=>{G[k]=GOODS.length;GOODS.push([n,p])});
  const cp=g=>({m:g.m.slice(),s:g.s.slice()});
  GEO.brick=cp(GEO.stone);GEO.books={m:GEO.paper.m.slice(),s:GEO.paper.s.concat(["Прага","Вена","Париж"].filter(n=>PORTS.some(p=>p.n===n)))};
  GEO.porto={m:["Лиссабон"],s:["Лондон","Бордо","Амстердам","Мазаган","Бостон","Рио-де-Жанейро"]};GEO.sherry={m:["Севилья"],s:["Лондон","Амстердам","Бордо","Мазаган","Бостон"]};GEO.tar=cp(GEO.pitch);
  const mapP=(arr,from,to,k)=>{const e=arr.find(a=>a[0]===from);if(e&&!arr.some(a=>a[0]===to))arr.push([to,+(e[1]*k).toFixed(2)])};
  PORTS.forEach(p=>{if(!p.p)return;mapP(p.p,G.stone,G.brick,1);mapP(p.p,G.paper,G.books,.7);mapP(p.p,G.pitch,G.tar,1);if(p.nat==="ES"||p.n==="Севилья"){const e=p.p.find(a=>a[0]===G.porto);if(e){p.p=p.p.filter(a=>a[0]!==G.porto);p.p.push([G.sherry,e[1]])}}
   mapP(p.c,G.stone,G.brick,1);mapP(p.c,G.paper,G.books,.7);mapP(p.c,G.pitch,G.tar,1);if(p.nat==="ES"||p.nat==="PT")mapP(p.c,G.porto,G.sherry,1);else mapP(p.c,G.porto,G.sherry,.6)});
  const bz=BIZ.find(b=>b.id==="brick");if(bz)bz.out=G.brick;const po=BIZ.find(b=>b.id==="porto");if(po)po.n="Погреба портвейна";
  const BW=typeof BZW!=="undefined"?BZW:[[G.wood,60]],B1=typeof BZ!=="undefined"?BZ:[[G.wood,40]];
  BIZ.push({id:"sherry",k:"fc",n:"Погреба хереса",i:[[G.wine,2]],out:G.sherry,q:2,cost:8000,w:BW,geo:"sherry"});BIZ.push({id:"print",k:"fc",n:"Типография",i:[[G.paper,2]],out:G.books,q:2,cost:9000,w:BW,y:1500});BIZ.push({id:"tarf",k:"fm",n:"Дегтярня",out:G.tar,geo:"tar",cost:4500,w:B1,o:14});
  try{if(po)po.geo="porto"}catch(e){}
  try{if(typeof S!=="undefined"&&S&&S.hero){padData()}}catch(e){}
 })();
 /* ---------- матросы и офицеры ---------- */
 window.hireAllSailors=function(){const t=tavern(S.port);let n=0;const order=t.sailors.map((s,k)=>k).sort((a,b)=>t.sailors[a].price-t.sailors[b].price);for(let q=0;q<20&&S.crew<ship().crew&&t.sailors.length;q++){const k=t.sailors.findIndex(s=>s.price<=S.gold);if(k<0)break;hireSailor(k);n++}if(!n)log(L("Нанять некого: нет мест или денег.","Nobody to hire: no room or no money."),"bad");redraw()};
 window.sailWageAll=function(d){S.sailors.forEach(s=>{s.w=clamp(Math.round(((s.w||1)+d)*100)/100,.6,1.8)});redraw()};
 const uniDisc=()=>window.__uniHere&&window.__uniHere()?.7:1;
 window.offUp=function(id){const o=S.off&&S.off[id];if(!o||o.skill>=5)return;const c=Math.round(200*K()*o.skill*uniDisc());if(!payX(c)){log(L("Не хватает золота.","Not enough gold."),"bad");return}o.skill++;log(L("Офицер "+o.name+" повышен до уровня "+o.skill+" (−"+c+").","Officer "+o.name+" promoted to level "+o.skill+" (−"+c+")."),"good");redraw()};
 window.offWageAll=function(d){Object.keys(S.off||{}).forEach(k=>{const o=S.off[k];o.w=clamp(Math.round(((o.w||1)+d)*100)/100,.6,1.8)});redraw()};
 window.offWageMul=function(id,d){const o=S.off&&S.off[id];if(!o)return;o.w=clamp(Math.round(((o.w||1)+d)*100)/100,.6,1.8);redraw()};
 /* ---------- университет ---------- */
 const FAC=[["nav","🧭",L("Навигация","Navigation"),L("скорость корабля +3% за уровень","ship speed +3% per level")],["trade","⚖",L("Торговое право","Trade law"),L("покупка −1%, продажа +1% за уровень","buying −1%, selling +1% per level")],["ship","⚓",L("Кораблестроение","Shipbuilding"),L("ремонт дешевле на 5% за уровень","repairs 5% cheaper per level")]];
 window.__uniHere=()=>{try{return !!(S.cd&&S.cd[S.port]&&S.cd[S.port].done&&S.cd[S.port].done.univ)}catch(e){return false}};
 const uniCost=l=>Math.round(6000*K()*Math.pow(l+1,1.6)/10)*10;
 window.uniStudy=function(f){if(!window.__uniHere())return;S.uni=S.uni||{};const l=S.uni[f]||0;if(l>=5)return;const c=uniCost(l);if(!payX(c)){log(L("Не хватает золота.","Not enough gold."),"bad");return}S.uni[f]=l+1;log("🎓 "+L("Факультет «"+FAC.find(x=>x[0]===f)[2]+"»: уровень "+(l+1)+" (−"+c+").","Faculty “"+FAC.find(x=>x[0]===f)[2]+"”: level "+(l+1)+" (−"+c+")."),"good");redraw()};
 window.openUni=function(){if(!window.__uniHere()){log(L("В этом городе нет университета.","There is no university in this city."),"bad");return}S.uni=S.uni||{};
  let h=`<h3>🎓 ${L("Университет","University")}: ${PORTS[S.port].n}</h3><table><tr><th>${L("Факультет","Faculty")}</th><th>${L("Уровень","Level")}</th><th>${L("Эффект","Effect")}</th><th></th></tr>`+FAC.map(([k,ic,n,e])=>`<tr><td>${ic} ${n}</td><td>${S.uni[k]||0}/5</td><td>${e}</td><td>${(S.uni[k]||0)<5?`<button onclick="uniStudy('${k}')">${L("Изучать","Study")} (${uniCost(S.uni[k]||0)})</button>`:"max"}</td></tr>`).join("")+`</table><div class="info">${L("Обучение матросов, офицеров и управляющих в университетском городе дешевле на 30%.","Training sailors, officers and managers in a university city is 30% cheaper.")}</div>`;
  dlg("uni",h,720)};
 const oR=window.render;if(typeof oR==="function")window.render=function(){const r=oR.apply(this,arguments);try{if(S&&S.hero){fixMoney();if(!S.cdSeed)seedProjects()}const d=document.getElementById("dlg");if(d&&d.dataset&&d.style.display==="flex"&&d.dataset.kind==="uni")openUni()}catch(e){}return r};
 /* ---------- проекты городов, построенные заранее и со временем ---------- */
 const UNIV=["Амстердам","Лиссабон","Севилья","Венеция","Генуя","Лондон","Москва","Копенгаген","Кёльн","Прага","Вена","Краков","Базель","Лейпциг","Константинополь","Каир","Пекин","Нанкин","Исфахан","Бухара","Дели","Стокгольм","Данциг","Марсель","Бордо"];
 const prMap=()=>{const m={};PROJ.forEach(p=>m[p.id]=p);return m};
 function build(i,id){const c=cdOf(i);if(c.done[id])return false;c.done[id]=1;return true}
 function canBuild(i,pr){const c=cdOf(i);if(pr.rail||c.done[pr.id])return false;if(pr.y&&curY()<pr.y)return false;if(pr.req&&!c.done[pr.req])return false;return true}
 function seedProjects(){S.cdSeed=1;cityState();const pm=prMap();PORTS.forEach((P,i)=>{if(P.off||P.slot||P.pirate||isOwn(i))return;const R=mulberry(i*977+13),w=P.w0||20,coast=!P.inland,y=curY();
   const put=(id,p)=>{if(R()<p)build(i,id)};put("school",.3+w/160);put("fair",.25+w/200);put("roads",.3*w/45);if(coast)put("harbor",.1+w/100);put("infirm",.15+w/200);
   if(w>=40){put("gym",.3);put("baths",.25)}if(w>=45)put("hosp",y>=1700?.2:0);if(STRONG.includes(P.nat)&&w>=30){put("barracks",.3);if(cdOf(i).done.barracks)put("fort",.5)}if(w>=35)put("prison",.12);if(y>=1750)put("parks",.12);
   if(UNIV.includes(P.n)){build(i,"school");build(i,"gym");build(i,"univ")}
   const c=cdOf(i);if(c.done.gym&&!c.done.school)c.done.school=1;if(c.done.baths&&!c.done.fair)c.done.fair=1;if(c.done.hosp&&!c.done.infirm)c.done.infirm=1;if(c.done.fort&&!c.done.barracks)c.done.barracks=1;if(c.done.harbor&&!c.done.roads)c.done.roads=1})}
 function npcBuild(){cityState();PORTS.forEach((P,i)=>{if(P.off||P.slot||P.pirate||isOwn(i)||(S.mayor&&S.mayor.port===i))return;if(Math.random()>.004*((P.wealth||20)/40))return;const ok=PROJ.filter(pr=>canBuild(i,pr)&&!(pr.c==="mil"&&!(STRONG.includes(P.nat)||P.wealth>50))&&!(pr.id==="harbor"&&P.inland)&&!(pr.id==="univ"&&P.wealth<35));if(!ok.length)return;const pr=ok[Math.floor(Math.random()*ok.length)];build(i,pr.id);P.wealth=clamp(P.wealth+.3,5,100);if(pr.id==="univ"&&((window.__pop&&window.__pop(i))||0)>3000){const t=L("В городе "+P.n+" основан университет.","A university was founded in "+P.n+".");(S.chron=S.chron||[]).push({d:dateStr(S.day),t})}})}
 /* ---------- целые деньги ---------- */
 function fixMoney(){S.gold=Math.round(S.gold||0);if(S.co){S.co.gold=Math.round(S.co.gold||0)}if(S.mayor)S.mayor.treasury=Math.round(S.mayor.treasury||0);if(S.bud)S.bud.tr=Math.round(S.bud.tr||0);(S.debts||[]).forEach(d=>{d.amount=Math.round(d.amount)});if(S.mb)S.mb.dep=Math.round(S.mb.dep||0)}
 window.__fixMoney=fixMoney;
 window.payWageNow=function(){const raw=S.mayor?0:Math.ceil(S.crew/2)*wageK()*(window.__swm?window.__swm():1),t=(S.wf||0)+raw,pay=Math.floor(t);S.wf=t-pay;return pay};
 window.__bankOK=function(bn){try{const f=pNat()||homeNat();if(!f||bn===f)return true;return !(S.dip&&S.dip.emb&&S.dip.emb.some(e=>(e[0]===bn&&e[1]===f)&&(!e[2]||e[2]>S.day)))}catch(e){return true}};
 const oDT=window.dayTick;if(typeof oDT==="function")window.dayTick=function(){const r=oDT.apply(this,arguments);try{if(S&&S.hero&&!S.over){if(!S.cdSeed)seedProjects();if(dateOf(S.day).d===1)npcBuild();fixMoney()}}catch(e){window.__e40=e}return r};
})();

/* ===== КАРТА ГОРОДА (вид под 45°, стиль мировой карты) ===== */
(function(){
 const M=window.__cm;if(!M)return;
 const {hash,pick,STY,styOf,EF,flag,geoOf,GEOSTY,objsOf,sigOf,popOf,isCap,eraOf,tierOf,isMuslim}=M;
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let W=1200,H=700;const N=40,TW=26,TH=13;let OX=600,OY=120;
 const PIDX=()=>{const k=PALS.indexOf(PAL);return k<0?0:k};
 const fix=s=>typeof s==="string"&&/^#[0-9a-f]{3}$/i.test(s)?"#"+s[1]+s[1]+s[2]+s[2]+s[3]+s[3]:s;
 const mx=(a,b,t)=>{a=fix(a);b=fix(b);const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));try{const A=p(a),B=p(b);if(A.some(isNaN)||B.some(isNaN))return a;return "#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}catch(e){return a}};
 const tk=()=>[.30,.24,.14,.06,0][PIDX()];
 const T=col=>mx(col,PAL.land,tk());
 const sh=(col,k)=>mx(col,"#000000",k),li=(col,k)=>mx(col,"#ffffff",k);
 const P3=(x,y,z)=>[OX+(x-y)*TW/2,OY+(x+y)*TH/2-(z||0)];
 const lgAt=t=>{const st=PAL.lg;t=clamp(t,0,1);for(let k=1;k<st.length;k++){if(t<=st[k][0]){const a=st[k-1],b=st[k],u=(t-a[0])/Math.max(.001,b[0]-a[0]);return mx(a[1],b[1],u)}}return st[st.length-1][1]};
 const roman=n=>{const m=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let s="";m.forEach(([v,r])=>{while(n>=v){s+=r;n-=v}});return s};
 const SEAN={N:["Северное море","Northern Sea"],B:["Балтийское море","Baltic Sea"],E:["Северное море","North Sea"],M:["Средиземное море","Mediterranean"],A:["Атлантический океан","Atlantic Ocean"],W:["Аравийское море","Arabian Sea"],I:["Индийский океан","Indian Ocean"],C:["Южно-Китайское море","South China Sea"],Z:["Атлантический океан","Atlantic Ocean"]};
 let HITS=[],LIT=[];
 const hit=(x,y,w,h,tab,label,fn)=>HITS.push({x:Math.max(0,x),y:Math.max(0,y),w,h,tab,label,fn});
 const NOMAP=["p:school","p:gym","p:infirm","p:alms","p:hosp","p:clinic","p:sewer","p:roads"];
 /* ---- примитивы ---- */
 function fp(c,pts,col,a,ink){c.globalAlpha=a==null?1:a;c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.globalAlpha=1;if(ink!==false&&(a==null||a>=.8)){c.globalAlpha=.4;c.strokeStyle=PAL.cs;c.lineWidth=.6;c.stroke();c.globalAlpha=1}}
 function ln(c,pts,col,w,a){c.globalAlpha=a==null?1:a;c.strokeStyle=col;c.lineWidth=w||1;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.globalAlpha=1}
 function box(c,x,y,w,d,h,z0,cL,cR,cT){const z1=z0+h;fp(c,[P3(x,y+d,z0),P3(x+w,y+d,z0),P3(x+w,y+d,z1),P3(x,y+d,z1)],cL);fp(c,[P3(x+w,y+d,z0),P3(x+w,y,z0),P3(x+w,y,z1),P3(x+w,y+d,z1)],cR);if(cT)fp(c,[P3(x,y,z1),P3(x+w,y,z1),P3(x+w,y+d,z1),P3(x,y+d,z1)],cT)}
 function gable(c,x,y,w,d,z1,rh,ridge,cA,cB,wallL,wallR){
  if(ridge==="x"){fp(c,[P3(x,y,z1),P3(x+w,y,z1),P3(x+w,y+d/2,z1+rh),P3(x,y+d/2,z1+rh)],cB);fp(c,[P3(x,y+d,z1),P3(x+w,y+d,z1),P3(x+w,y+d/2,z1+rh),P3(x,y+d/2,z1+rh)],cA);fp(c,[P3(x+w,y,z1),P3(x+w,y+d,z1),P3(x+w,y+d/2,z1+rh)],wallR)}
  else{fp(c,[P3(x,y,z1),P3(x,y+d,z1),P3(x+w/2,y+d,z1+rh),P3(x+w/2,y,z1+rh)],cB);fp(c,[P3(x+w,y,z1),P3(x+w,y+d,z1),P3(x+w/2,y+d,z1+rh),P3(x+w/2,y,z1+rh)],cA);fp(c,[P3(x,y+d,z1),P3(x+w,y+d,z1),P3(x+w/2,y+d,z1+rh)],wallL)}}
 function hip(c,x,y,w,d,z1,rh,cA,cB){const a=P3(x+w/2,y+d/2,z1+rh);fp(c,[P3(x,y,z1),P3(x+w,y,z1),a],cB);fp(c,[P3(x,y,z1),P3(x,y+d,z1),a],cB);fp(c,[P3(x,y+d,z1),P3(x+w,y+d,z1),a],cA);fp(c,[P3(x+w,y+d,z1),P3(x+w,y,z1),a],li(cA,.12))}
 function cyl(c,x,y,r,z0,h,cS,cT){const [cx,cy]=P3(x,y,z0),rx=r*TW*.72,ry=rx*.5;c.fillStyle=cS;c.beginPath();c.moveTo(cx-rx,cy);c.lineTo(cx-rx,cy-h);c.ellipse?c.ellipse(cx,cy-h,rx,ry,0,Math.PI,0,true):c.lineTo(cx+rx,cy-h);c.lineTo(cx+rx,cy);c.ellipse?c.ellipse(cx,cy,rx,ry,0,0,Math.PI):c.lineTo(cx-rx,cy);c.closePath();c.fill();c.globalAlpha=.4;c.strokeStyle=PAL.cs;c.lineWidth=.6;c.stroke();c.globalAlpha=1;
  c.fillStyle=cT||cS;c.beginPath();if(c.ellipse)c.ellipse(cx,cy-h,rx,ry,0,0,7);else c.arc(cx,cy-h,rx,0,7);c.fill();c.globalAlpha=.4;c.stroke();c.globalAlpha=1}
 function dome(c,x,y,r,z1,col){const [cx,cy]=P3(x,y,z1),rx=r*TW*.72;c.fillStyle=col;c.beginPath();c.moveTo(cx-rx,cy);for(let a=Math.PI;a<=Math.PI*2+.01;a+=.2)c.lineTo(cx+Math.cos(a)*rx,cy+Math.sin(a)*rx*.95);c.closePath();c.fill();c.globalAlpha=.4;c.strokeStyle=PAL.cs;c.lineWidth=.6;c.stroke();c.globalAlpha=1;c.fillStyle=li(col,.35);c.globalAlpha=.5;c.beginPath();c.arc(cx-rx*.3,cy-rx*.45,rx*.25,0,7);c.fill();c.globalAlpha=1}
 function cone(c,x,y,r,z0,h,col){const [cx,cy]=P3(x,y,z0),rx=r*TW*.72;fp(c,[[cx-rx,cy],[cx,cy-h],[cx+rx,cy]],col)}
 function wins(c,x,y,w,d,h,fl,night){const n=Math.max(1,Math.round(Math.max(w,d)*1.6)),hh=h/fl;
  const face=(A,B,ox)=>{for(let f=0;f<fl;f++)for(let k=0;k<n;k++){const u=(k+.5)/n,pxx=A[0]+(B[0]-A[0])*u,pyy=A[1]+(B[1]-A[1])*u-(f+.55)*hh,ex=(B[0]-A[0])/n*.17,ey=(B[1]-A[1])/n*.17;fp(c,[[pxx-ex*1.35,pyy-ey*1.35-hh*.23],[pxx+ex*1.35,pyy+ey*1.35-hh*.23],[pxx+ex*1.35,pyy+ey*1.35+hh*.23],[pxx-ex*1.35,pyy-ey*1.35+hh*.23]],"#efe6cf",.55,false);const lit=night&&((x*7+y*13+k*3+f)%5>0);fp(c,[[pxx-ex,pyy-ey-hh*.18],[pxx+ex,pyy+ey-hh*.18],[pxx+ex,pyy+ey+hh*.18],[pxx-ex,pyy-ey+hh*.18]],lit?"#ffd66a":sh(PAL.sea[2],.25),.9,false);if(lit)LIT.push([pxx,pyy,Math.abs(ex)*2])}};
  face(P3(x,y+d,0),P3(x+w,y+d,0));face(P3(x+w,y+d,0),P3(x+w,y,0))}
 /* ---- мелкие предметы ---- */
 function tree(c,x,y,kind,s){const [px,py]=P3(x,y,0);s=s||1;if(kind==="palm"){ln(c,[[px,py],[px+2*s,py-10*s],[px+1,py-16*s]],"#7a5a3a",2);for(let k=0;k<5;k++){const a=-1.2+k*.6;ln(c,[[px+1,py-16*s],[px+1+Math.cos(a)*9*s,py-16*s+Math.sin(a)*4*s+3*s]],"#2f8a3a",2)}return}
  if(kind==="pine"){fp(c,[[px-1.4,py],[px+1.4,py],[px+1.4,py-4],[px-1.4,py-4]],"#5a3a22",1,false);for(let k=0;k<3;k++){fp(c,[[px-6*s+k*1.2,py-3*s-k*5*s],[px,py-11*s-k*5*s],[px+6*s-k*1.2,py-3*s-k*5*s]],k%2?"#2f6a4a":"#3a7a54")}return}
  fp(c,[[px-1.2,py],[px+1.2,py],[px+1.2,py-5*s],[px-1.2,py-5*s]],"#5a3a22",1,false);c.fillStyle=kind==="dry"?"#8a9a4a":"#3f7a3a";c.beginPath();c.arc(px,py-9*s,6*s,0,7);c.fill();c.fillStyle=li(c.fillStyle,.2);c.globalAlpha=.5;c.beginPath();c.arc(px-2*s,py-11*s,3*s,0,7);c.fill();c.globalAlpha=1}
 function shipI(c,x,y,dir,kind,era,R){// dir 0: вдоль x, 1: вдоль y
  const ax=dir?0:1,ay=dir?1:0,L_=kind==="cargo"?3:2,hw=.28;const pt=(u,v,z)=>P3(x+ax*u-ay*v,y+ay*u+ax*v,z);
  ln(c,[pt(-L_/2,.1,0),pt(-L_/2-1.3,.55,0)],"#fff",1.3,.55);ln(c,[pt(-L_/2,-.1,0),pt(-L_/2-1.3,-.55,0)],"#fff",1.3,.55);ln(c,[pt(L_/2-.2,hw+.1,0),pt(L_/2-.8,hw+.45,0)],"#fff",1,.45);ln(c,[pt(L_/2-.2,-hw-.1,0),pt(L_/2-.8,-hw-.45,0)],"#fff",1,.45);fp(c,[pt(-L_/2,hw+.15,-1),pt(L_/2,hw+.15,-1),pt(L_/2,-hw-.15,-1),pt(-L_/2,-hw-.15,-1)],"#000",.12,false);
  const hullC=kind==="steam"?"#2a2a30":kind==="cargo"?"#3f4a55":"#5a3a1c",deck=kind==="sail"?"#a8824a":kind==="cargo"?"#7a8088":"#4a4a50";
  fp(c,[pt(-L_/2,hw,0),pt(L_/2-.4,hw,0),pt(L_/2+.2,0,0),pt(L_/2-.4,-hw,0),pt(-L_/2,-hw,0)],"#000",.2,false);
  fp(c,[pt(-L_/2,hw,0),pt(L_/2-.4,hw,0),pt(L_/2-.4,hw,7),pt(-L_/2,hw,7)],sh(hullC,.1));fp(c,[pt(L_/2-.4,hw,0),pt(L_/2+.2,0,0),pt(L_/2+.2,0,7),pt(L_/2-.4,hw,7)],hullC);
  fp(c,[pt(-L_/2,hw,7),pt(L_/2-.4,hw,7),pt(L_/2+.2,0,7),pt(L_/2-.4,-hw,7),pt(-L_/2,-hw,7)],deck);
  if(kind==="sail"){for(let k=0;k<3;k++){const u=-.7+k*.65,h0=24-(k===1?0:4);ln(c,[pt(u,0,7),pt(u,0,7+h0)],"#4a3018",1.6);const q=[pt(u,-.5,9+h0*.3),pt(u,.5,9+h0*.3),pt(u+.02,.5,6+h0),pt(u+.02,-.5,6+h0)];fp(c,q,"#f4efe4",.95);ln(c,[pt(u,-.5,6+h0),pt(u,.5,6+h0)],"#8a7a5a",1)}}
  else if(kind==="steam"){cyl(c,x+ax*.1,y+ay*.1,.22,7,12,"#c43a2a","#8a2a20");cyl(c,x-ax*.7,y-ay*.7,.14,7,8,"#d8d8d0");for(let k=0;k<3;k++){c.fillStyle="#999";c.globalAlpha=.4-.1*k;const [sx,sy]=pt(.1,0,22+k*6);c.beginPath();c.arc(sx+k*3,sy,3+k,0,7);c.fill();c.globalAlpha=1}box(c,x-ax*.5-.2,y-ay*.5-.2,.4+.0,.4,6,7,"#d8d8d0","#c8c8c0","#e8e8e0")}
  else{const cols=["#c83a30","#3a6ac8","#e8a030","#3a8a4a","#c8c8c0"];for(let k=0;k<4;k++){const u=-1.2+k*.55;box(c,x+ax*u-(dir?0:.0)-.2,y+ay*u-.2,.38,.38,5,7,sh(cols[(k+(x|0))%5],.15),cols[(k+(x|0))%5],li(cols[(k+(x|0))%5],.2))}box(c,x+ax*1.2-.2,y+ay*1.2-.2,.4,.4,9,7,"#d8d8d0","#c8c8c0","#e8e8e0")}}
 function house(c,b,night){const {x,y,w,d,fl,wc,rc,k,fac}=b,h=fl*9;const cl=sh(wc,.26),cr=sh(wc,.08);
  if(k==="thatch"){cyl(c,x+w/2,y+d/2,Math.min(w,d)*.4,0,h*.8,T(mx(wc,"#9a7a4a",.5)),T(wc));cone(c,x+w/2,y+d/2,Math.min(w,d)*.52,h*.8,12,T(rc));return}
  if(k==="flat"){box(c,x,y,w,d,h,0,T(cl),T(cr),T(li(wc,.18)));fp(c,[P3(x+.12,y+.12,h),P3(x+w-.12,y+.12,h),P3(x+w-.12,y+d-.12,h),P3(x+.12,y+d-.12,h)],T(sh(wc,.06)),.9,false);if(b.dome)dome(c,x+w/2,y+d/2,.35,h,T(rc));wins(c,x,y,w,d,h,fl,night);return}
  box(c,x,y,w,d,h,0,T(cl),T(cr),null);const rid=b.rid||(w>=d?"x":"y"),rh=k==="mansard"?8:k==="step"?10:(k==="hip"||k==="curve")?8:8+Math.min(5,fl*1.5);
  if(k==="hip"||k==="curve"||k==="mansard"){if(k==="curve"){fp(c,[P3(x-.18,y-.18,h),P3(x+w+.18,y-.18,h),P3(x+w+.18,y+d+.18,h),P3(x-.18,y+d+.18,h)],T(sh(rc,.2)),.9,false)}hip(c,k==="curve"?x-.18:x,k==="curve"?y-.18:y,k==="curve"?w+.36:w,k==="curve"?d+.36:d,h,rh,T(rc),T(sh(rc,.18)))}
  else gable(c,x,y,w,d,h,rh,rid,T(sh(rc,.12)),T(li(rc,.08)),T(cl),T(cr));
  if(k==="step"&&fl>=2){fp(c,[P3(x+w,y+d,h),P3(x+w,y,h),P3(x+w,y+d/2,h+rh+4)],T(cr))}
  fp(c,[P3(x+w*.3,y+d,0),P3(x+w*.3+.22,y+d,0),P3(x+w*.3+.22,y+d,6.5),P3(x+w*.3,y+d,6.5)],T("#4a3018"),1,false);wins(c,x,y,w,d,h,fl,night);
  if(fac){const cxp=x+w*.62,cyp=y+d*.3;box(c,cxp,cyp,.26,.26,rh+5,h-2,T(sh("#8a5a3a",.2)),T("#8a5a3a"),T("#6a4a2a"));if(EF.era<3&&(EF.era<=1||dateOf(S.day).m>=11||dateOf(S.day).m<=3)){const pp=P3(cxp+.13,cyp+.13,h+rh+4);smoke(c,pp[0],pp[1],3)}}}
 function tower(c,x,y,w,d,h,fl,col,night){const cl=sh(col,.3),cr=sh(col,.1);box(c,x,y,w,d,h,0,T(cl),T(li(cr,.05)),T(li(col,.3)));fp(c,[P3(x+.1,y+.1,h),P3(x+w-.1,y+.1,h),P3(x+w-.1,y+d-.1,h),P3(x+.1,y+d-.1,h)],T(sh(col,.12)),.9,false);if(h>70){ln(c,[P3(x+w/2,y+d/2,h),P3(x+w/2,y+d/2,h+16)],"#555",1.2)}
  const n=Math.max(2,Math.round(w*2)),hh=h/fl;[[P3(x,y+d,0),P3(x+w,y+d,0)],[P3(x+w,y+d,0),P3(x+w,y,0)]].forEach(([A,B])=>{for(let f=0;f<fl;f++){const y0=A[1]-(f+.15)*hh,y1=A[1]-(f+.75)*hh;fp(c,[[A[0],y0+(B[1]-A[1])*0],[B[0],y0+(B[1]-A[1])],[B[0],y1+(B[1]-A[1])],[A[0],y1]],night&&(f*5+x|0)%3?"#ffd66a":PIDX()===4?"#9fd0ff":sh(PAL.sea[1],.2),.5,false);if(night&&(f*5+x|0)%3)LIT.push([(A[0]+B[0])/2,(A[1]+B[1])/2-(f+.45)*hh,Math.abs(B[0]-A[0])*.8])}})}
 function smoke(c,px,py,n){for(let k=0;k<n;k++){c.fillStyle="#888";c.globalAlpha=.42-k*.08;c.beginPath();c.arc(px+k*3,py-k*5,3+k*1.3,0,7);c.fill()}c.globalAlpha=1}
 /* ---- уникальные постройки ---- */
 const BLD={
  market(c,b,st){const {x,y,w,d}=b,cols=Math.max(2,Math.floor((w-.4)/1.2)),rows=Math.max(1,Math.floor((d-.2)/1.9)),cw=(w-.4)/cols,rh_=(d-.4)/rows;let k=0;
   for(let r=0;r<rows;r++)for(let q=0;q<cols;q++,k++){const sx=x+.3+q*cw,sy=y+.3+r*rh_;if(Math.abs(sx+.45-(x+w/2))<.7&&Math.abs(sy+.4-(y+d/2))<.9)continue;const col=["#c83a30","#efe6d0","#3a6ac8","#e8c040","#3a8a4a","#a8483a","#e0a050"][k%7];box(c,sx,sy,.85,.75,5,0,sh("#8a6a3a",.2),"#8a6a3a",null);fp(c,[P3(sx-.1,sy-.1,10),P3(sx+.95,sy-.1,10),P3(sx+.95,sy+.85,7),P3(sx-.1,sy+.85,7)],T(col));box(c,sx+.1,sy+.1,.25,.25,2,0,"#a8824a","#c8a266","#d8b276");if(k%3===0)cyl(c,sx+.65,sy+.55,.14,0,4,T("#6a4a2a"),T("#8a6a3a"))}
   cyl(c,x+w/2,y+d/2,.55,0,3,T("#9a948a"),T("#6aa8d0"));cyl(c,x+w/2,y+d/2,.12,3,9,T("#9a948a"),T("#cfe6f4"))},
  tavern(c,b,st,night){const {x,y,w,d}=b;box(c,x,y,w,d,18,0,T(sh("#b8905a",.28)),T(sh("#b8905a",.06)),null);fp(c,[P3(x,y+d,9),P3(x+w,y+d,9),P3(x+w,y+d,10.5),P3(x,y+d,10.5)],T("#6a4a2a"));gable(c,x,y,w,d,18,10,"x",T("#8a3a2a"),T("#a8483a"),T(sh("#b8905a",.28)),T(sh("#b8905a",.06)));wins(c,x,y,w,d,18,2,night);
   box(c,x+w*.7,y+d*.3,.3,.3,10,18,"#6a3a2a","#8a4a3a","#6a3a2a");smoke(c,P3(x+w*.7+.15,y+d*.3+.15,30)[0],P3(x+w*.7,y+d*.3,30)[1],3);const [sx,sy]=P3(x+w,y+d,13);ln(c,[[sx,sy],[sx+12,sy]],"#3a2a1a",1.4);fp(c,[[sx+8,sy],[sx+16,sy],[sx+16,sy+8],[sx+8,sy+8]],"#e8c040");fp(c,[[sx+10,sy+2],[sx+14,sy+2],[sx+14,sy+6],[sx+10,sy+6]],"#fff8d8",1,false);if(night)LIT.push([sx+12,sy+4,8])},
  hall(c,b,st,night,nat,P){const {x,y,w,d}=b,pir=P.pirate;
   if(pir){box(c,x,y,w,d,22,0,T("#5a3a22"),T("#7a5a3a"),null);gable(c,x,y,w,d,22,10,"x",T("#3a2a1a"),T("#4a3a2a"),T("#5a3a22"),T("#7a5a3a"));wins(c,x,y,w,d,22,2,night);const [fx,fy]=P3(x+w/2,y+d/2,40);flag(c,fx,fy,"PI");return}
   const wc="#ece2c8",wl=T(sh(wc,.24)),wr=T(sh(wc,.07)),rc=T(st.r[0]||"#4a7a6a"),rc2=T(sh(st.r[0]||"#4a7a6a",.2)),wing=Math.max(1.4,w*.26),cw=w-2*wing;
   // сад-партер перед дворцом
   for(let q=0;q<Math.floor(w);q++){const hx=x+q+.1;fp(c,[P3(hx,y+d+.25,0),P3(hx+.8,y+d+.25,0),P3(hx+.8,y+d+1.5,0),P3(hx,y+d+1.5,0)],T(q%2?"#5a9a40":"#4f8a38"),.95,false)}
   cyl(c,x+w/2,y+d+.9,.4,0,3,T("#9a948a"),T("#6aa8d0"));for(let q=0;q<4;q++){tree(c,x-.4+(q%2)*(w+.8),y+d+.5+Math.floor(q/2)*1,"round",.75)}
   // крылья
   [[x,wing],[x+w-wing,wing]].forEach(([wx,ww])=>{box(c,wx,y+.5,ww,d-.5,18,0,wl,wr,null);gable(c,wx,y+.5,ww,d-.5,18,7,"y",rc2,rc,wl,wr);wins(c,wx,y+.5,ww,d-.5,18,2,night)});
   // центральный корпус
   box(c,x+wing,y,cw,d,24,0,wl,wr,null);gable(c,x+wing,y,cw,d,24,9,"x",rc2,rc,wl,wr);wins(c,x+wing,y,cw,d,24,2,night);
   // портик с колоннами
   const n_=Math.max(4,Math.round(cw*1.6));for(let q=0;q<n_;q++){const px=x+wing+.25+q*(cw-.5)/(n_-1);cyl(c,px,y+d+.25,.1,0,22,T("#f4eee0"),T("#fff"))}
   fp(c,[P3(x+wing-.1,y+d+.4,22),P3(x+wing+cw+.1,y+d+.4,22),P3(x+wing+cw/2,y+d+.4,31)],T("#d8ccb0"));
   for(let q=0;q<4;q++)fp(c,[P3(x+wing+.4,y+d+.5+q*.15,q*1.2+1),P3(x+wing+cw-.4,y+d+.5+q*.15,q*1.2+1),P3(x+wing+cw-.4,y+d+.65+q*.15,q*1.2),P3(x+wing+.4,y+d+.65+q*.15,q*1.2)],T("#e8e0cc"),1,false);
   // купол с барабаном и флаг
   cyl(c,x+w/2,y+d/2,Math.min(1,cw*.2),24+9,9,wl,T("#f0e8d4"));dome(c,x+w/2,y+d/2,Math.min(1.25,cw*.26),42,T("#3a7a6a"));const [fx,fy]=P3(x+w/2,y+d/2,70);ln(c,[P3(x+w/2,y+d/2,56),[fx,fy]],"#d8c070",1.4);flag(c,fx,fy,nat)},
  bank(c,b,st,night){const {x,y,w,d}=b;box(c,x,y,w,d,20,0,T(sh("#efe6d0",.25)),T(sh("#efe6d0",.06)),null);for(let k=0;k<5;k++){const px=x+.15+k*(w-.4)/4;box(c,px,y+d,.2,.2,20,0,"#fff","#e8e8e8","#fff")}fp(c,[P3(x-.1,y+d+.25,20),P3(x+w+.1,y+d+.25,20),P3(x+w/2,y+d+.25,30)],T("#c8b890"));gable(c,x,y,w,d,20,8,"x",T("#b8a880"),T("#c8b890"),T("#d8ccb0"),T("#efe6d0"));const [cx,cy]=P3(x+w/2,y+d+.25,24);c.fillStyle="#e8c040";c.beginPath();c.arc(cx,cy,3.2,0,7);c.fill();wins(c,x,y,w,d-.0,20,2,night)},
  office(c,b,st,night,nat){const {x,y,w,d}=b;box(c,x,y,w,d,16,0,T(sh("#c9b890",.26)),T(sh("#c9b890",.06)),null);gable(c,x,y,w,d,16,8,"x",T("#5a3a2a"),T("#6a4a3a"),T(sh("#c9b890",.26)),T(sh("#c9b890",.06)));wins(c,x,y,w,d,16,2,night);const [fx,fy]=P3(x+w/2,y+d/2,25);flag(c,fx,fy,S.co?"YOU":nat);const [sx,sy]=P3(x+w/2,y+d,8);fp(c,[[sx-9,sy-3],[sx+9,sy-3],[sx+9,sy+3],[sx-9,sy+3]],"#ffd34d");c.fillStyle="#3a2a10";c.font="bold 6px Georgia";c.textAlign="center";c.fillText(L("ОФИС","OFFICE"),sx,sy+2);c.textAlign="left"},
  yard(c,b,st,night,nat,P,dir){const {x,y,w,d}=b;box(c,x,y,w,d,12,0,T("#6a4a2a"),T("#8a5a2e"),null);gable(c,x,y,w,d,12,6,"x",T("#5a4a3a"),T("#6a5a4a"),T("#6a4a2a"),T("#8a5a2e"));
   const sx=b.sx,sy=b.sy,ax=b.ax,ay=b.ay;for(let k=0;k<6;k++){const u=k*.45,px=sx+ax*u,py=sy+ay*u;fp(c,[P3(px-ay*.5,py+ax*.5,0),P3(px+ay*.5,py-ax*.5,0),P3(px+ay*.5,py-ax*.5,3),P3(px-ay*.5,py+ax*.5,3)],"#7a5a2a",.9,false)}
   for(let k=0;k<5;k++){const u=.2+k*.5,cx=sx+ax*u,cy=sy+ay*u;ln(c,[P3(cx-ay*.45,cy+ax*.45,3),P3(cx-ay*.35,cy+ax*.35,15)],"#4a3018",1.4);ln(c,[P3(cx+ay*.45,cy-ax*.45,3),P3(cx+ay*.35,cy-ax*.35,15)],"#4a3018",1.4)}
   ln(c,[P3(sx,sy,3),P3(sx+ax*2.3,sy+ay*2.3,3)],"#4a3018",2);ln(c,[P3(sx,sy,14),P3(sx+ax*2.3,sy+ay*2.3,14)],"#4a3018",1.6);const cx0=sx-ay*1.1,cy0=sy+ax*1.1;ln(c,[P3(cx0,cy0,0),P3(cx0,cy0,34)],"#555",2.4);ln(c,[P3(cx0,cy0,34),P3(sx+ax*1.2,sy+ay*1.2,22)],"#555",2);ln(c,[P3(sx+ax*1.2,sy+ay*1.2,22),P3(sx+ax*1.2,sy+ay*1.2,12)],"#333",1)}
 };
 function landmarkI(c,kind,x,y,st,night){const wc=st.w[0],rc=st.r[0],cl=T(sh(wc,.26)),cr=T(sh(wc,.08));
  if(kind==="mosque"){box(c,x,y,2,2,14,0,cl,cr,T(li(wc,.1)));dome(c,x+1,y+1,.95,14,T(rc));cyl(c,x-.2,y-.2,.18,0,38,T(li(wc,.1)),T(rc));cone(c,x-.2,y-.2,.24,38,10,T(rc));cyl(c,x+2.2,y-.2,.18,0,38,T(li(wc,.1)),T(rc));cone(c,x+2.2,y-.2,.24,38,10,T(rc));return}
  if(kind==="onion"){box(c,x,y,2,2,16,0,T("#f4efe4"),T("#e8e0d0"),T("#fff"));[[1,1,.55,"#2f6a9a"],[.2,.2,.3,"#c8a030"],[1.8,.2,.3,"#3a8a5a"],[.2,1.8,.3,"#b83a30"],[1.8,1.8,.3,"#c8a030"]].forEach(([a,b,r,col])=>{cyl(c,x+a,y+b,r*.7,16,6,T("#f4efe4"),T("#f4efe4"));dome(c,x+a,y+b,r*1.1,22,T(col));const [px,py]=P3(x+a,y+b,34*r+14);})
   return}
  if(kind==="temple"){let w=2.2,h=0;for(let k=0;k<4;k++){box(c,x+(2.2-w)/2,y+(2.2-w)/2,w,w,6,h,T(k%2?"#e8c8a0":"#e8a8a0"),T(k%2?"#f0d8b8":"#f0b8b0"),T("#e8d8c0"));h+=6;w*=.7}cone(c,x+1.1,y+1.1,.2,h,8,T("#d8a040"));return}
  if(kind==="pagoda"||kind==="pagoda3"){let w=2,h=0;for(let k=0;k<4;k++){const ox=(2-w)/2;box(c,x+ox,y+ox,w,w,7,h,T(sh("#c8502a",.2)),T("#c8502a"),null);fp(c,[P3(x+ox-.35,y+ox-.35,h+7),P3(x+ox+w+.35,y+ox-.35,h+7),P3(x+ox+w+.35,y+ox+w+.35,h+7),P3(x+ox-.35,y+ox+w+.35,h+7)],T("#3e444c"));hip(c,x+ox-.35,y+ox-.35,w+.7,w+.7,h+7,4,T("#4a4f58"),T("#34383e"));h+=10;w*=.74}ln(c,[P3(x+1,y+1,h),P3(x+1,y+1,h+10)],"#d8c070",1.4);return}
  if(kind==="castle"||kind==="chateau"||kind==="fort"||kind==="palisade"){box(c,x,y,3,3,16,0,T("#7a7a76"),T("#9a9a96"),T("#a8a8a4"));box(c,x+.8,y+.8,1.4,1.4,24,0,T("#8a8a86"),T("#a8a8a4"),T("#b8b8b4"));hip(c,x+.8,y+.8,1.4,1.4,24,10,T("#4a6a8a"),T("#3a5a7a"));[[0,0],[2.5,0],[0,2.5],[2.5,2.5]].forEach(([a,b])=>{cyl(c,x+a+.25,y+b+.25,.3,0,24,T("#8a8a86"),T("#a8a8a4"));cone(c,x+a+.25,y+b+.25,.4,24,9,T("#4a6a8a"))});return}
  if(kind==="campanile"){box(c,x,y,1,1,52,0,T("#a8502e"),T("#c25a35"),T("#d0663c"));hip(c,x,y,1,1,52,12,T("#4a8a6a"),T("#3a7a5a"));box(c,x+1.2,y,2,1.6,16,0,cl,cr,null);gable(c,x+1.2,y,2,1.6,16,7,"x",T(sh(rc,.1)),T(rc),cl,cr);return}
  if(kind==="mill"){box(c,x,y,1.1,1.1,26,0,T("#d9c7a0"),T("#efe0b8"),null);hip(c,x,y,1.1,1.1,26,9,T("#6a4a2a"),T("#5a3a1a"));const [px,py]=P3(x+.55,y+1.1,20);for(let k=0;k<4;k++){const a=k*Math.PI/2+.5;ln(c,[[px,py],[px+Math.cos(a)*18,py+Math.sin(a)*18]],"#6a4a2a",2);fp(c,[[px+Math.cos(a)*5,py+Math.sin(a)*5],[px+Math.cos(a)*18,py+Math.sin(a)*18],[px+Math.cos(a)*18-Math.sin(a)*4,py+Math.sin(a)*18+Math.cos(a)*4]],"#efe6d0",.9,false)}return}
  // церковь: корпус + башня со шпилем
  box(c,x,y,2.6,1.4,14,0,cl,cr,null);gable(c,x,y,2.6,1.4,14,7,"x",T(sh(rc,.1)),T(rc),cl,cr);
  const tall=kind==="cathedral"||kind==="gothic"||kind==="twin"?50:40;box(c,x+2.6,y+.2,1,1,tall,0,T(sh(wc,.3)),T(sh(wc,.1)),null);hip(c,x+2.6,y+.2,1,1,tall,22,T(rc),T(sh(rc,.2)));
  if(kind==="twin"||kind==="chateau"){box(c,x-.6,y+.2,1,1,tall-8,0,T(sh(wc,.3)),T(sh(wc,.1)),null);hip(c,x-.6,y+.2,1,1,tall-8,18,T(rc),T(sh(rc,.2)))}
  const [px,py]=P3(x+3.1,y+.7,tall+22);ln(c,[[px,py],[px,py-7]],"#d8c070",1.3);ln(c,[[px-2.5,py-4],[px+2.5,py-4]],"#d8c070",1.3);
  [[.4],[1.3]].forEach(([u])=>{fp(c,[P3(x+u,y+1.4,2),P3(x+u+.35,y+1.4,2),P3(x+u+.35,y+1.4,9),P3(x+u,y+1.4,9)],T("#5a7a9a"),.8,false)})}
 function wallSeg(c,x,y,w,d,h,col){box(c,x,y,w,d,h,0,T(sh(col,.28)),T(sh(col,.06)),T(li(col,.1)));for(let k=0;k<Math.max(w,d)*2;k++){const px=w>d?x+k*.5:x+(w-.2)/2,py=w>d?y+(d-.2)/2:y+k*.5;box(c,px,py,.22,.22,3,h,T(sh(col,.2)),T(col),T(li(col,.1)))}}
 /* ---- построение сцены ---- */
 function paintIso(c,i,nat,site){
  const P=PORTS[i],R=mulberry(hash((P.n0||P.n)+"|"+nat)+i*13),FX=window.__cityFx?window.__cityFx(i):{},t=dateOf(S.day),yr=t.y,mo=t.m,era=eraOf(yr),wealth=P.wealth||20,pop=site?0:popOf(i,era),tier=tierOf(wealth),mat=pop<=1000?0:wealth<45?1:wealth<65?2:3,cap=!site&&isCap(i),lat=P.lat,night=FX.tod===2;
  EF.era=era;EF.mat=mat;LIT=[];
  const boreal=Math.abs(lat)>52,snow=(boreal&&![6,7,8].includes(mo))||(Math.abs(lat)>38&&[12,1,2].includes(mo)&&P.lon>-30)||(Math.abs(lat)>45&&[12,1,2,3].includes(mo));
  const desert=P.r==="W"||(P.r==="A"&&lat>18)||(P.r==="Z"&&P.lon<-100&&lat<36&&lat>20),trop=Math.abs(lat)<24&&!desert,geo=geoOf(P,nat,desert,trop);
  let st=Object.assign({},styOf(nat));if(!(geo==="oasis"&&isMuslim(nat)))Object.assign(st,GEOSTY[geo]||{});
  const coast=!P.inland,ph=R()*6,pi=PIDX();
  /* геометрия: вид со стороны моря; берег идёт поперёк экрана (x+y = const) */
  OX=W/2;OY=Math.max(96,Math.round((H-N*TH)/2)-8);
  const idx=(x,y)=>y*N+x,inb=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
  const G=new Int8Array(N*N),B=new Uint8Array(N*N),O=new Int16Array(N*N).fill(-1),SD=new Float32Array(N*N),GA=new Uint8Array(N*N);
  const NC=(N-1)/2,s0f=(x,y)=>N*1.40+3.2*Math.sin((x-y)/4.3+ph)+1.5*Math.sin((x-y)/1.8+ph*2);
  const isLand=(x,y)=>{if(!coast)return true;return x+y<s0f(x,y)};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)G[idx(x,y)]=isLand(x,y)?0:3;
  {const dist=new Int16Array(N*N).fill(99),q=[];const seed=t_=>{for(let k=0;k<N*N;k++)if(G[k]===t_){dist[k]=0;q.push(k)}};
   // расстояние от суши до моря (для морских клеток) и от моря до суши (для береговых)
   const bfs=src=>{dist.fill(99);q.length=0;for(let k=0;k<N*N;k++)if((G[k]===3)===src){dist[k]=0;q.push(k)}let h_=0;while(h_<q.length){const k=q[h_++],x=k%N,y=(k/N)|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const xx=x+a,yy=y+b;if(inb(xx,yy)&&dist[idx(xx,yy)]===99){dist[idx(xx,yy)]=dist[k]+1;q.push(idx(xx,yy))}})}};
   if(coast){bfs(false);for(let k=0;k<N*N;k++)if(G[k]===3)SD[k]=dist[k];bfs(true);for(let k=0;k<N*N;k++)if(G[k]!==3){SD[k]=-dist[k];if(dist[k]<=1)G[k]=5}}}
  let cx=Math.floor(N/2),cy=Math.floor(N/2);if(coast){cx-=3;cy-=3}
  const rr=clamp(Math.round(7+Math.sqrt(Math.max(pop,200))/6),8,17);
  const land=(x,y)=>inb(x,y)&&G[idx(x,y)]!==3&&G[idx(x,y)]!==4&&G[idx(x,y)]!==10;
  const free=(x,y)=>inb(x,y)&&O[idx(x,y)]<0&&[0,5,7,9,8].includes(G[idx(x,y)])&&G[idx(x,y)]!==5;
  // река
  if(!coast||(R()<.25&&pop>3000)){const horiz=R()<.5,off=(R()<.5?-1:1)*(8+Math.floor(R()*4));for(let u=0;u<N;u++){const v=Math.round((horiz?cy:cx)+off+Math.sin(u/5+ph)*3);for(let w=-1;w<=0;w++){const x=horiz?u:v+w,y=horiz?v+w:u;if(inb(x,y)&&G[idx(x,y)]!==3)G[idx(x,y)]=4}}}
  const road=(x,y)=>{if(!inb(x,y))return;const k=idx(x,y),g=G[k];if(g===3||g===5&&SD[k]>-.6)return;if(g===4||g===10){B[k]=1}G[k]=1};
  const pat=geo==="canal"?"canal":(["Z","I"].includes(P.r)&&["ES","PT","EN","FR","NL","DK","US","BR","LA"].includes(nat))||nat==="CN"?"grid":(isMuslim(nat)||nat==="IN"||nat==="JP"||nat==="SEA"||nat==="FA")?"organic":"radial";
  const R2=Math.min(N-1,Math.round(rr*1.5)+3);
  for(let u=-R2;u<=R2;u++){road(cx+u,cy);road(cx,cy+u)}
  if(pat==="grid"||pat==="canal"){for(let k=-4;k<=4;k++){if(!k)continue;const o=k*4;for(let u=-R2;u<=R2;u++){if(Math.abs(o)<=rr+2){if(pat==="canal"&&k%2===0){const x=cx+u,y=cy+o;if(inb(x,y)&&G[idx(x,y)]===0){G[idx(x,y)]=10}}else road(cx+u,cy+o);road(cx+o,cy+u)}}}if(pat==="canal")for(let k=-4;k<=4;k++){if(k%2===0&&k){for(let u=-R2;u<=R2;u+=4)road(cx+u,cy+k*4)}}}
  else if(pat==="radial"){for(let k=1;k<=4;k++){const rg=k*4;for(let a=-rg;a<=rg;a++){const b=rg-Math.abs(a);road(cx+a,cy+b);road(cx+a,cy-b)}}for(let u=-R2;u<=R2;u++){road(cx+u,cy+u);road(cx+u,cy-u)}}
  else{for(let q=0;q<12;q++){let x=cx,y=cy,dx=[1,-1,0,0][q%4],dy=[0,0,1,-1][q%4];if(q>=4){dx=R()<.5?1:-1;dy=R()<.5?1:-1}for(let s=0;s<rr*2;s++){road(x,y);if(R()<.3){if(dx)dy=R()<.5?1:-1,dx=R()<.4?0:dx;else dx=R()<.5?1:-1}x+=dx;y+=dy;if(R()<.18){road(x,y);x+=dx;y+=dy}}}}
  const S_=[];// структуры
  const lotFree=(x,y,w,d)=>{for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++){const xx=x+i2,yy=y+j;if(!inb(xx,yy)||O[idx(xx,yy)]>=0)return false;const g=G[idx(xx,yy)];if(g===3||g===4||g===10||g===1||g===2||(g===5&&SD[idx(xx,yy)]>-.6))return false}return true};
  const occupy=(x,y,w,d,id)=>{for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++)O[idx(x+i2,y+j)]=id};
  const addS=(o)=>{o.id=S_.length;S_.push(o);occupy(o.x,o.y,o.w,o.d,o.id);return o};
  const clearRect=(x,y,w,d,g)=>{for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++){const xx=x+i2,yy=y+j;if(!inb(xx,yy))continue;const k=idx(xx,yy);if(G[k]!==3&&G[k]!==4&&G[k]!==10){G[k]=g;B[k]=0}}};
  const okForce=(x,y,w,d)=>{for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++){const xx=x+i2,yy=y+j;if(!inb(xx,yy)||O[idx(xx,yy)]>=0)return false;const g=G[idx(xx,yy)];if(g===3||g===4||g===10||g===5)return false;if(coast&&SD[idx(xx,yy)]>-2)return false}return true};
  const nearLot=(tx,ty,w,d,force)=>{for(let r=0;r<16;r++)for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=Math.round(tx)+dx,y=Math.round(ty)+dy;if(force?okForce(x,y,w,d):lotFree(x,y,w,d))return[x,y]}return null};
  const polar=(deg,fr)=>[cx+Math.cos(deg*Math.PI/180)*rr*fr,cy+Math.sin(deg*Math.PI/180)*rr*fr];
  // дворец в центре
  {const pw=tier===0?4:tier===1?5:cap?7:6,pd=tier===0?3:4,px=cx-Math.floor(pw/2),py=cy-Math.floor(pd/2);clearRect(px,py,pw,pd,0);for(let j=0;j<pd;j++)for(let i2=0;i2<pw;i2++)O[idx(px+i2,py+j)]=-1;
   addS({kind:"hall",x:px,y:py,w:pw,d:pd,label:P.pirate?L("Совет капитанов","Captains' council"):L("Мэрия","City hall"),tab:"hall",svc:1});clearRect(px-1,py+pd,pw+2,2,2)}
  // рынок — у порта
  {const mw=tier<=1?4:5,md=tier<=1?3:4,t=polar(45,.8),p=nearLot(t[0],t[1],mw,md,true);if(p){clearRect(p[0],p[1],mw,md,2);addS({kind:"market",x:p[0],y:p[1],w:mw,d:md,label:L("Рынок","Market"),tab:"market",svc:1,flat:1})}}
  // остальные здания — по разным районам города
  const spread=[["tavern",3,3,L("Таверна","Tavern"),"tavern",78,.7,!S.mayor],["bank",3,3,L("Банк","Bank"),"bank",-35,.5,!P.pirate],["office",3,2,L("Офис компании","Company office"),"co",165,.55,!objsOf(i).includes("hq")]];
  spread.forEach(([k,w,d,lb,tab,ang,fr,on])=>{if(!on)return;const t=polar(ang,fr);let p=nearLot(t[0],t[1],w,d,false)||nearLot(t[0],t[1],w,d,true);if(!p)return;clearRect(p[0],p[1],w,d,0);addS({kind:k,x:p[0],y:p[1],w,d,label:lb,tab,svc:1})});
  // верфь
  const sd=[1,0];
  const shoreAt=lat=>{let x=cx+Math.floor(lat/2),y=cy-Math.ceil(lat/2);for(let s=0;s<N;s++){if(!inb(x,y))return null;if(G[idx(x,y)]===3)return [x,y];x+=1}return null};
  let ys=null;if(coast&&!S.mayor){const sp=shoreAt(-9)||shoreAt(9);if(sp){const stx=sp[0]-sd[0],sty=sp[1]-sd[1],w=sd[0]?2:3,d=sd[1]?2:3,bx=clamp(Math.round(stx-sd[0]*3-w/2+.5),1,N-w-1),by=clamp(Math.round(sty-sd[1]*3-d/2+.5),1,N-d-1);
    for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++){const k=idx(bx+i2,by+j);if(G[k]!==3){G[k]=0;B[k]=0;O[k]=-1}}
    ys=addS({kind:"yard",x:bx,y:by,w,d,label:L("Верфь","Shipyard"),tab:"yard",svc:1,sx:stx+.5+sd[0]*.2,sy:sty+.5+sd[1]*.2,ax:sd[0],ay:sd[1]})}}
  /* объекты проектов и производств */
  const objs=objsOf(i).filter(k=>!NOMAP.includes(k)).slice();if(i===S.port&&typeof termOK==="function"&&termOK()&&!objs.includes("station")&&!objs.includes("p:rail"))objs.push("station");if(i===S.port&&yr>=1920&&!objs.includes("airfield"))objs.push("airfield");
  const NM={wh:"Склад",hq:"Офис компании",bank:"Банк",hall:"Мэрия",station:"Вокзал",airfield:"Аэродром","biz:pl":"Плантация","biz:fm":"Ферма","biz:mn":"Рудник","biz:fc":"Мануфактура","biz:mil":"Арсенал","p:univ":"Университет","p:fair":"Ярмарка","p:baths":"Бани","p:housing":"Кварталы","p:harbor":"Порт","p:power":"Электростанция","p:aero":"Авиазавод","p:rail":"Вокзал","p:barracks":"Казармы","p:fort":"Крепость","p:prison":"Тюрьма","p:parks":"Парк","p:water":"Водонапорная башня","p:heating":"Теплоцентраль"};
  const SIZE={wh:[3,2],hq:[3,2],station:[4,2],airfield:[8,3],"biz:pl":[5,3],"biz:fm":[4,3],"biz:mn":[3,3],"biz:fc":[3,2],"biz:mil":[3,2],"p:univ":[5,4],"p:fair":[3,2],"p:baths":[3,2],"p:housing":[3,2],"p:harbor":[3,2],"p:power":[3,2],"p:aero":[3,2],"p:rail":[4,2],"p:barracks":[4,2],"p:fort":[5,5],"p:prison":[3,3],"p:parks":[4,3],"p:water":[1,1],"p:heating":[2,2]};
  const zoneOf=k=>["wh","hq","p:harbor"].includes(k)?"port":(k.startsWith("biz")||["station","airfield","p:power","p:aero","p:rail","p:prison","p:barracks","p:heating","p:fort"].includes(k))?"craft":"res";
  const anchor={port:()=>[cx+rr*.55,cy+rr*.55],craft:()=>[cx-rr*.8,cy-rr*.3],res:()=>[cx+2,cy+2]};
  const findLot=(w,d,z,mn)=>{const [ax,ay]=anchor[z]();let best=null,bd=1e9;for(let q=0;q<600;q++){const x=clamp(Math.round(ax+(R()-.5)*(z==="res"?2*rr:rr*1.3)),1,N-w-1),y=clamp(Math.round(ay+(R()-.5)*(z==="res"?2*rr:rr*1.3)),1,N-d-1);if(!lotFree(x,y,w,d))continue;const dd=Math.hypot(x-ax,y-ay)+(z==="port"&&coast?Math.max(0,3-SD[idx(x,y)])*3:0);if(dd<bd){bd=dd;best=[x,y]}}return best};
  const placedObj=[];
  objs.forEach(k=>{if(k==="hall"||k==="bank")return;const [w,d]=SIZE[k]||[3,2],z=zoneOf(k),lot=findLot(w,d,z);if(!lot)return;const nm=NM[k]||(k.startsWith("biz")?"Предприятие":"Здание");let tab=null,fn=null;if(k==="wh")tab="ware";else if(k==="hq")tab="co";else if(k==="station"||k==="p:rail")tab="term";else if(k==="airfield")tab="air";else if(k==="p:univ")fn="openUni";else if(k==="p:harbor")tab="yard";else if(k.startsWith("biz"))fn="openBiz";const o=addS({kind:k,x:lot[0],y:lot[1],w,d,label:nm,tab,fn,svc:!!(tab||fn),obj:1});
   if(k==="airfield"||k==="station"||k==="p:rail"){for(let j=-1;j<=d;j++)for(let i2=-1;i2<=w;i2++){const xx=o.x+i2,yy=o.y+j;if(inb(xx,yy)&&G[idx(xx,yy)]===0&&O[idx(xx,yy)]<0&&k==="airfield")G[idx(xx,yy)]=9}}});
  /* ориентиры */
  const lmN=tier===0?0:tier===1?1:tier===2?2:(cap?3:2);for(let k=0;k<lmN;k++){const lot=findLot(4,3,"res");if(!lot)break;const kind=k===0?st.lm:(k===1?((st.lm==="church"||st.lm==="spire")?"church":R()<.5?st.lm:"church"):st.lm);addS({kind:"lm_"+kind,x:lot[0],y:lot[1],w:4,d:3,lm:kind,label:kind==="palace"?"★ "+L("Дворец","Palace"):""})}
  /* дома */
  const cand=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.max(Math.abs(x-cx),Math.abs(y-cy));if(d<=rr+2&&land(x,y)&&G[idx(x,y)]!==1&&G[idx(x,y)]!==2)cand.push([x,y,d+R()*2.2])}
  cand.sort((a,b)=>a[2]-b[2]);
  const target=site?0:tier===0?60+Math.round(pop/25):tier===1?130:tier===2?220:tier===3?330:400,dense=clamp(.7+wealth/200,.7,.99);
  const nearRoad=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inb(x+a,y+b)&&(G[idx(x+a,y+b)]===1||(G[idx(x+a,y+b)]===2)||O[idx(x+a,y+b)]>=0));
  let placed=0;const wcA=st.w,rcA=st.r;const craftSide=(x,y)=>x-cx<-rr*.35&&y-cy<rr*.4;
  for(let pass=0;pass<3&&placed<target;pass++)for(const [x,y,dd] of cand){if(placed>=target)break;if(O[idx(x,y)]>=0||!land(x,y)||G[idx(x,y)]===5)continue;if(!nearRoad(x,y))continue;const dn=Math.max(Math.abs(x-cx),Math.abs(y-cy))/rr;if(R()>Math.min(1,dense*(1-.4*dn)+pass*.35))continue;
   let w=1,d=1;if(R()<.5&&lotFree(x,y,2,1)){w=2}else if(R()<.5&&lotFree(x,y,1,2)){d=2}else if(!lotFree(x,y,1,1))continue;if(!lotFree(x,y,w,d)){w=1;d=1}
   const shore=coast&&SD[idx(x,y)]>-3.2,ind=era>=2&&!shore&&craftSide(x,y)&&R()<.5;
   let fl=mat===0?1+(R()<.3?1:0):dn<.35?2+Math.floor(R()*(mat>=2?3:2)):dn<.7?2+(R()<.4?1:0):1+(R()<.5?1:0),kind="house";
   if(shore&&R()<.55){kind="warehouse";w=Math.max(w,2);if(!lotFree(x,y,w,d)){w=1}fl=1}
   else if(ind){kind="factory";w=Math.max(w,2);d=Math.max(d,2);if(!lotFree(x,y,w,d)){kind="house";w=1;d=1}}
   else if(era>=3&&pop>6000&&dn<.45&&R()<.16){kind="tower";fl=era>=4?8+Math.floor(R()*12):5+Math.floor(R()*5)}
   const natc=(col,k)=>mx(col,trop||geo==="oasis"?"#a89878":"#8a7d68",k),vary=col=>R()<.5?li(col,R()*.08):sh(col,R()*.1),wc=vary(natc(mat===0?pick(R,["#9a7a4a","#8a6a3a","#a8884e"]):pick(R,wcA),.3)),rc=vary(natc(pick(R,rcA),.22)),roadAt=(xx,yy)=>inb(xx,yy)&&(G[idx(xx,yy)]===1||G[idx(xx,yy)]===2),rid=(roadAt(x-1,y)||roadAt(x+w,y))?"y":(roadAt(x,y-1)||roadAt(x,y+d))?"x":(w>=d?"x":"y");
   addS({kind,x,y,w,d,fl,wc:kind==="warehouse"?"#8a6a44":kind==="factory"?(era>=3?"#9a9a9a":"#9a4c3a"):era>=3&&kind!=="house"?"#b8b4aa":era>=3?mx(wc,"#c8c4b8",.5):wc,rc:kind==="warehouse"?"#5a4a3a":kind==="factory"?"#4a4a50":rc,k:mat===0&&(st.k==="thatch"||R()<.4)?"thatch":era>=3&&kind==="house"&&R()<.5?"flat":st.k,dome:st.k==="flat"&&R()<.12,fac:R()<.65,rid});placed++}
  /* ограждение */
  const walled=!site&&tier>=2&&(STRONG.includes(nat)||["CN","JP","OT","ES","PT","AR","IN","FA","PI"].includes(nat)||wealth>66)&&era<4;const palis=!site&&mat===0&&tier<=1;
  /* деревья и поля */
  const trees=[];for(let k=0;k<110;k++){const x=Math.floor(R()*N),y=Math.floor(R()*N),d=Math.max(Math.abs(x-cx),Math.abs(y-cy));if(d<=rr&&R()<.65)continue;if(!free(x,y))continue;if(snow&&R()<.2)continue;trees.push([x+.2+R()*.6,y+.2+R()*.6,trop?"palm":boreal||snow||geo==="alpine"||geo==="fjord"?"pine":desert?(R()<.3?"dry":null):(R()<.5?"round":"round")])}
  const fields=[];if(!desert&&!snow&&pop>0){for(let k=0;k<7;k++){const w=3+Math.floor(R()*3),d=3+Math.floor(R()*3),a=R()*6.28,rd=rr+3+R()*5,x=clamp(Math.round(cx+Math.cos(a)*rd),1,N-w-1),y=clamp(Math.round(cy+Math.sin(a)*rd),1,N-d-1);if(lotFree(x,y,w,d)){for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++){G[idx(x+i2,y+j)]=7}fields.push([x,y,w,d,k%3]);occupy(x,y,w,d,-2)}}}
  O.forEach((v,k)=>{if(v===-2)O[k]=-1});
  // причалы
  if(coast&&tier>=1){const np=1+Math.floor(wealth/30);for(let k=0;k<np;k++){const lat=Math.round((k+.5)/np*2*(rr-2)-(rr-2));if(ys&&Math.abs(lat+(shoreAt(-9)?-9:9))<2)continue;const sp=shoreAt(lat);if(!sp)continue;for(let s=0;s<3+Math.floor(R()*2);s++){const x=sp[0]+sd[0]*s,y=sp[1]+sd[1]*s;if(inb(x,y)&&G[idx(x,y)]===3)G[idx(x,y)]=11}}}
  /* ===== РИСОВАНИЕ ===== */
  const baseG=snow?"#e8eff2":desert?"#d8c48e":lgAt((75-lat)/135),roadC=era>=2?"#7d7d7a":era>=1?"#9c9382":"#a8956a",rn=(x,y)=>(((x*73856093)^(y*19349663))&255)/255,lowN=(x,y)=>Math.sin(x*.31+ph)*Math.sin(y*.37+ph*1.7)*.5+Math.sin((x+y)*.17)*.25;
  const shoreS=(u)=>N*1.40+3.2*Math.sin(u/4.3+ph)+1.5*Math.sin(u/1.8+ph*2);
  // фон: земля до горизонта
  c.fillStyle=T(baseG);c.fillRect(0,0,W,H);
  for(let k=0;k<90;k++){const x=R()*W,y=R()*H,rx=50+R()*130,ry=22+R()*60,q=c.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,R()<.5?"rgba(60,110,50,.2)":"rgba(190,190,120,.22)");q.addColorStop(1,"rgba(0,0,0,0)");c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=q;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}
  // море спереди: от линии берега до низа экрана
  if(coast){const pts=[];for(let sx=-20;sx<=W+20;sx+=8){const u=(sx-OX)*2/TW;pts.push([sx,OY+shoreS(u)*TH/2])}const g0=c.createLinearGradient(0,OY+N*1.2*TH/2,0,H);g0.addColorStop(0,mx(PAL.sea[0],"#ffffff",.2));g0.addColorStop(.35,PAL.sea[1]);g0.addColorStop(1,mx(PAL.sea[2],"#0a2a4a",.3));c.fillStyle=g0;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineTo(W+20,H+10);c.lineTo(-20,H+10);c.closePath();c.fill();
   c.strokeStyle=PAL.wave;c.lineWidth=1;for(let k=0;k<260;k++){const x=R()*W,y=OY+N*1.3*TH/2+R()*(H-OY-N*1.3*TH/2),r=2+R()*3;c.beginPath();c.arc(x,y,r,Math.PI*1.15,Math.PI*1.85);c.stroke()}}
  // сады у домов
  S_.forEach(s=>{if(s.kind!=="house"||R()<.35)return;[[s.x-1,s.y],[s.x,s.y-1]].forEach(([gx,gy])=>{if(inb(gx,gy)&&G[idx(gx,gy)]===0&&O[idx(gx,gy)]<0&&!GA[idx(gx,gy)])GA[idx(gx,gy)]=1+(R()<.4?1:0)})});
  const farT=(x,y)=>coast?(x+y>=shoreS(x-y)?3:(x+y>=shoreS(x-y)-1.5?5:0)):0;
  const typeAt=(x,y)=>inb(x,y)?G[idx(x,y)]:farT(x,y);
  const Qw=[],farTrees=[];
  const sMin=Math.floor((-2*TH-OY)*2/TH),sMax=Math.ceil((H+3*TH-OY)*2/TH),uMin=Math.floor((-TW-OX)*2/TW),uMax=Math.ceil((W+TW-OX)*2/TW);
  for(let s=sMin;s<=sMax;s++)for(let u=uMin;u<=uMax;u++){if(((s+u)&1)!==0)continue;const x=(s+u)/2,y=(s-u)/2,ing=inb(x,y),k=ing?idx(x,y):-1;let g=ing?G[k]:farT(x,y);
   const e=.04,q=[P3(x-e,y-e,0),P3(x+1+e,y-e,0),P3(x+1+e,y+1+e,0),P3(x-e,y+1+e,0)],sd_=ing?SD[k]:(g===3?(s-shoreS(u))/1.7:-(shoreS(u)-s)/1.7);
   if(g===3){if(!coast||sd_>5)continue;const a_=clamp(1-(sd_-1)/4.2,0,1)*.9,col=mx(mx(PAL.sea[0],"#ffffff",.28),PAL.sea[1],clamp((sd_-1)/4,0,1));fp(c,q,col,a_,false);if(((x*7+y*3)%5+5)%5===0){const pp=P3(x+.5,y+.5,0);ln(c,[[pp[0]-5,pp[1]],[pp[0]-2,pp[1]-2],[pp[0]+1,pp[1]],[pp[0]+4,pp[1]-2]],"#fff",1,.4*a_)}continue}
   let col;const nz=(rn(x&255,y&255)-.5)*.08+lowN(x,y)*.09;
   const farRoad=!ing&&(x===cx||y===cy)&&g===0&&(Math.abs(x-cx)<80&&Math.abs(y-cy)<80);
   if(g===4||g===10)col=mx(PAL.sea[1],"#4a8ab8",.3);
   else if(g===5)col=mx(trop?"#e8d8a0":"#d6c9a2",PAL.land,.15);
   else if(g===11)col="#8a6a3a";else if(g===1||farRoad)col=roadC;else if(g===2)col=mx("#d6cdb6",PAL.land,.15);else if(g===7)col=["#cdb85e","#a2b252","#b09656"][(x+y+200)%3];else if(g===9)col="#6a6a6a";
   else{col=baseG;if(ing&&GA[k]===1)col=mx(baseG,"#3f7a2a",.45);else if(ing&&GA[k]===2)col="#6a4a2a";else{const nr=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>typeAt(x+a,y+b)===1);if(nr)col=mx(col,"#a8946a",.35)}}
   const isQ=ing&&coast&&tier>=1&&(g===5||g===0)&&SD[k]===-1&&Math.abs(x-cx)<=rr+1&&Math.abs(y-cy)<=rr+2&&O[k]<0;if(isQ){col=era>=2?"#8a8a86":"#9a8e78";Qw.push([x,y])}
   col=nz>0?li(col,nz):sh(col,-nz);fp(c,q,(g===4||g===10)?col:T(col),1,false);
   if(g===0&&!farRoad&&!(ing&&GA[k])&&(((x*5+y*11)%7+7)%7===0)){const pp=P3(x+.3+R()*.4,y+.3+R()*.4,0);ln(c,[[pp[0]-2,pp[1]],[pp[0]-1,pp[1]-4]],T(sh(baseG,.22)),1,.7);ln(c,[[pp[0],pp[1]],[pp[0]+1,pp[1]-5]],T(sh(baseG,.22)),1,.7);ln(c,[[pp[0]+2,pp[1]],[pp[0]+3,pp[1]-3]],T(sh(baseG,.22)),1,.7)}
   if(ing&&GA[k]===1)for(let m=1;m<4;m++)ln(c,[P3(x+m/4,y+.1,0),P3(x+m/4,y+.9,0)],"#2f6a24",1,.55);
   if(ing&&GA[k]===2)for(let m=1;m<4;m++)ln(c,[P3(x+m/4,y+.1,0),P3(x+m/4,y+.9,0)],"#3a2a1a",1.4,.6);
   if(g===11)for(let m=1;m<4;m++)ln(c,[P3(x,y+m/4,0),P3(x+1,y+m/4,0)],"#5a3a1a",.8,.7);
   if(g===7)for(let m=1;m<5;m++)ln(c,[P3(x+m/5,y,0),P3(x+m/5,y+1,0)],sh(col,.22),.8,.6);
   if(g===1||farRoad){if(era>=3&&(x+y)%3===0&&(x===cx||y===cy))ln(c,x===cx?[P3(x+.5,y+.2,0),P3(x+.5,y+.8,0)]:[P3(x+.2,y+.5,0),P3(x+.8,y+.5,0)],"#e8e8d8",1,.8);
    else if(era<3){for(let m=0;m<5;m++){const pp=P3(x+.15+(((x*13+y*7+m*5)%7+7)%7)/9,y+.15+(((x*5+y*11+m*3)%7+7)%7)/9,0);c.fillStyle=m%2?sh(roadC,.18):li(roadC,.12);c.globalAlpha=.55;c.fillRect(pp[0]-1.5,pp[1]-.6,3,1.2);c.globalAlpha=1}}
    if(ing&&B[k]){fp(c,[P3(x-.05,y,.5),P3(x+1.05,y,.5),P3(x+1.05,y+1,.5),P3(x-.05,y+1,.5)],T("#8a6a3a"),1,false);ln(c,[P3(x,y,5),P3(x+1,y,5)],"#5a3a1a",1.2);ln(c,[P3(x,y+1,5),P3(x+1,y+1,5)],"#5a3a1a",1.2)}}
   if(g===2&&(x+y)%2===0)fp(c,q,"#000",.05,false);
   if(coast&&g!==4&&g!==10){[[1,0,[x+1,y],[x+1,y+1]],[-1,0,[x,y],[x,y+1]],[0,1,[x,y+1],[x+1,y+1]],[0,-1,[x,y],[x+1,y]]].forEach(([dx,dy,a,b])=>{if(typeAt(x+dx,y+dy)===3)ln(c,[P3(a[0],a[1],0),P3(b[0],b[1],0)],"#ffffff",2.4,.7)})}
   if(!ing&&g===0&&!farRoad&&((x*31+y*17)%5+5)%5===0&&lowN(x,y)>-.15&&!desert){farTrees.push([x+.3+R()*.4,y+.3+R()*.4,trop?"palm":boreal||snow?"pine":"round"])}
  }
  // набережная: каменные стенки
  Qw.forEach(([x,y])=>{if(inb(x+1,y)&&G[idx(x+1,y)]===3){fp(c,[P3(x+1,y,0),P3(x+1,y+1,0),P3(x+1,y+1,-6),P3(x+1,y,-6)],T(sh("#8a8a86",.3)),1,false);ln(c,[P3(x+1,y,0),P3(x+1,y+1,0)],"#bdbdb6",1.4,.8)}if(inb(x,y+1)&&G[idx(x,y+1)]===3){fp(c,[P3(x,y+1,0),P3(x+1,y+1,0),P3(x+1,y+1,-6),P3(x,y+1,-6)],T(sh("#8a8a86",.15)),1,false);ln(c,[P3(x,y+1,0),P3(x+1,y+1,0)],"#bdbdb6",1.4,.8)}});
  fields.forEach(([fx,fy,fw,fd])=>{ln(c,[P3(fx,fy,0),P3(fx+fw,fy,0),P3(fx+fw,fy+fd,0),P3(fx,fy+fd,0),P3(fx,fy,0)],"#3a6a2a",2,.75)});
  {const hx=mx(PAL.sea[0],"#ffffff",.55),rg=[1,3,5].map(i=>parseInt(hx.slice(i,i+2),16)).join(","),hz=c.createLinearGradient(0,0,0,H*.45);hz.addColorStop(0,"rgba("+rg+",.9)");hz.addColorStop(.6,"rgba("+rg+",.25)");hz.addColorStop(1,"rgba("+rg+",0)");c.fillStyle=hz;c.fillRect(0,0,W,H*.45)}

  /* ---- структуры в порядке глубины ---- */
  const list=[];
  S_.forEach(s=>{list.push({key:s.x+s.w+s.y+s.d,s})});
  trees.forEach(([x,y,kd])=>{if(!kd)return;if(O[idx(Math.floor(x),Math.floor(y))]>=0)return;list.push({key:x+y+.3,tree:[x,y,kd]})});
  farTrees.forEach(([x,y,kd])=>list.push({key:x+y+.3,tree:[x,y,kd]}));
  // порты: суда
  const ships=[];if(coast){const n=3+Math.floor(wealth/18)+(tier>=2?2:0);for(let k=0;k<n;k++){let tries=0;while(tries++<80){const u=(R()-.5)*(W/TW*2*.9),s=shoreS(u)+3+R()*13,x=(s+u)/2,y=(s-u)/2,sp=P3(x,y,0);if(sp[0]<40||sp[0]>W-40||sp[1]<OY+N*TH*.62||sp[1]>H-30)continue;const dir=R()<.6?0:1,kind=era>=4&&R()<.7?"cargo":era>=2&&R()<.55?"steam":"sail";if(ships.some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<4.5))continue;ships.push([x,y,dir,kind]);break}}
  ships.forEach(s=>list.push({key:s[0]+s[1]+1.5,ship:s}))}
  // стены
  const walls=[];if(walled||palis){const rw=rr+2;for(let u=-rw;u<=rw;u++){[[cx+u,cy-rw,1,0],[cx+u,cy+rw,1,0],[cx-rw,cy+u,0,1],[cx+rw,cy+u,0,1]].forEach(([x,y,hx,hy])=>{if(!inb(x,y))return;const g=G[idx(x,y)];if(g===3||g===4||g===5&&SD[idx(x,y)]>-1.6||g===1||g===10)return;if(O[idx(x,y)]>=0)return;walls.push([x,y,hx,hy,Math.abs(u)%6===0])})}}
  walls.forEach(([x,y,hx,hy,tw])=>list.push({key:x+y+1,wall:[x,y,hx,hy,tw]}));
  // ворота: башни у дорог
  // дополнительные детали: набережная, люди, повозки, животные
  const add=(key,fn)=>list.push({key,fn});
  const roadTiles=[],quayT=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const g=G[idx(x,y)];if((g===1||g===2)&&Math.abs(x-cx)<=rr&&Math.abs(y-cy)<=rr)roadTiles.push([x,y]);if(coast&&tier>=1&&(g===5||g===0)&&SD[idx(x,y)]===-1&&Math.abs(x-cx)<=rr+1&&Math.abs(y-cy)<=rr+2&&O[idx(x,y)]<0&&inb(x+1,y)&&G[idx(x+1,y)]===3)quayT.push([x,y])}
  if(coast&&quayT.length){
   quayT.forEach(([x,y],k)=>{if(k%2===0)add(x+y+1.05,()=>{cyl(c,x+.92,y+.5,.06,0,5,"#2a2a2e","#3a3a40")});
    if(R()<.22)add(x+y+.9,()=>{const kd=R()<.5;if(kd){box(c,x+.4,y+.3,.4,.4,6,0,T("#7a5a2a"),T("#9a7a3a"),T("#a8884a"))}else{cyl(c,x+.6,y+.5,.2,0,7,T("#6a4a2a"),T("#8a6a3a"))}})});
   const nc=Math.min(quayT.length,tier>=3?4:tier>=2?3:2);for(let k=0;k<nc;k++){const [x,y]=quayT[Math.floor((k+.5)/nc*quayT.length)];add(x+y+1.1,()=>{if(era>=2){box(c,x+.55,y+.35,.4,.4,3,0,"#555","#666","#777");ln(c,[P3(x+.75,y+.55,3),P3(x+.75,y+.55,40)],"#555",2.4);ln(c,[P3(x+.75,y+.55,40),P3(x+2.1,y+.55,30)],"#555",2);ln(c,[P3(x+2.1,y+.55,30),P3(x+2.1,y+.55,14)],"#222",1);box(c,x+2,y+.45,.2,.2,3,12,"#a33","#c44","#d55")}else{box(c,x+.5,y+.3,.5,.5,16,0,T("#6a4a2a"),T("#8a6a44"),T("#7a5a34"));ln(c,[P3(x+.75,y+.55,16),P3(x+1.9,y+.55,22)],"#4a3018",2);ln(c,[P3(x+1.9,y+.55,22),P3(x+1.9,y+.55,10)],"#222",1);const pp=P3(x+.75,y+.55,8);c.strokeStyle="#4a3018";c.lineWidth=1.5;c.beginPath();c.arc(pp[0],pp[1],5,0,7);c.stroke()}})}
   if(tier>=2&&quayT.length>3){const [lx,ly]=quayT[quayT.length-1];add(lx+ly+1.2,()=>{cyl(c,lx+.5,ly+.5,.5,0,10,T("#d8d0b8"),T("#c8c0a8"));for(let k=0;k<3;k++)cyl(c,lx+.5,ly+.5,.34-k*.04,10+k*13,13,T(k%2?"#c43a2a":"#efe6d8"),T("#c8c0a8"));cyl(c,lx+.5,ly+.5,.3,49,6,"#6a8aa8","#ffe08a");dome(c,lx+.5,ly+.5,.32,55,T("#3a3a40"));if(night)LIT.push(P3(lx+.5,ly+.5,52).concat([26]))})}}
  // люди и повозки
  const npl=Math.min(60,Math.round(8+pop/260));for(let k=0;k<npl&&roadTiles.length;k++){const [x,y]=roadTiles[Math.floor(R()*roadTiles.length)],ox=.2+R()*.6,oy=.2+R()*.6,col=pick(R,["#3a2a1a","#5a3a2a","#2a3a4a","#6a2a2a","#4a4a2a","#8a7a5a"]);add(x+y+ox+oy,()=>{const [px,py]=P3(x+ox,y+oy,0);c.fillStyle="#000";c.globalAlpha=.18;c.beginPath();c.arc(px+1,py+1,2.4,0,7);c.fill();c.globalAlpha=1;c.fillStyle=col;c.fillRect(px-1.2,py-6,2.4,5.5);c.fillStyle="#d8b894";c.beginPath();c.arc(px,py-7.4,1.5,0,7);c.fill()})}
  for(let k=0;k<Math.min(8,2+Math.round(pop/2500))&&roadTiles.length;k++){const [x,y]=roadTiles[Math.floor(R()*roadTiles.length)];add(x+y+.7,()=>{box(c,x+.2,y+.35,.55,.3,4,2,T("#7a5a2a"),T("#9a7a3a"),T("#a8884a"));[[.3,.62],[.6,.62]].forEach(([a,b])=>{const [wx,wy]=P3(x+a,y+b,0);c.fillStyle="#2a1a0a";c.beginPath();c.arc(wx,wy-2,2,0,7);c.fill()});box(c,x+.8,y+.4,.4,.2,5,2,T("#5a3a22"),T("#6a4a2a"),T("#7a5a34"))})}
  fields.forEach(([fx,fy,fw,fd],k)=>{if(k%2===0)for(let m=0;m<3;m++){const x=fx+.5+R()*(fw-1),y=fy+.5+R()*(fd-1);add(x+y,()=>{box(c,x,y,.35,.2,3,0,"#e8e8e0","#f4f4ee","#fff");box(c,x+.3,y,.1,.1,4,2,"#e8e8e0","#f4f4ee","#fff")})}});
  if(tier>=1&&!desert){const lot=findLot(2,2,"craft");if(lot)add(lot[0]+lot[1]+2,()=>landmarkI(c,"mill",lot[0],lot[1],st,night))}
  list.sort((a,b)=>a.key-b.key);
  // тени
  S_.forEach(s=>{if(s.svc&&s.kind==="market")return;const hpx=(s.fl||2)*9+(s.kind==="tower"?s.fl*9:0)+((s.kind||"").startsWith("lm_")?30:10),sx=hpx*.45/TW,sy=-hpx*.08/TH;const A=[s.x+s.w,s.y],Bp=[s.x+s.w,s.y+s.d],C=[s.x,s.y+s.d];const o=hpx*.55/ (TW/2);const q=[P3(A[0],A[1],0),P3(A[0]+o*.5,A[1]-o*.5+o*.5,0),P3(Bp[0]+o*.5,Bp[1]+o*.5,0),P3(C[0]+o*.5,C[1]+o*.5,0),P3(C[0],C[1],0),P3(Bp[0],Bp[1],0)];fp(c,q,"#000",PIDX()<2?.12:.2,false)});
  S_.forEach(s=>{if(!(s.tab||s.fn))return;const e=.2,q=[P3(s.x-e,s.y-e,0),P3(s.x+s.w+e,s.y-e,0),P3(s.x+s.w+e,s.y+s.d+e,0),P3(s.x-e,s.y+s.d+e,0)];fp(c,q,"#ffd34d",.34,false);ln(c,q.concat([q[0]]),"#ffd34d",2.2,.95);ln(c,q.concat([q[0]]),"#fff2b0",.8,.9)});
  const nat2=nat==="YOU"?"YOU":nat;
  list.forEach(it=>{try{
   if(it.fn){it.fn();return}
   if(it.tree){tree(c,it.tree[0],it.tree[1],it.tree[2],.9+R()*.3);return}
   if(it.ship){shipI(c,it.ship[0],it.ship[1],it.ship[2],it.ship[3],era,R);return}
   if(it.wall){const [x,y,hx,hy,tw]=it.wall;if(palis){for(let k=0;k<3;k++){const px=x+(hx?k*.33:.5),py=y+(hy?k*.33:.5);box(c,px-.06,py-.06,.12,.12,10,0,"#5a3a1a","#7a5a2a","#8a6a3a")}}else{wallSeg(c,x+(hx?0:.3),y+(hy?0:.3),hx?1:.4,hy?1:.4,14,"#a8a08a");if(tw)box(c,x+(hx?.2:-.1),y+(hy?.2:-.1),.8,.8,26,0,T("#8a8272"),T("#a8a08a"),T("#b8b09a"))}return}
   const s=it.s;
   if(s.kind==="house"||s.kind==="warehouse"){if(s.kind==="warehouse"){box(c,s.x,s.y,s.w,s.d,10,0,T("#6a4a2a"),T("#8a6a44"),null);gable(c,s.x,s.y,s.w,s.d,10,5,s.w>=s.d?"x":"y",T("#4a3a2a"),T("#5a4a3a"),T("#6a4a2a"),T("#8a6a44"))}else house(c,s,night)}
   else if(s.kind==="factory"){box(c,s.x,s.y,s.w,s.d,20,0,T(sh(s.wc,.26)),T(sh(s.wc,.08)),null);for(let k=0;k<Math.max(1,Math.round(s.w*1.5));k++){const bx=s.x+k*(s.w/Math.max(1,Math.round(s.w*1.5)));fp(c,[P3(bx,s.y+s.d,20),P3(bx+s.w/Math.max(1,Math.round(s.w*1.5)),s.y+s.d,20),P3(bx+s.w/Math.max(1,Math.round(s.w*1.5)),s.y+s.d,28)],T("#4a4a50"))}fp(c,[P3(s.x,s.y,20),P3(s.x+s.w,s.y,20),P3(s.x+s.w,s.y+s.d,20),P3(s.x,s.y+s.d,20)],T("#5a5a60"),.9);cyl(c,s.x+s.w-.4,s.y+.4,.2,0,46,T("#7a3a2a"),T("#3a2a22"));const pp=P3(s.x+s.w-.4,s.y+.4,50);smoke(c,pp[0],pp[1],4);wins(c,s.x,s.y,s.w,s.d,20,1,night)}
   else if(s.kind==="tower")tower(c,s.x,s.y,s.w*.9,s.d*.9,s.fl*9,s.fl,s.wc,night);
   else if(BLD[s.kind]){BLD[s.kind](c,s,st,night,nat2,P);}
   else if(s.lm){if(s.lm==="palace"){box(c,s.x,s.y,4,2.4,18,0,T("#c8c0a8"),T("#efe6d0"),null);gable(c,s.x,s.y,4,2.4,18,7,"x",T("#5a7a8a"),T("#6a8a9a"),T("#c8c0a8"),T("#efe6d0"));box(c,s.x-.9,s.y,1,2.4,14,0,T("#c8c0a8"),T("#efe6d0"),T("#f4eee0"));box(c,s.x+3.9,s.y,1,2.4,14,0,T("#c8c0a8"),T("#efe6d0"),T("#f4eee0"));wins(c,s.x,s.y,4,2.4,18,2,night);for(let k=0;k<4;k++)tree(c,s.x+.4+k,s.y+2.9,"round",.7);const [fx,fy]=P3(s.x+2,s.y+1.2,30);flag(c,fx,fy,nat2)}else landmarkI(c,s.lm,s.x,s.y,st,night)}
   else drawObj(c,s,st,night,era,R,nat2)}catch(e){window.__isoErr=e}});
  // метки и хиты
  S_.forEach(s=>{if(!s.label&&!s.tab&&!s.fn)return;const hmax=(s.kind==="hall"?76:s.kind==="tavern"?46:s.kind==="yard"?34:s.kind==="bank"?30:s.kind==="market"?16:s.kind==="office"?32:(s.kind||"").startsWith("lm_")?60:s.kind==="p:univ"?40:30);
   const xl=P3(s.x,s.y+s.d,0)[0],xr=P3(s.x+s.w,s.y,0)[0],yt=P3(s.x,s.y,hmax)[1],yb=P3(s.x+s.w,s.y+s.d,0)[1];
   if(s.svc||s.tab||s.fn){hit(xl,yt,xr-xl,yb-yt,s.tab,s.label,s.fn)}
   if(s.label&&(s.svc||s.lm==="palace")){const mxp=(xl+xr)/2,ly=yt-(s.svc?17:6);if(s.svc){c.fillStyle="#ffd34d";c.strokeStyle="#5a3a10";c.lineWidth=1.4;c.beginPath();c.moveTo(mxp-6,yt-14);c.lineTo(mxp+6,yt-14);c.lineTo(mxp,yt-5);c.closePath();c.fill();c.stroke()}c.font="italic bold 12px Georgia";c.textAlign="center";c.strokeStyle=PIDX()===4?"#0b1620":PAL.land;c.lineWidth=3.4;c.globalAlpha=.9;c.strokeText(s.label,mxp,ly);c.globalAlpha=1;c.fillStyle=PAL.ct;c.fillText(s.label,mxp,ly);c.textAlign="left"}});
  // ночь/погода
  if(night){fp(c,[[0,0],[W,0],[W,H],[0,H]],"#0a1236",.42,false);LIT.forEach(([x,y,r])=>{c.fillStyle="#ffd66a";c.globalAlpha=.9;c.fillRect(x-1.5,y-2,3,4);c.globalAlpha=.12;c.beginPath();c.arc(x,y,r+4,0,7);c.fill();c.globalAlpha=1})}
  else if(FX.tod===1)fp(c,[[0,0],[W,0],[W,H],[0,H]],"#ff8a3a",.12,false);
  const wx=FX.wx;if(wx==="cloud")fp(c,[[0,0],[W,0],[W,H],[0,H]],"#8a96a4",.08,false);else if(wx==="rain"||wx==="storm"){fp(c,[[0,0],[W,0],[W,H],[0,H]],wx==="storm"?"#1a2030":"#445566",wx==="storm"?.3:.14,false);for(let k=0;k<(wx==="storm"?380:200);k++){const x=R()*W,y=R()*H;ln(c,[[x,y],[x-5,y+13]],"#cfe0f0",1,.5)}}else if(wx==="fog")fp(c,[[0,0],[W,0],[W,H],[0,H]],"#e8eef4",.3,false);else if(wx==="snow"){for(let k=0;k<260;k++){c.fillStyle="#fff";c.globalAlpha=.85;c.beginPath();c.arc(R()*W,R()*H,1+R()*1.3,0,7);c.fill()}c.globalAlpha=1}
  decor(c,P,i,{pop,cap,coast,side:1,site});
 }
 function drawObj(c,s,st,night,era,R,nat){const {x,y,w,d,kind}=s;
  if(kind==="p:parks"){for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++)fp(c,[P3(x+i2,y+j,0),P3(x+i2+1,y+j,0),P3(x+i2+1,y+j+1,0),P3(x+i2,y+j+1,0)],T("#5aa044"),.95);fp(c,[P3(x+1.2,y+1,0),P3(x+2.4,y+1,0),P3(x+2.4,y+2,0),P3(x+1.2,y+2,0)],"#6aa8d0",.9);for(let k=0;k<6;k++)tree(c,x+.4+(k%3)*1.4,y+.3+Math.floor(k/3)*1.6,"round",.8);return}
  if(kind==="airfield"){for(let k=0;k<w;k++){fp(c,[P3(x+k,y+1,0),P3(x+k+1,y+1,0),P3(x+k+1,y+2,0),P3(x+k,y+2,0)],"#4a4a4e",1,false);if(k%2===0)ln(c,[P3(x+k+.2,y+1.5,0),P3(x+k+.8,y+1.5,0)],"#e8e8e0",1.2)}box(c,x,y+d,2.4,1,10,0,"#7a8088","#9aa0a8","#aab0b8");const p=P3(x+5,y+1.5,0);ln(c,[[p[0]-8,p[1]-3],[p[0]+8,p[1]-3]],"#e8e8e8",3);ln(c,[[p[0],p[1]-3],[p[0]-3,p[1]+3]],"#e8e8e8",2.4);ln(c,[[p[0]-3,p[1]-8],[p[0]+3,p[1]+2]],"#e8e8e8",1.6);return}
  if(kind==="station"||kind==="p:rail"){box(c,x,y,w,1.4,12,0,T("#b88a5a"),T("#c89a6a"),null);gable(c,x,y,w,1.4,12,6,"x",T("#6a4a3a"),T("#7a5a4a"),T("#b88a5a"),T("#c89a6a"));for(let t_=0;t_<3;t_++){ln(c,[P3(x-3,y+1.8+t_*.3,0),P3(x+w+3,y+1.8+t_*.3,0)],"#4a4a4e",1.4)}for(let k=0;k<w+6;k++)ln(c,[P3(x-3+k,y+1.7,0),P3(x-3+k,y+2.7,0)],"#5a3a22",1,.7);box(c,x+w-.5,y+2,2,.5,4,0,"#2a2a30","#3a3a40","#3a3a40");smoke(c,P3(x+w+1,y+2.2,8)[0],P3(x+w+1,y+2.2,8)[1],3);return}
  if(kind==="biz:pl"||kind==="biz:fm"){for(let j=0;j<d;j++)for(let i2=0;i2<w;i2++)fp(c,[P3(x+i2,y+j,0),P3(x+i2+1,y+j,0),P3(x+i2+1,y+j+1,0),P3(x+i2,y+j+1,0)],T(kind==="biz:pl"?["#6aa84a","#a8b85a"][(i2+j)%2]:"#8aa84a"),1,false);for(let m=0;m<w*3;m++)ln(c,[P3(x+m/3,y,0),P3(x+m/3,y+d,0)],"#5a8a3a",.8,.6);box(c,x+w-1.2,y+.2,1,.9,9,0,T("#a8483a"),T("#c8584a"),null);gable(c,x+w-1.2,y+.2,1,.9,9,5,"x",T("#5a3a2a"),T("#6a4a3a"),T("#a8483a"),T("#c8584a"));return}
  if(kind==="biz:mn"){fp(c,[P3(x,y,0),P3(x+w,y,0),P3(x+w,y+d,0),P3(x,y+d,0)],T("#7a6a54"),.9);fp(c,[P3(x+.8,y+.8,0),P3(x+2,y+.8,0),P3(x+2,y+2,0),P3(x+.8,y+2,0)],"#1a1208",.9);box(c,x+.1,y+2.2,1,.7,10,0,T("#6a4a2a"),T("#8a6a44"),T("#5a3a22"));for(let k=0;k<3;k++)fp(c,[P3(x+2.2+k*.25,y+2.2,0),P3(x+2.6+k*.25,y+2.6,0),P3(x+2.0+k*.25,y+2.7,0)],"#8a8a86");return}
  if(kind==="biz:fc"||kind==="biz:mil"||kind==="p:power"||kind==="p:heating"||kind==="p:aero"){const col=kind==="biz:mil"?"#6a7078":kind==="p:power"?"#8a8a90":"#9a4c3a";box(c,x,y,w,d,18,0,T(sh(col,.26)),T(sh(col,.08)),T(sh(col,.2)));cyl(c,x+w-.4,y+.4,.2,18,22,T("#7a3a2a"),T("#3a2a22"));if(kind==="p:power")cyl(c,x+.5,y+.4,.2,18,18,T("#7a3a2a"),T("#3a2a22"));const pp=P3(x+w-.4,y+.4,44);smoke(c,pp[0],pp[1],4);wins(c,x,y,w,d,18,1,night);if(kind==="biz:mil"){cyl(c,x+w/2,y+d+.4,.2,0,5,"#333","#222")}return}
  if(kind==="p:univ"){box(c,x,y,w,1.2,18,0,T("#d8cfb0"),T("#efe6d0"),T("#e8e0c8"));box(c,x,y+d-1.2,w,1.2,18,0,T("#d8cfb0"),T("#efe6d0"),T("#e8e0c8"));box(c,x,y,1.2,d,18,0,T("#d8cfb0"),T("#efe6d0"),T("#e8e0c8"));box(c,x+w-1.2,y,1.2,d,18,0,T("#d8cfb0"),T("#efe6d0"),T("#e8e0c8"));fp(c,[P3(x+1.2,y+1.2,0),P3(x+w-1.2,y+1.2,0),P3(x+w-1.2,y+d-1.2,0),P3(x+1.2,y+d-1.2,0)],"#7aa860",.95);dome(c,x+w/2,y+d/2,.9,24,T("#6a8a9a"));wins(c,x,y,w,d,18,2,night);return}
  if(kind==="p:fair"||kind==="p:baths"||kind==="p:housing"){if(kind==="p:fair"){for(let k=0;k<5;k++)box(c,x+k*.6,y+.4,.5,.7,4,0,"#8a6a3a","#a8824a",null),fp(c,[P3(x+k*.6-.05,y+.3,9),P3(x+k*.6+.55,y+.3,9),P3(x+k*.6+.55,y+1.2,6),P3(x+k*.6-.05,y+1.2,6)],T(["#c83a30","#efe6d0","#3a6ac8","#e8c040","#3a8a4a"][k]));return}
   if(kind==="p:baths"){box(c,x,y,w,d,12,0,T("#d8c8a8"),T("#e8d8b8"),null);fp(c,[P3(x+.4,y+.4,12),P3(x+w-.4,y+.4,12),P3(x+w-.4,y+d-.4,12),P3(x+.4,y+d-.4,12)],"#6aa8d0",.9);return}
   for(let k=0;k<3;k++)box(c,x+k,y+.2,.9,d-.4,32,0,T("#a89880"),T("#c8b8a0"),T("#d8c8b0"));return}
  if(kind==="p:water"){for(const [a,b] of[[0,0],[.7,0],[0,.7],[.7,.7]])ln(c,[P3(x+a,y+b,0),P3(x+.35,y+.35,20)],"#555",1.4);cyl(c,x+.35,y+.35,.5,20,14,T("#8a8a90"),T("#6aa8d0"));cone(c,x+.35,y+.35,.5,34,8,T("#6a4a3a"));return}
  if(kind==="p:barracks"){box(c,x,y,w,1.2,12,0,T("#a89878"),T("#c8b88a"),null);gable(c,x,y,w,1.2,12,5,"x",T("#6a4a3a"),T("#7a5a4a"),T("#a89878"),T("#c8b88a"));fp(c,[P3(x,y+1.4,0),P3(x+w,y+1.4,0),P3(x+w,y+d,0),P3(x,y+d,0)],"#c8b88a",.6,false);const [fx,fy]=P3(x+.3,y+1.5,0);flag(c,fx,fy,nat);return}
  if(kind==="p:fort"){for(let k=0;k<w;k++){box(c,x+k,y,1,.5,10,0,"#7a7a74","#9a9a94","#a8a8a2");box(c,x+k,y+d-.5,1,.5,10,0,"#7a7a74","#9a9a94","#a8a8a2")}for(let k=0;k<d;k++){box(c,x,y+k,.5,1,10,0,"#7a7a74","#9a9a94","#a8a8a2");box(c,x+w-.5,y+k,.5,1,10,0,"#7a7a74","#9a9a94","#a8a8a2")}[[0,0],[w-1,0],[0,d-1],[w-1,d-1]].forEach(([a,b])=>cyl(c,x+a+.5,y+b+.5,.55,0,16,"#8a8a84","#aaa"));return}
  if(kind==="p:prison"){box(c,x,y,w,d,12,0,T("#6a6a70"),T("#8a8a90"),T("#7a7a80"));[[0,0],[w-.6,0],[0,d-.6],[w-.6,d-.6]].forEach(([a,b])=>{box(c,x+a,y+b,.6,.6,22,0,T("#5a5a60"),T("#7a7a80"),T("#8a8a90"))});return}
  if(kind==="wh"||kind==="hq"){box(c,x,y,w,d,kind==="hq"?18:12,0,T(kind==="hq"?"#a8946a":"#6a4a2a"),T(kind==="hq"?"#c9b890":"#8a6a44"),null);gable(c,x,y,w,d,kind==="hq"?18:12,6,"x",T("#5a3a2a"),T("#6a4a3a"),T(kind==="hq"?"#a8946a":"#6a4a2a"),T(kind==="hq"?"#c9b890":"#8a6a44"));if(kind==="hq"){const [fx,fy]=P3(x+w/2,y+d/2,24);flag(c,fx,fy,"YOU")}wins(c,x,y,w,d,kind==="hq"?18:12,kind==="hq"?2:1,night);return}
  if(kind==="p:harbor"){box(c,x,y,w,d,6,0,T("#8a8a86"),T("#a8a8a2"),T("#b0b0aa"));const [px,py]=P3(x+w-.4,y+.4,0);ln(c,[[px,py],[px,py-34]],"#555",2.6);ln(c,[[px,py-34],[px-26,py-20]],"#555",2);ln(c,[[px-26,py-20],[px-26,py-8]],"#333",1);return}
  box(c,x,y,w,d,10,0,T("#c9b890"),T("#d8c8a0"),T("#e0d4b0"))}
 function decor(c,P,i,o){const pal=PAL,pi=PIDX(),yr=dateOf(S.day).y,R=mulberry(77+i);
  const v=c.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,W*.62);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,pal.vig);c.fillStyle=v;c.fillRect(0,0,W,H);
  if(pal.paper){for(let k=0;k<1400;k++){c.fillStyle="rgba(110,80,40,"+(.03+R()*.06)+")";c.fillRect(R()*W,R()*H,1+R()*2,1+R()*2)}for(let k=0;k<8;k++){const g2=c.createRadialGradient(0,0,0,0,0,1);g2.addColorStop(0,"rgba(120,80,30,.10)");g2.addColorStop(1,"rgba(120,80,30,0)");c.save();c.translate(R()*W,R()*H);c.scale(40+R()*80,30+R()*50);c.fillStyle=g2;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()}}
  try{c.textAlign="center";c.fillStyle=pal.ll;c.font="italic 16px Georgia";try{c.letterSpacing="8px"}catch(e){}const rn=(REG[P.r]?REG[P.r].n:"").toUpperCase();c.fillText(rn,W*.5,H-26);
   if(o.coast){c.fillStyle=pal.ls;c.font="italic 14px Georgia";try{c.letterSpacing="4px"}catch(e){}const sn=(SEAN[P.r]||["Море","Sea"])[LANG==="en"?1:0],pos=[W*.5,H-62];c.fillText(sn,pos[0],pos[1])}try{c.letterSpacing="0px"}catch(e){}c.textAlign="left"}catch(e){}
  c.save();c.translate(78,H-88);c.scale(.8,.8);c.strokeStyle=pal.cs;c.fillStyle=pal.cf;c.lineWidth=1.4;c.beginPath();c.arc(0,0,38,0,7);c.stroke();c.beginPath();c.arc(0,0,30,0,7);c.stroke();
  for(let k=0;k<16;k++){const a=k*Math.PI/8,r=k%4==0?46:k%2==0?30:20,w=k%4==0?7:4;c.fillStyle=k%4==0?pal.ca:pal.cb;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a+.25)*w,Math.sin(a+.25)*w);c.lineTo(0,0);c.lineTo(Math.cos(a-.25)*w,Math.sin(a-.25)*w);c.closePath();c.fill()}
  c.fillStyle=pal.ct;c.font="bold 14px Georgia";c.textAlign="center";c.fillText(LANG==="en"?"N":"С",0,-53);c.fillText(LANG==="en"?"S":"Ю",0,66);c.fillText(LANG==="en"?"E":"В",58,5);c.fillText(LANG==="en"?"W":"З",-58,5);c.restore();
  c.strokeStyle=pal.ct;c.fillStyle=pal.ct;c.lineWidth=2;c.beginPath();{const sx=W-190,sy=H-34;c.moveTo(sx,sy);c.lineTo(sx+90,sy);c.moveTo(sx,sy-4);c.lineTo(sx,sy+4);c.moveTo(sx+90,sy-4);c.lineTo(sx+90,sy+4);c.stroke();c.font="11px Georgia";c.textAlign="center";c.fillText(yr>=1850?(LANG==="en"?"200 m":"200 м"):(LANG==="en"?"100 fathoms":"100 саженей"),sx+45,sy-7);c.textAlign="left"}
  const title=o.site?L("Свободный остров","Free island"):P.n,sub=o.site?L("здесь можно основать город","a city can be founded here"):(pal.cart?"Anno Domini "+roman(yr)+" · "+String(o.pop).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" "+L("жит.","inh."):"👥 "+String(o.pop).replace(/\B(?=(\d{3})+(?!\d))/g," ")+(o.cap?"  ★ "+L("столица","capital"):""));
  c.save();c.textAlign="center";const bx=28,by=28,bw=290,bh=54;
  if(pal.cart){c.fillStyle="rgba(235,222,180,.92)";c.strokeStyle="#4a2c12";c.lineWidth=2;c.fillRect(bx,by,bw,bh);c.strokeRect(bx,by,bw,bh);c.lineWidth=.8;c.strokeRect(bx+5,by+5,bw-10,bh-10);c.fillStyle="#4a2c12"}
  else{c.fillStyle=pi===4?"rgba(10,24,40,.78)":"rgba(255,255,255,.72)";c.strokeStyle=pal.cs;c.lineWidth=1.2;c.fillRect(bx,by,bw,bh);c.strokeRect(bx,by,bw,bh);c.fillStyle=pal.ct}
  c.font="italic bold 19px Georgia";c.fillText(title+(o.cap&&pal.cart?"  ★":""),bx+bw/2,by+25);c.font="italic 12px Georgia";c.fillText(sub,bx+bw/2,by+43);c.restore();
  c.strokeStyle=pal.fr[0];c.lineWidth=16;c.strokeRect(0,0,W,H);c.strokeStyle=pal.fr[1];c.lineWidth=2;c.strokeRect(10,10,W-20,H-20);c.strokeStyle=pal.fr[0];c.lineWidth=1;c.strokeRect(14,14,W-28,H-28);[[14,14],[W-14,14],[14,H-14],[W-14,H-14]].forEach(([a,b])=>{c.fillStyle=pal.fr[1];c.beginPath();c.arc(a,b,7,0,7);c.fill();c.strokeStyle=pal.fr[0];c.lineWidth=1.5;c.stroke()})}
 /* пустой остров */
 function paintSite(c,i,nat){const P=PORTS[i],R=mulberry(hash(P.n0||P.n)+5);OX=W/2;OY=Math.max(96,Math.round((H-N*TH)/2));LIT=[];
  const g0=c.createLinearGradient(0,0,0,H);g0.addColorStop(0,PAL.sea[0]);g0.addColorStop(.5,PAL.sea[1]);g0.addColorStop(1,PAL.sea[2]);c.fillStyle=g0;c.fillRect(0,0,W,H);c.strokeStyle=PAL.wave;for(let k=0;k<260;k++){const x=R()*W,y=R()*H;c.beginPath();c.arc(x,y,2+R()*3,Math.PI*1.15,Math.PI*1.85);c.stroke()}
  const trop=Math.abs(P.lat)<24,base=lgAt((75-P.lat)/135);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x-N/2,y-N/2)+Math.sin(x*1.3+y*.9)*1.4;if(d>15)continue;const beach=d>13.2;fp(c,[P3(x,y,0),P3(x+1,y,0),P3(x+1,y+1,0),P3(x,y+1,0)],beach?(trop?"#e8d8a0":"#d8cba0"):T(base),1,false)}
  const items=[];for(let k=0;k<70;k++){const x=N/2+(R()-.5)*22,y=N/2+(R()-.5)*22;if(Math.hypot(x-N/2,y-N/2)>12)continue;items.push([x,y,trop?"palm":Math.abs(P.lat)>52?"pine":"round"])}items.sort((a,b)=>a[0]+a[1]-b[0]-b[1]).forEach(([x,y,k])=>tree(c,x,y,k,.9+R()*.3));
  for(let k=0;k<3;k++){const [px,py]=P3(N/2-1+k,N/2+1,0);fp(c,[[px-10,py],[px,py-18],[px+10,py]],"#d8cfa8");}
  const [fx,fy]=P3(N/2+1,N/2-1,0);flag(c,fx,fy,pNat()||"EN");
  decor(c,P,i,{site:true,coast:false,side:0,pop:0})}
 const CC={};
 function fxKey(i){try{const f=window.__cityFx(i);return[f.tod,f.wx].join("~")}catch(e){return""}}
 window.__cityCanvas=function(i,opt){try{const P=PORTS[i];if(!P)return null;opt=opt||{};const vw=(typeof window!=="undefined"&&window.innerWidth)||1280,vh=(typeof window!=="undefined"&&window.innerHeight)||720;H=700;W=clamp(Math.round(H*vw/vh),900,1500);const dpr=Math.min(2,(typeof window!=="undefined"&&window.devicePixelRatio)||1),sc=opt.scale||(dpr>1.4?2:1),site=P.site&&P.off,nat=opt.nat||(site?(pNat()||"EN"):P.nat),t=dateOf(S.day);
  const key=[sc,W,PIDX(),fxKey(i),i,nat,site?1:0,Math.floor((t.m%12)/3),Math.floor((P.wealth||0)/8),eraOf(t.y),sigOf(i),isCap(i)?1:0,S.mayor?1:0,S.co?1:0,S.port===i?1:0,Object.keys(S.offices||{}).length].join("|");if(CC[key])return CC[key];
  const cv=document.createElement("canvas");cv.width=W*sc;cv.height=H*sc;cv.lw=W;cv.lh=H;HITS=[];cv.hits=HITS;const c=cv.getContext("2d");if(sc!==1)c.scale(sc,sc);if(site)paintSite(c,i,nat);else paintIso(c,i,nat,false);const ks=Object.keys(CC);if(ks.length>5)delete CC[ks[0]];return CC[key]=cv}catch(e){window.__cityErr=e;return null}};
 window.__MAPH=700;
})();

/* ===== ВХОД В ЗДАНИЯ ТОЛЬКО ЧЕРЕЗ КАРТУ ГОРОДА ===== */
(function(){
 const en=()=>typeof LANG!=="undefined"&&LANG==="en",L=(a,b)=>en()?b:a;
 try{const css=document.createElement("style");css.textContent="#wtabs:empty{display:none}#citymap{position:fixed;left:0;top:0;right:0;bottom:0;z-index:30;display:none;background:#cdc49c}#citymap canvas{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain}.cmhud{position:absolute;z-index:2;display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px 10px;background:rgba(30,20,10,.72);border:1px solid #d9b66a;border-radius:8px;color:#f4e8c8;font-size:14px}#toast{z-index:45!important}.cmhud button{min-height:36px;min-width:36px}@media (max-width:700px),(pointer:coarse) and (max-height:520px){.cmhud{font-size:12px;padding:4px 6px;gap:4px}.cmhud button{min-height:42px;min-width:42px;font-size:14px}#whead{font-size:12px;padding:6px 8px}#whead button.go{float:none!important;display:block;width:100%;margin:2px 0 6px!important}#wbody{padding:6px 8px;font-size:13px;-webkit-overflow-scrolling:touch}#wbody button{min-height:38px}#wbody table{font-size:12px}#wbody .srow{display:flex;flex-wrap:wrap;gap:4px}#wfoot{flex-wrap:wrap}#wfoot button{min-height:40px}.dbox{padding:12px!important}}";document.head.appendChild(css)}catch(e){}
 const hallTabs=()=>{const b=(t,l)=>tabBtn(t,l);return b("hall",PORTS[S.port].pirate?"🏴 "+L("Совет капитанов","Captains' council"):"🏛 "+L("Мэрия","City hall"))+(S.gov?b("gov","👑 "+L("Губернатор","Governor")):"")+((S.mayor||S.gov||S.state)?b("hist","📜 "+L("История","History")):"")+(S.state?b("budget","💰 "+L("Бюджет","Budget")):"")+((S.mayor||S.gov||S.state||S.reign)?b("law","⚖ "+L("Законы","Laws")):"")};
 window.__tavRow=function(act){const pax=!PORTS[S.port].inland,b=(t,ic,l)=>`<button class="${act===t?"go":""}" onclick="WIN.tab='${t}';renderWin()">${ic} ${l}</button>`;
  return `<div class="srow">${b("tavern","🍺",L("Таверна","Tavern"))}${pax?b("pax","🧳",L("Пассажиры","Passengers")):""}${b("courier","📮",L("Курьерская почта","Courier mail"))}${b("asn","🗡",L("Ассасины","Assassins"))}${window.__colonyHere&&window.__colonyHere()?`<button onclick="openRebels()">✊ ${L("Повстанцы","Rebels")}</button>`:""}</div>`};
 const offRow=act=>{const b=(t,ic,l)=>`<button class="${act===t?"go":""}" onclick="WIN.tab='${t}';renderWin()">${ic} ${l}</button>`;return `<div class="srow">${b("co","🏢",L("Офис","Office"))}${S.co?b("mgmt","⚙",L("Управление компанией","Company management")):""}${S.offices&&S.offices[S.port]?b("ware","📦",L("Склад","Warehouse")):""}</div>`};
 const TAVG=["pax","courier","asn"],OFFG=["co","mgmt","ware"],HALLG=["hall","gov","hist","budget","law"];
 ["Pax","Asn","Courier"].forEach(n=>{window["open"+n]=function(){if(WIN.open&&!WIN.sea){WIN.tab=n.toLowerCase();renderWin()}}});
 const coParts=()=>{let h="";try{h=tabCo()}catch(e){return["",""]}const parts=h.split(/(?=<h3>)/),loc=[],mg=[];parts.forEach((p,k)=>{if(!p.startsWith("<h3>")){mg.push(p);return}const t=(p.match(/^<h3>([^<]*)/)||[0,""])[1];if(/^[«"]/.test(t)||/офис в|Склад|Караван|Торговая компания|Company|Office in|Caravan/i.test(t))loc.push(p);else mg.push(p)});return[loc.join(""),mg.join("")]};
 /* ---- карта на весь экран ---- */
 let ov=null,lastSrc=null;
 const hud=()=>{const P=PORTS[S.port],ed="calc(10px + var(--sal))",er="calc(10px + var(--sar))",et="calc(8px + var(--sat))",eb="calc(10px + var(--sab))";return `<div class="cmhud" style="left:${ed};top:${et}"><b style="font-size:16px">${P.n}${atWar(P.nat)?" ⚔":""}</b> · 📅 ${dateStr(S.day)} · 💰 <b>${goldTxt()}</b>${S.co?" · 🏢 "+Math.round(S.co.gold):""}${S.debts.some(overdue)?` · <span class="bad">⚠</span>`:""}</div><div class="cmhud" style="right:${er};top:${et}"><button onclick="cmZoom(1.4)">＋</button><button onclick="cmZoom(1/1.4)">－</button><button onclick="cmZoom(0)">⌖</button><button onclick="openSettings()" style="font-size:18px">⚙</button></div><div class="cmhud" style="left:${ed};bottom:${eb}"><button onclick="waitDays(1)">${L("Переждать 1 дн.","Wait 1 day")}</button><button onclick="waitDays(7)">7 ${L("дн.","d")}</button><button onclick="waitDays(30)">30 ${L("дн.","d")}</button></div><div class="cmhud" style="right:${er};bottom:${eb}"><button class="go" onclick="closeWin()">⚓ ${L("Выйти в море","Set sail")}</button></div>`};
 let Z={s:1,x:0,y:0},zInit=false;const vwh=()=>[window.innerWidth||1280,window.innerHeight||720];
 const zClamp=()=>{const [w,h]=vwh();Z.s=Math.max(1,Math.min(4,Z.s));Z.x=Math.min(0,Math.max(w*(1-Z.s),Z.x));Z.y=Math.min(0,Math.max(h*(1-Z.s),Z.y))};
 const zApply=()=>{const cv=document.getElementById("citymapc");if(cv&&cv.style){cv.style.transformOrigin="0 0";cv.style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`}};
 window.cmZoom=function(f,cx,cy){const [w,h]=vwh();if(f===0){Z={s:1,x:0,y:0};if(w<h*.9){Z.s=2.2;Z.x=-(Z.s-1)*w/2;Z.y=-(Z.s-1)*h/2}zClamp();zApply();return}cx=cx==null?w/2:cx;cy=cy==null?h/2:cy;const ns=Math.max(1,Math.min(4,Z.s*f)),r=ns/Z.s;Z.x=cx-(cx-Z.x)*r;Z.y=cy-(cy-Z.y)*r;Z.s=ns;zClamp();zApply()};
 const touch=o=>{const P_=new Map();let last=0,pd=0,moved=false;o.style.touchAction="none";
  o.addEventListener("pointerdown",e=>{P_.set(e.pointerId,[e.clientX,e.clientY]);moved=false;o.__moved=false;if(P_.size===2){const a=[...P_.values()];pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}});
  o.addEventListener("pointermove",e=>{if(!P_.has(e.pointerId))return;const p=P_.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];if(P_.size===1){if(moved||Math.hypot(dx,dy)>8){moved=true;o.__moved=true;P_.set(e.pointerId,[e.clientX,e.clientY]);Z.x+=dx;Z.y+=dy;zClamp();zApply()}}else if(P_.size===2){P_.set(e.pointerId,[e.clientX,e.clientY]);const a=[...P_.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(pd>0){window.cmZoom(d/pd,(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2)}pd=d;moved=true;o.__moved=true}});
  const up=e=>{P_.delete(e.pointerId);pd=0};o.addEventListener("pointerup",up);o.addEventListener("pointercancel",up);
  o.addEventListener("wheel",e=>{e.preventDefault();window.cmZoom(e.deltaY<0?1.2:1/1.2,e.clientX,e.clientY)},{passive:false});
  o.addEventListener("dblclick",()=>window.cmZoom(0))};
 function syncMap(){try{if(!ov){ov=document.createElement("div");ov.id="citymap";document.body.appendChild(ov);touch(ov)}
  const on=WIN.open&&!(WIN.sea&&SAIL)&&WIN.tab==="map"&&!S.over;if(!on){ov.style.display="none";zInit=false;return}
  const src=window.__cityCanvas(WIN.at);if(!src){ov.style.display="none";return}
  ov.style.display="block";ov.style.background=PAL.sea[1];ov.innerHTML=`<canvas id="citymapc" width="${src.width}" height="${src.height}"></canvas>`+hud();lastSrc=src;
  const cv=document.getElementById("citymapc");if(cv&&cv.getContext){cv.getContext("2d").drawImage(src,0,0);
   const pos=ev=>{const rc=cv.getBoundingClientRect(),w=rc.width||src.lw,h=rc.height||src.lh,s=Math.min(w/src.lw,h/src.lh),ox=(w-src.lw*s)/2,oy=(h-src.lh*s)/2;return[(ev.clientX-rc.left-ox)/s,(ev.clientY-rc.top-oy)/s]};
   if(!zInit){zInit=true;window.cmZoom(0)}else zApply();cv.onclick=function(ev){try{if(ov.__moved){ov.__moved=false;return}const p=pos(ev);window.__cityClick(src.hits||[],p[0],p[1])}catch(e){}};
   cv.onmousemove=function(ev){try{const p=pos(ev),h=window.__cityHitAt(src.hits||[],p[0],p[1]);cv.style.cursor=h?"pointer":"default";cv.title=h?h.label:""}catch(e){}}}}catch(e){window.__e61=e}}
 window.__syncMap=syncMap;
 try{let to=null;window.addEventListener("resize",()=>{clearTimeout(to);to=setTimeout(()=>{if(WIN.open&&WIN.tab==="map")renderWin()},250)})}catch(e){}
 const oCW=window.closeWin;if(typeof oCW==="function")window.closeWin=function(){const r=oCW.apply(this,arguments);syncMap();return r};
 const oRW=window.renderWin;window.renderWin=function(){if(S.mayor&&["courier","asn","pax"].includes(WIN.tab))WIN.tab="hall";if(!S.co&&WIN.tab==="mgmt")WIN.tab="co";const r=oRW.apply(this,arguments);
  try{if(WIN.open&&!(WIN.sea&&SAIL)){const body=document.getElementById("wbody"),wt=document.getElementById("wtabs"),hd=document.getElementById("whead");
   if(wt)wt.innerHTML=HALLG.includes(WIN.tab)?hallTabs():"";
   if(WIN.tab==="map"){body.innerHTML="";if(hd)hd.style.display="none"}
   else{if(hd){hd.style.display="";hd.innerHTML=`<button class="go" style="float:right;margin-right:6px" onclick="WIN.tab='map';renderWin()">🚶 ${L("Прогуляться по городу","Walk around the city")}</button>`+hd.innerHTML}
    if(TAVG.includes(WIN.tab)){let c_="";if(WIN.tab==="courier"){try{c_=courierBlock()}catch(e){}c_=c_||`<h3>📮 ${L("Курьерская почта","Courier mail")}</h3><p>${L("Сейчас писем для доставки нет.","No letters to deliver now.")}</p>`}else if(WIN.tab==="pax")c_=tabPax();else c_=tabAsn();body.innerHTML=window.__tavRow(WIN.tab)+c_}
    else if(WIN.tab==="co"||WIN.tab==="mgmt"){const pr=coParts();body.innerHTML=offRow(WIN.tab)+(WIN.tab==="co"?pr[0]:`<h3>⚙ ${L("Управление компанией","Company management")}</h3>`+(pr[1]||`<div class="hint">${L("Пока нечем управлять.","Nothing to manage yet.")}</div>`))}
    else if(WIN.tab==="ware")body.innerHTML=offRow("ware")+body.innerHTML}
   const wf=document.getElementById("wfoot");if(wf&&WIN.tab==="map")wf.innerHTML=""}}catch(e){window.__e60=e}
  syncMap();return r};
})();


/* ============================================== */


/* ===== РАСШИРЕННЫЙ МОДУЛЬ: ДИНАМИЧЕСКИЕ КРИЗИСЫ, МОРСКИЕ ВСТРЕЧИ, КАПЕРСТВО, СКЛАДСКИЕ ПРЕДПРИЯТИЯ И ДИНАСТИЯ ===== */
(function(){
  if(window.__merchantsPathExpansion) return;
  window.__merchantsPathExpansion = true;

  const en = () => typeof LANG !== "undefined" && LANG === "en";
  const L = (ru, e) => en() ? e : ru;
  const notify = (msg, cls) => { try { if(typeof log === "function") log(msg, cls); } catch(e){} };

  // Состояние модуля
  window.EXT_STATE = window.EXT_STATE || {
    crises: {},          // portId -> { goodId, mult, name, daysLeft }
    corsair: {},         // nat -> license expiry day
    factories: {},       // portId -> { type, level, storedGold }
    dynasty: { gen: 1, age: 25, birthday: 1 },
    lastCrisisDay: 0
  };

  // 1. ДИНАМИЧЕСКИЕ КРИЗИСЫ И ДЕФИЦИТЫ
  const CRISIS_TYPES = [
    { n: "Голод и неурожай", en: "Famine & Crop Failure", good: 0, mult: 2.8, desc: "Острая нехватка продовольствия! Цены взлетели." },
    { n: "Эпидемия лихорадки", en: "Fever Outbreak", good: 1, mult: 2.6, desc: "Городу требуются медикаменты и чистый алкоголь." },
    { n: "Строительный бум", en: "Construction Boom", good: 2, mult: 2.4, desc: "Строители скупают древесину и камень по тройной цене." },
    { n: "Военная тревога", en: "War Mobilization", good: 3, mult: 2.7, desc: "Гарнизон спешно закупает железо, оружие и порох." },
    { n: "Празднество знати", en: "Royal Fair", good: 4, mult: 2.5, desc: "Дворяне платят золотом за любые предметы роскоши и шелка." }
  ];

  function tickCrises() {
    const s = window.EXT_STATE;
    // Уменьшаем дни существующих кризисов
    for(const pId in s.crises) {
      s.crises[pId].daysLeft--;
      if(s.crises[pId].daysLeft <= 0) {
        const pName = (typeof PORTS !== "undefined" && PORTS[pId]) ? PORTS[pId].n : "Порт";
        notify(`📢 ${L("Кризис в порту " + pName + " завершился.", "Crisis in " + pName + " has ended.")}`, "info");
        delete s.crises[pId];
      }
    }
    // Генерация нового кризиса каждые 30-50 дней
    if(typeof S !== "undefined" && S && S.day && (S.day - s.lastCrisisDay > 35 + Math.floor(Math.random()*20))) {
      s.lastCrisisDay = S.day;
      if(typeof PORTS !== "undefined" && PORTS.length > 0 && typeof GOODS !== "undefined" && GOODS.length > 0) {
        const pId = Math.floor(Math.random() * PORTS.length);
        const cr = CRISIS_TYPES[Math.floor(Math.random() * CRISIS_TYPES.length)];
        const targetGood = Math.min(cr.good, GOODS.length - 1);
        s.crises[pId] = {
          goodId: targetGood,
          mult: cr.mult,
          name: L(cr.n, cr.en),
          desc: cr.desc,
          daysLeft: 45 + Math.floor(Math.random() * 30)
        };
        const pName = PORTS[pId].n;
        const gName = GOODS[targetGood][0];
        notify(`⚡ <b>${L("Срочное донесение", "Urgent News")}:</b> ${pName} охвачен событием «${L(cr.n, cr.en)}»! Спрос на «${gName}» вырос в ${cr.mult}x на ${s.crises[pId].daysLeft} дн.!`, "good");
      }
    }
  }

  // Перехват расчета цен priceOf
  const origPriceOf = window.priceOf;
  if(typeof origPriceOf === "function") {
    window.priceOf = function(i, j) {
      let p = origPriceOf.apply(this, arguments);
      const cr = window.EXT_STATE.crises[i];
      if(cr && cr.goodId === j) {
        p = Math.round(p * cr.mult);
      }
      return p;
    };
  }

  // 2. СЛУЧАЙНЫЕ МОРСКИЕ ВСТРЕЧИ В ПЛАВАНИИ
  function checkSeaEncounter() {
    if(typeof SAIL === "undefined" || !SAIL) return;
    if(Math.random() < 0.025) { // 2.5% шанс в день плавания
      const roll = Math.random();
      if(roll < 0.35) {
        // Спасение купцов с тонущего судна
        const goldFound = 80 + Math.floor(Math.random() * 220);
        if(typeof S !== "undefined" && S) {
          S.gold = (S.gold || 0) + goldFound;
          notify(`🌊 <b>${L("Спасение на водах", "Rescue at Sea")}:</b> Вы подобрали шлюпку с купцами из затонувшего брига. В знак благодарности они передали вам ${goldFound} золота!`, "good");
        }
      } else if(roll < 0.70) {
        // Попутный торговый пассат
        if(SAIL.d && SAIL.r && SAIL.r.len) {
          const boost = Math.min(SAIL.r.len * 0.2, 50);
          SAIL.d = Math.min(SAIL.r.len, SAIL.d + boost);
          notify(`💨 <b>${L("Попутный пассат", "Favorable Trade Winds")}:</b> Свежий ветер наполнил паруса! Корабль преодолел часть пути с опережением графика.`, "good");
        }
      } else {
        // Морские бродяги / каперы
        notify(`🔭 <b>${L("Встречный корабль", "Vessel Sighted")}:</b> На горизонте замечен вооруженный шлюп. Вы подняли флаги и мирно разошлись контркурсами.`, "info");
      }
    }
  }

  // 3. МАНУФАКТУРЫ И ПРЕДПРИЯТИЯ НА СКЛАДЕ
  function tickFactories() {
    const s = window.EXT_STATE;
    if(typeof S === "undefined" || !S || !S.offices) return;
    for(const pId in S.offices) {
      const f = s.factories[pId];
      if(f && f.level > 0) {
        const income = f.level * 3; // 3-9 золота в день
        f.storedGold = (f.storedGold || 0) + income;
      }
    }
  }

  // Сбор прибыли с мануфактуры
  window.collectFactoryGold = function(pId) {
    const f = window.EXT_STATE.factories[pId];
    if(!f || !f.storedGold) return;
    const g = f.storedGold;
    f.storedGold = 0;
    S.gold = (S.gold || 0) + g;
    notify(`💰 ${L("Вы забрали прибыль мануфактуры: ", "Collected factory profits: ")}${g} золота.`, "good");
    if(typeof renderWin === "function") renderWin();
  };

  // Постройка / улучшение мануфактуры
  window.upgradeFactory = function(pId) {
    const f = window.EXT_STATE.factories[pId] || { level: 0, storedGold: 0 };
    const cost = (f.level + 1) * 800;
    if((S.gold || 0) < cost) {
      notify(`⚠ ${L("Не хватает золота для расширения мануфактуры (требуется " + cost + ").", "Not enough gold to upgrade factory.")}`, "bad");
      return;
    }
    S.gold -= cost;
    f.level++;
    window.EXT_STATE.factories[pId] = f;
    notify(`🏭 ${L("Мануфактура в этом порту улучшена до уровня " + f.level + "!", "Factory upgraded to level " + f.level + "!")}`, "good");
    if(typeof renderWin === "function") renderWin();
  };

  // 4. КАПЕРСКИЙ ПАТЕНТ
  window.buyCorsairPatent = function(nat) {
    const cost = 1200;
    if((S.gold || 0) < cost) {
      notify(`⚠ ${L("Не хватает золота на патент капера (1200 зол.).", "Not enough gold for Letter of Marque (1200 gold).")}`, "bad");
      return;
    }
    S.gold -= cost;
    window.EXT_STATE.corsair[nat] = S.day + 180; // Патент на 180 дней
    notify(`📜 <b>${L("Патент капера получен!", "Letter of Marque issued!")}</b> Вы уполномочены вести призовые операции под защитой державы ${nat} на 180 дней!`, "good");
    if(typeof renderWin === "function") renderWin();
  };

  // 5. ДИНАСТИЯ И СМЕНА ПОКОЛЕНИЙ
  function tickDynasty() {
    const dyn = window.EXT_STATE.dynasty;
    if(typeof S === "undefined" || !S || !S.day) return;
    const yearsPassed = Math.floor(S.day / 365);
    dyn.age = 25 + yearsPassed;
  }

  window.passToHeir = function() {
    const dyn = window.EXT_STATE.dynasty;
    if(dyn.age < 50) {
      notify(`⚠ ${L("Глава дома ещё полон сил (возраст: " + dyn.age + " лет). Передача дел возможна после 50 лет.", "The merchant is still young (age: " + dyn.age + "). Succession is available after age 50.")}`, "info");
      return;
    }
    dyn.gen++;
    dyn.age = 22;
    notify(`👑 <b>${L("Смена поколений!", "Dynastic Succession!")}</b> Полномочия торгового дома перешли к наследнику (${dyn.gen}-е поколение династии)! Все корабли, склады и привилегии сохранены.`, "good");
    if(typeof renderWin === "function") renderWin();
  };

  // ПЕРЕХВАТ ЦИКЛА ДНЯ dayTick
  const origDayTick = window.dayTick;
  if(typeof origDayTick === "function") {
    window.dayTick = function() {
      const res = origDayTick.apply(this, arguments);
      try {
        tickCrises();
        tickFactories();
        tickDynasty();
        checkSeaEncounter();
      } catch(e){}
      return res;
    };
  }

  // ИНЪЕКЦИЯ В ИНТЕРФЕЙС СКЛАДА tabWare И МЭРИИ tabHall
  const origTabWare = window.tabWare;
  if(typeof origTabWare === "function") {
    window.tabWare = function() {
      let html = origTabWare.apply(this, arguments);
      try {
        const P = S.port;
        if(S.offices && S.offices[P]) {
          const f = window.EXT_STATE.factories[P] || { level: 0, storedGold: 0 };
          const upCost = (f.level + 1) * 800;
          html += `<div style="margin-top:14px;padding:10px;background:rgba(255,255,255,0.06);border-radius:8px;border:1px solid rgba(212,175,55,0.3)">
            <h4 style="margin:0 0 6px 0">🏭 ${L("Мануфактура при складе", "Warehouse Manufactory")} (Ур. ${f.level})</h4>
            <p style="margin:0 0 6px 0;font-size:13px">${f.level > 0 ? L("Ежедневный доход: " + (f.level*3) + " золота. Накоплено: <b>" + f.storedGold + "</b> зол.", "Daily revenue: " + (f.level*3) + " gold. Accumulated: <b>" + f.storedGold + "</b> gold.") : L("Мануфактура производит товары и приносит стабильную прибыль.", "Manufactory generates daily passive income.")}</p>
            ${f.storedGold > 0 ? `<button onclick="collectFactoryGold(${P})" class="go" style="margin-right:6px">💰 ${L("Забрать " + f.storedGold + " золота", "Collect " + f.storedGold + " gold")}</button>` : ""}
            <button onclick="upgradeFactory(${P})">⬆ ${L(f.level > 0 ? "Улучшить (" + upCost + " зол.)" : "Построить мануфактуру (" + upCost + " зол.)", f.level > 0 ? "Upgrade (" + upCost + "g)" : "Build manufactory (" + upCost + "g)")}</button>
          </div>`;
        }
      } catch(e){}
      return html;
    };
  }

  // Инъекция в зал мэрии для династии и патента капера
  const origTabHall = window.tabHall;
  if(typeof origTabHall === "function") {
    window.tabHall = function() {
      let html = origTabHall.apply(this, arguments);
      try {
        const P = S.port;
        const nat = (typeof PORTS !== "undefined" && PORTS[P]) ? PORTS[P].nat : "";
        const dyn = window.EXT_STATE.dynasty;
        const cors = window.EXT_STATE.corsair[nat];
        const corsActive = cors && cors > S.day;

        html += `<div style="margin-top:14px;padding:12px;background:rgba(0,0,0,0.25);border-radius:8px;border:1px solid rgba(100,180,255,0.3)">
          <h4 style="margin:0 0 8px 0">👑 ${L("Династия и государственные патенты", "Dynasty & Letters of Marque")}</h4>
          <p style="margin:0 0 6px 0;font-size:13px">Глава дома: <b>${dyn.gen}-е поколение</b> · Возраст: <b>${dyn.age} лет</b></p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
            <button onclick="passToHeir()" ${dyn.age < 50 ? 'style="opacity:0.6"' : 'class="go"'}>📜 ${L("Передать дела наследнику", "Pass estate to heir")}</button>
            ${corsActive ? `<span style="color:#8f8;align-self:center;font-size:13px">⚔ ${L("Патент капера активен ещё " + (cors - S.day) + " дн.", "Letter of Marque active for " + (cors - S.day) + " days")}</span>` : `<button onclick="buyCorsairPatent('${nat}')">⚔ ${L("Купить патент капера (1200 зол.)", "Buy Letter of Marque (1200g)")}</button>`}
          </div>
        </div>`;
      } catch(e){}
      return html;
    };
  }

  // Индикатор активных кризисов на рынке
  const origTabMarket = window.tabMarket;
  if(typeof origTabMarket === "function") {
    window.tabMarket = function() {
      let html = origTabMarket.apply(this, arguments);
      try {
        const P = S.port;
        const cr = window.EXT_STATE.crises[P];
        if(cr) {
          const banner = `<div style="margin-bottom:10px;padding:8px 12px;background:rgba(220,50,50,0.25);border:1px solid #e44;border-radius:6px;color:#fff">
            <b>⚡ ${L("В ГОРОДЕ КРИЗИС: ", "CITY CRISIS: ")} ${cr.name}!</b> ${cr.desc} Спрос на товар повышен в ${cr.mult}x (осталось ${cr.daysLeft} дн.)!
          </div>`;
          html = banner + html;
        }
      } catch(e){}
      return html;
    };
  }

})();


/* ============================================== */


/* Хук для рисованного кинематографического пост-процессинга карты */
(function(){
  if(window.__cinemaGraphicsInjected) return;
  window.__cinemaGraphicsInjected = true;

  // Добавление акварельных волн-завитков в цикле отрисовки
  const origDrawScene = window.drawScene;
  if(typeof origDrawScene === "function") {
    window.drawScene = function(now) {
      const r = origDrawScene.apply(this, arguments);
      try {
        const cv = document.getElementById("map");
        if(!cv) return r;
        const c = cv.getContext("2d");
        if(!c || typeof V === "undefined" || !V) return r;

        // Рисование декоративной розы ветров и легких акварельных волн в экранных координатах
        const w = cv.width, h = cv.height;
        c.save();
        c.setTransform(1, 0, 0, 1, 0, 0);

        // Рисованные белые гребешки волн (детский сказочный стиль)
        const t = (now || performance.now()) * 0.001;
        c.strokeStyle = "rgba(255, 250, 235, 0.12)";
        c.lineWidth = 1.5;
        const stepX = 140, stepY = 110;
        for(let x = 40; x < w; x += stepX) {
          for(let y = 50; y < h; y += stepY) {
            const ox = Math.sin(t + y * 0.05) * 8;
            const oy = Math.cos(t + x * 0.04) * 4;
            c.beginPath();
            c.arc(x + ox, y + oy, 12, Math.PI * 1.15, Math.PI * 1.85);
            c.stroke();
          }
        }

        // Кинематографическая рамка каше (2.35:1 анаморфотный дух) на широких экранах
        if(w / h > 1.85) {
          c.fillStyle = "rgba(12, 7, 3, 0.18)";
          const barH = Math.round(h * 0.035);
          c.fillRect(0, 0, w, barH);
          c.fillRect(0, h - barH, w, barH);
        }

        c.restore();
      } catch(e){}
      return r;
    };
  }
})();


/* ============================================== */


/* ===== РАСШИРЕННАЯ МОРСКАЯ МУЗЫКА И ЗВУКИ (WEB AUDIO API) ===== */
(function(){
  if(window.__maritimeAudioInjected) return;
  window.__maritimeAudioInjected = true;

  // Мелодический синтезатор старинной лютни / шарманки
  let musicTimer = null;
  let isPlayingMusic = false;

  // Ноты пентатоники и старинных морских баллад (D Dorian / A Aeolian)
  const SCALE = [220.0, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.0, 523.25];
  const SHANTY_MELODIES = [
    [0, 2, 3, 4, 3, 2, 0, 3, 4, 6, 5, 4, 3, 2, 0],
    [3, 3, 4, 5, 4, 3, 2, 0, 2, 3, 4, 3, 2, 0],
    [4, 6, 7, 6, 4, 3, 4, 5, 4, 3, 2, 0, 2, 3]
  ];

  function playLutePluck(freq, time, dur, gainVal) {
    try {
      if(!SND || !SND.ctx) return;
      const ctx = SND.ctx;
      if(ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Натуральный теплый тон струны
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, time);
      filter.frequency.exponentialRampToValueAtTime(300, time + dur);

      const g = gainVal || 0.08;
      gain.gain.setValueAtTime(g, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(SND.master || ctx.destination);

      osc.start(time);
      osc.stop(time + dur);
    } catch(e){}
  }

  function startMaritimeMusic() {
    if(isPlayingMusic || !SND || !SND.ctx) return;
    isPlayingMusic = true;

    let melodyIdx = 0;
    let noteIdx = 0;

    function step() {
      if(!isPlayingMusic || !SND || !SND.ctx) return;
      try {
        // Играем фоновую музыку при плавании или нахождении в таверне/рынке
        if(typeof SAIL !== "undefined" && SAIL || (typeof WIN !== "undefined" && WIN.open && (WIN.tab === "tavern" || WIN.tab === "market" || WIN.tab === "hall"))) {
          const melody = SHANTY_MELODIES[melodyIdx];
          const note = SCALE[melody[noteIdx] % SCALE.length];
          const now = SND.ctx.currentTime;

          playLutePluck(note, now, 0.8, 0.05);
          // Аккомпанирующий глубокий бас на каждую 4-ю ноту
          if(noteIdx % 4 === 0) {
            playLutePluck(SCALE[melody[0]] * 0.5, now, 1.4, 0.07);
          }

          noteIdx++;
          if(noteIdx >= melody.length) {
            noteIdx = 0;
            melodyIdx = (melodyIdx + 1) % SHANTY_MELODIES.length;
          }
        }
      } catch(e){}
      musicTimer = setTimeout(step, 450 + Math.random() * 80);
    }
    step();
  }

  // Расширенные спецэффекты для новых игровых систем
  window.sfxExt = {
    // Звук кризиса / тревожного набата
    crisisAlarm() {
      try {
        if(!SND || !SND.ctx) return;
        const now = SND.ctx.currentTime;
        playLutePluck(180, now, 0.6, 0.15);
        playLutePluck(185, now + 0.12, 0.6, 0.15);
      } catch(e){}
    },
    // Золотой звон сбора прибыли мануфактуры
    harvestCoins() {
      try {
        if(!SND || !SND.ctx) return;
        if(typeof sfx !== "undefined" && sfx.coin) {
          sfx.coin();
          setTimeout(() => sfx.coin(), 120);
          setTimeout(() => sfx.coin(), 240);
        }
      } catch(e){}
    },
    // Торжественные фанфары наследования династии
    successionChime() {
      try {
        if(!SND || !SND.ctx) return;
        const now = SND.ctx.currentTime;
        [293.66, 369.99, 440.0, 587.33].forEach((f, i) => {
          playLutePluck(f, now + i * 0.18, 0.9, 0.12);
        });
      } catch(e){}
    }
  };

  // Перехват сбора мануфактуры и наследника для озвучки
  const origCollect = window.collectFactoryGold;
  if(typeof origCollect === "function") {
    window.collectFactoryGold = function() {
      if(window.sfxExt) window.sfxExt.harvestCoins();
      return origCollect.apply(this, arguments);
    };
  }

  const origHeir = window.passToHeir;
  if(typeof origHeir === "function") {
    window.passToHeir = function() {
      if(window.sfxExt) window.sfxExt.successionChime();
      return origHeir.apply(this, arguments);
    };
  }

  // Старт музыки при первом взаимодействии пользователя с игрой
  document.addEventListener("click", function launchAudioOnGesture(){
    if(typeof audioInit === "function") audioInit();
    setTimeout(startMaritimeMusic, 1000);
    document.removeEventListener("click", launchAudioOnGesture);
  }, { once: true });

})();


/* ============================================== */


/* ===== ПРОКАЧИВАЕМЫЕ ШПИОНЫ, ПРОКАЧИВАЕМЫЕ БОТЫ И УМНЫЙ ИИ УПРАВЛЯЮЩИХ СКЛАДАМИ ===== */
(function(){
  if(window.__aiSpiesBotsInjected) return;
  window.__aiSpiesBotsInjected = true;

  const en = () => typeof LANG !== "undefined" && LANG === "en";
  const L = (ru, e) => en() ? e : ru;
  const notify = (msg, cls) => { try { if(typeof log === "function") log(msg, cls); } catch(e){} };

  // Глобальное состояние новых механик
  window.SPY_NETWORK = window.SPY_NETWORK || {
    agents: [
      { id: 1, name: "Тень", rank: 1, exp: 0, mission: null, port: null, spec: "Разведка цен" },
      { id: 2, name: "Сокол", rank: 1, exp: 0, mission: null, port: null, spec: "Саботаж" }
    ]
  };

  // 1. СИСТЕМА ШПИОНОВ И ИХ ПРОКАЧКА
  const SPY_RANKS = [
    { title: "Осведомитель", en: "Informant", needExp: 100, bonus: 1.0 },
    { title: "Агент сети", en: "Network Agent", needExp: 250, bonus: 1.25 },
    { title: "Мастер шпионажа", en: "Master of Spies", needExp: 500, bonus: 1.5 },
    { title: "Грандмастер теней", en: "Grandmaster", needExp: 1000, bonus: 2.0 }
  ];

  window.trainSpy = function(id) {
    const spy = window.SPY_NETWORK.agents.find(a => a.id === id);
    if(!spy) return;
    const cost = spy.rank * 400;
    if((S.gold || 0) < cost) {
      notify(`⚠ ${L("Не хватает золота на обучение шпиона (требуется " + cost + " зол.).", "Not enough gold to train spy.")}`, "bad");
      return;
    }
    S.gold -= cost;
    spy.exp += 60;
    notify(`🗡 <b>${spy.name}</b>: ${L("пройдено спецобучение (+60 опыта за " + cost + " зол.).", "completed secret training (+60 XP).")}`, "good");
    checkSpyLevelUp(spy);
    if(typeof renderWin === "function") renderWin();
  };

  function checkSpyLevelUp(spy) {
    const nextRank = SPY_RANKS[spy.rank - 1];
    if(nextRank && spy.exp >= nextRank.needExp && spy.rank < SPY_RANKS.length) {
      spy.rank++;
      spy.exp -= nextRank.needExp;
      notify(`🌟 <b>${L("ПОВЫШЕНИЕ ШПИОНА!", "SPY LEVEL UP!")}</b> ${spy.name} получил звание «${L(SPY_RANKS[spy.rank-1].title, SPY_RANKS[spy.rank-1].en)}»! Эффективность выросла!`, "good");
      if(typeof sfxExt !== "undefined") sfxExt.successionChime();
    }
  }

  // Назначение миссии шпиону
  window.assignSpy = function(id, portId) {
    const spy = window.SPY_NETWORK.agents.find(a => a.id === id);
    if(!spy) return;
    spy.port = portId;
    spy.mission = "surveillance";
    const pName = PORTS[portId] ? PORTS[portId].n : "Порт";
    notify(`🕵 <b>${spy.name}</b> ${L("направлен в " + pName + " для сбора инсайдов о ценах и кризисах.", "dispatched to " + pName + " for intelligence.")}`, "info");
    if(typeof renderWin === "function") renderWin();
  };

  // Тик шпионской сети
  function spyTick() {
    window.SPY_NETWORK.agents.forEach(spy => {
      if(spy.mission && spy.port != null) {
        spy.exp += 2;
        checkSpyLevelUp(spy);
        // Шанс раскрыть прибыльный торговый инсайд
        if(Math.random() < 0.08 * (spy.rank || 1)) {
          const p = PORTS[spy.port];
          if(p) {
            notify(`📜 <b>${L("Шпионское донесение", "Spy Report")} [${spy.name}]:</b> В ${p.n} замечены выгодные спекулятивные сделки!`, "info");
          }
        }
      }
    });
  }

  // 2. ПРОКАЧИВАЕМЫЕ БОТЫ (NPC)
  function trainNPCBots() {
    if(typeof NPC === "undefined" || !NPC) return;
    NPC.forEach(n => {
      n.xp = (n.xp || 0) + 1;
      n.lvl = n.lvl || 1;
      // При накоплении опыта бот повышает ранг
      if(n.xp >= n.lvl * 200 && n.lvl < 5) {
        n.lvl++;
        n.xp = 0;
        n.v *= 1.08; // Корабль бота быстрее на 8%
        if(n.def) {
          n.def.hull = Math.round((n.def.hull || 100) * 1.1);
          n.def.guns = (n.def.guns || 2) + 1;
        }
      }
    });
  }

  // 3. УМНЫЙ ИИ ДЛЯ УПРАВЛЯЮЩИХ СКЛАДОВ (Auto-Trader AI)
  function managerAiTick() {
    if(typeof S === "undefined" || !S || !S.offices || !S.managers) return;
    for(const pId in S.offices) {
      const P = +pId;
      const o = S.offices[P];
      if(!o || o.mgr == null) continue;
      const m = S.managers.find(x => x.id === o.mgr);
      if(!m) continue;

      // Прокачка управляющего от совершенных операций
      m.exp = (m.exp || 0) + 1;
      if(m.exp >= (m.skill || 1) * 150 && m.skill < 5) {
        m.skill++;
        m.exp = 0;
        notify(`📈 <b>${m.name}</b> ${L("повысил навык управления до " + m.skill + " ★!", "increased management skill to " + m.skill + " ★!")}`, "good");
      }

      // ИИ-анализ рынка: если товар дешев (цена ниже 75% базы), ИИ закупает на склад
      if(typeof GOODS !== "undefined" && typeof priceOf === "function" && typeof S.gold === "number" && S.gold > 500) {
        for(let j = 0; j < GOODS.length; j++) {
          const basePrice = GOODS[j][1];
          const curPrice = priceOf(P, j);
          // Покупка на склад при низкой цене
          if(curPrice <= basePrice * 0.75) {
            const stockItem = o.stock[j] || { q: 0, cost: curPrice, target: Math.round(basePrice * 1.25) };
            if(stockItem.q < 30 + m.skill * 15 && S.gold >= curPrice * 3) {
              const buyCount = Math.min(3 + m.skill, Math.floor(S.gold / curPrice));
              if(buyCount > 0) {
                S.gold -= buyCount * curPrice;
                stockItem.cost = Math.round((stockItem.cost * stockItem.q + curPrice * buyCount) / (stockItem.q + buyCount));
                stockItem.q += buyCount;
                stockItem.target = Math.round(basePrice * 1.3);
                o.stock[j] = stockItem;
                if(Math.random() < 0.25) {
                  notify(`🤖 <b>ИИ-управляющий ${m.name}:</b> выгодно закупил ${buyCount} ед. «${GOODS[j][0]}» по низкой цене ${curPrice} в ${PORTS[P].n}.`, "co");
                }
                break;
              }
            }
          }
        }
      }
    }
  }

  // Подключение к главному циклу dayTick
  const prevDayTick = window.dayTick;
  if(typeof prevDayTick === "function") {
    window.dayTick = function() {
      const res = prevDayTick.apply(this, arguments);
      try {
        spyTick();
        trainNPCBots();
        managerAiTick();
      } catch(e){}
      return res;
    };
  }

  // Интеграция интерфейса шпионов в Ассасины / Ратушу
  const prevTabAsn = window.tabAsn;
  if(typeof prevTabAsn === "function") {
    window.tabAsn = function() {
      let html = prevTabAsn.apply(this, arguments);
      try {
        const net = window.SPY_NETWORK.agents;
        let spyHtml = `<div style="margin-top:16px;padding:12px;background:rgba(20,15,10,0.4);border:1px solid #c8a86b;border-radius:10px">
          <h4 style="margin:0 0 8px 0">🕵 ${L("Тайная агентурная сеть (Прокачка шпионов)", "Secret Spy Network (Leveling)")}</h4>
          <p style="font-size:12px;margin:0 0 10px 0">${L("Шпионы собирают коммерческие инсайды, предупреждают о кризисах и повышают свой ранг на миссиях.", "Spies gather market intelligence, warn of crises, and gain XP on missions.")}</p>
          <table style="width:100%;font-size:12px">
            <tr><th>Агент</th><th>Ранг</th><th>Опыт</th><th>Текущий порт</th><th>Действия</th></tr>`;
        net.forEach(a => {
          const rInfo = SPY_RANKS[a.rank - 1] || SPY_RANKS[0];
          const pName = a.port != null && PORTS[a.port] ? PORTS[a.port].n : L("В резерве", "Standby");
          spyHtml += `<tr>
            <td><b>${a.name}</b> (${a.spec})</td>
            <td>${L(rInfo.title, rInfo.en)} (Ур. ${a.rank})</td>
            <td>${a.exp}/${rInfo.needExp} XP</td>
            <td>${pName}</td>
            <td>
              <button onclick="trainSpy(${a.id})" style="padding:2px 6px;font-size:11px">⬆ ${L("Обучить (" + (a.rank*400) + " зол.)", "Train (" + (a.rank*400) + "g)")}</button>
              <button onclick="assignSpy(${a.id}, S.port)" style="padding:2px 6px;font-size:11px">📍 ${L("Назначить сюда", "Assign here")}</button>
            </td>
          </tr>`;
        });
        spyHtml += `</table></div>`;
        html = spyHtml + html;
      } catch(e){}
      return html;
    };
  }

})();


/* ============================================== */


/* ===== ЕДИНЫЙ ЦЕНТР УПРАВЛЕНИЯ ВСЕМИ СКЛАДАМИ ИЗ ОДНОГО ОФИСА ===== */
(function(){
  if(window.__centralWareHubInjected) return;
  window.__centralWareHubInjected = true;

  const en = () => typeof LANG !== "undefined" && LANG === "en";
  const L = (ru, e) => en() ? e : ru;
  const notify = (msg, cls) => { try { if(typeof log === "function") log(msg, cls); } catch(e){} };

  // Глобальные режимы складов: "auto" (ИИ сам решает), "sell_all" (максимальный сброс), "hoard" (накопление)
  window.WARE_POLICY = window.WARE_POLICY || {};

  window.setWarehousePolicy = function(pId, policy) {
    window.WARE_POLICY[pId] = policy;
    const pName = PORTS[pId] ? PORTS[pId].n : "Склад";
    notify(`⚙ <b>${pName}:</b> ${L("установлен приказ «" + policy + "»", "policy updated to «" + policy + "»")}`, "info");
    if(typeof renderWin === "function") renderWin();
  };

  // Собрать прибыль со ВСЕХ мануфактур компании в один клик
  window.collectAllFactories = function() {
    let total = 0;
    const s = window.EXT_STATE;
    if(s && s.factories) {
      for(const pId in s.factories) {
        const f = s.factories[pId];
        if(f && f.storedGold > 0) {
          total += f.storedGold;
          f.storedGold = 0;
        }
      }
    }
    if(total > 0) {
      S.gold = (S.gold || 0) + total;
      notify(`💰 <b>${L("Единый сбор доходов:", "Central Revenue Collection:")}</b> ${L("со всех складов и мануфактур получено ", "collected from all warehouses ")}<b>${total}</b> золота!`, "good");
      if(typeof sfxExt !== "undefined") sfxExt.harvestCoins();
    } else {
      notify(`ℹ ${L("На мануфактурах пока нет несобранного золота.", "No pending revenue in warehouses.")}`, "info");
    }
    if(typeof renderWin === "function") renderWin();
  };

  // Продать излишки со ВСЕХ складов компании оптом
  window.liquidateAllStocks = function() {
    if(!S.offices) return;
    let totalEarned = 0;
    for(const pId in S.offices) {
      const P = +pId;
      const o = S.offices[pId];
      if(!o || !o.stock) continue;
      o.stock.forEach((st, j) => {
        if(st.q > 0) {
          const curP = typeof priceOf === "function" ? priceOf(P, j) : 10;
          const revenue = Math.round(st.q * curP * 0.92);
          totalEarned += revenue;
          st.q = 0;
          st.target = 0;
        }
      });
    }
    if(totalEarned > 0) {
      if(S.co) S.co.gold = (S.co.gold || 0) + totalEarned;
      else S.gold = (S.gold || 0) + totalEarned;
      notify(`📦 <b>${L("Глобальная распродажа:", "Central Liquidation:")}</b> ${L("все склады освобождены, выручено ", "all stock cleared, gained ")}<b>${totalEarned}</b> зол.!`, "good");
      if(typeof sfxExt !== "undefined") sfxExt.harvestCoins();
    } else {
      notify(`ℹ ${L("На складах нет товаров для распродажи.", "No goods to liquidate.")}`, "info");
    }
    if(typeof renderWin === "function") renderWin();
  };

  // Внедрение Единого Диспетчерского Центра в интерфейс вкладки tabCo / tabWare
  const origTabCo = window.tabCo;
  if(typeof origTabCo === "function") {
    window.tabCo = function() {
      let html = origTabCo.apply(this, arguments);
      try {
        if(S.offices && Object.keys(S.offices).length > 0) {
          let hubHtml = `<div style="margin:14px 0;padding:12px;background:rgba(212,175,55,0.08);border:2px solid #b88a3c;border-radius:10px">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <h3 style="margin:0;color:#fce2a1">🌐 ${L("Единый командный центр складов", "Central Warehouse Command Hub")}</h3>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button onclick="collectAllFactories()" class="go">💰 ${L("Собрать прибыль всех мануфактур", "Collect All Profits")}</button>
                <button onclick="liquidateAllStocks()">⚡ ${L("Распродать излишки всех складов", "Liquidate All Stocks")}</button>
              </div>
            </div>
            <p style="font-size:12px;margin:0 0 10px 0">${L("Прямое управление логистикой, запасами и директорами всех торговых представительств без необходимости личного присутствия в каждом городе.", "Full logistics and inventory management across all cities from headquarters.")}</p>
            <table style="width:100%;font-size:12px">
              <tr><th>Склад</th><th>Управляющий</th><th>ИИ-стратегия</th><th>Запасы</th><th>Мануфактура</th></tr>`;

          for(const k in S.offices) {
            const P = +k;
            const o = S.offices[k];
            const pName = PORTS[P] ? PORTS[P].n : ("Порт #" + P);
            const m = o.mgr != null ? S.managers.find(x => x.id === o.mgr) : null;
            const curPol = window.WARE_POLICY[P] || "Авто (ИИ)";
            const f = (window.EXT_STATE && window.EXT_STATE.factories && window.EXT_STATE.factories[P]) || { level: 0, storedGold: 0 };
            const load = typeof officeLoad === "function" ? officeLoad(o) : 0;

            hubHtml += `<tr>
              <td><b>${pName}</b> ${o.hq ? "👑" : ""}</td>
              <td>${m ? `<b>${m.name}</b> (${m.skill}★)` : `<span style="color:#bbb">—</span>`}</td>
              <td>
                <select onchange="setWarehousePolicy(${P}, this.value)" style="font-size:11px;padding:2px 4px;border-radius:4px;background:#fbf6e9;color:#2c1a0b;border:1px solid #b88a3c">
                  <option value="Авто (ИИ)" ${curPol==="Авто (ИИ)"?"selected":""}>🤖 Авто (ИИ)</option>
                  <option value="Скупка дешевого" ${curPol==="Скупка дешевого"?"selected":""}>📥 Скупка дефицита</option>
                  <option value="Распродажа" ${curPol==="Распродажа"?"selected":""}>📤 Только продажа</option>
                  <option value="Накопление" ${curPol==="Накопление"?"selected":""}>🔒 Накопление</option>
                </select>
              </td>
              <td><b>${load}</b> / ${o.cap}</td>
              <td>${f.level > 0 ? `Ур.${f.level} (+${f.storedGold} зол.)` : `<span style="color:#aaa">нет</span>`}</td>
            </tr>`;
          }

          hubHtml += `</table></div>`;
          html = hubHtml + html;
        }
      } catch(e){}
      return html;
    };
  }

})();


/* ============================================== */


/* Логика сквозной навигации по всем системам */
(function(){
  if(window.__ecosystemNavInjected) return;
  window.__ecosystemNavInjected = true;

  // Быстрое переключение любой ключевой вкладки из любого места (даже во время плавания)
  window.openEcosystemTab = function(tabName) {
    if(typeof S === "undefined" || !S) return;
    if(typeof WIN === "undefined") return;

    if(tabName === "co" && !S.co && (!S.offices || Object.keys(S.offices).length === 0)) {
      if(typeof log === "function") log("🏢 Купите свой первый склад в городе (раздел «Компания» или в Ратуше), чтобы развернуть сеть!", "info");
    }

    WIN.open = true;
    WIN.at = S.port;
    WIN.tab = tabName;
    WIN.sea = !!(typeof SAIL !== "undefined" && SAIL);

    if(typeof renderWin === "function") renderWin();
    if(typeof renderStatus === "function") renderStatus();
  };

  // Сводка всех кризисов с автопрокладкой маршрута
  window.showActiveCrises = function() {
    const crises = (window.EXT_STATE && window.EXT_STATE.crises) || {};
    const keys = Object.keys(crises);
    if(keys.length === 0) {
      if(typeof log === "function") log("⚡ В мировых портах сейчас спокойная обстановка без острых дефицитов.", "info");
      return;
    }

    let msg = "<b>🌍 АКТИВНЫЕ КРИЗИСЫ МИРА (Сверхприбыли):</b><br>";
    keys.forEach(pId => {
      const cr = crises[pId];
      const pName = PORTS[pId] ? PORTS[pId].n : "Порт";
      const gName = (typeof GOODS !== "undefined" && GOODS[cr.goodId]) ? GOODS[cr.goodId][0] : "Товары";
      msg += `• <b>${pName}</b>: «${cr.name}» (спрос на «${gName}» <b>${cr.mult}x</b>, ещё ${cr.daysLeft} дн.)<br>`;
    });

    if(typeof log === "function") log(msg, "good");
  };

  // Обновление бейджа кризисов в цикле
  setInterval(function(){
    try {
      const el = document.getElementById("crisis-count");
      if(!el) return;
      const count = Object.keys((window.EXT_STATE && window.EXT_STATE.crises) || {}).length;
      el.textContent = count;
      el.style.display = count > 0 ? "inline-block" : "none";
    } catch(e){}
  }, 1000);

})();


/* ============================================== */


/* ===== ГРАФИЧЕСКИЙ АПГРЕЙД ГОРОДА: ЖИВАЯ ДИОРАМА, ДЫМ ИЗ ТРУБ, СВЕТ В ОКНАХ И ЧАЙКИ ===== */
(function(){
  if(window.__cityGraphicsUpgradeInjected) return;
  window.__cityGraphicsUpgradeInjected = true;

  // Частицы дыма над городом
  const smokeParticles = [];
  for(let k = 0; k < 18; k++) {
    smokeParticles.push({
      x: 0.2 + Math.random() * 0.6,
      y: 0.3 + Math.random() * 0.4,
      oy: Math.random() * 40,
      r: 4 + Math.random() * 6,
      alpha: 0.15 + Math.random() * 0.25,
      speed: 0.3 + Math.random() * 0.5
    });
  }

  // Птицы над гаванью
  const gulls = [
    { x: 120, y: 80, vx: 1.2, vy: 0.2, wing: 0 },
    { x: 260, y: 140, vx: -0.9, vy: 0.1, wing: 2 },
    { x: 420, y: 95, vx: 1.0, vy: -0.15, wing: 4 }
  ];

  let cityAnimFrame = null;

  function renderCityLivingOverlay() {
    try {
      const cv = document.getElementById("citymapc");
      const ov = document.getElementById("citymap");
      if(!cv || !ov || ov.style.display === "none") {
        cityAnimFrame = requestAnimationFrame(renderCityLivingOverlay);
        return;
      }

      const c = cv.getContext("2d");
      if(!c) {
        cityAnimFrame = requestAnimationFrame(renderCityLivingOverlay);
        return;
      }

      const W = cv.width, H = cv.height;
      c.save();

      // 1. Анимация дыма из печных труб (уютные полупрозрачные кольца)
      c.fillStyle = "rgba(235, 230, 220, 0.18)";
      smokeParticles.forEach(p => {
        p.oy += p.speed;
        if(p.oy > 45) p.oy = 0;
        const px = p.x * W + Math.sin(p.oy * 0.15) * 5;
        const py = p.y * H - p.oy;
        const curR = p.r + p.oy * 0.2;
        const curA = Math.max(0, p.alpha * (1 - p.oy / 45));

        c.beginPath();
        c.fillStyle = `rgba(240, 235, 225, ${curA.toFixed(2)})`;
        c.arc(px, py, curR, 0, Math.PI * 2);
        c.fill();
      });

      // 2. Теплый вечерний свет фонарей и окон
      const timeSec = performance.now() * 0.001;
      const glowAlpha = 0.25 + Math.sin(timeSec * 2.5) * 0.08;
      c.fillStyle = `rgba(255, 200, 80, ${glowAlpha.toFixed(2)})`;

      // Светящиеся точки таверн и рыночной площади
      const lights = [
        [0.35 * W, 0.52 * H, 14],
        [0.48 * W, 0.46 * H, 16],
        [0.62 * W, 0.58 * H, 15],
        [0.42 * W, 0.65 * H, 12]
      ];
      lights.forEach(([lx, ly, lr]) => {
        const grad = c.createRadialGradient(lx, ly, 2, lx, ly, lr);
        grad.addColorStop(0, `rgba(255, 220, 110, ${glowAlpha})`);
        grad.addColorStop(1, "rgba(255, 200, 80, 0)");
        c.fillStyle = grad;
        c.beginPath();
        c.arc(lx, ly, lr, 0, Math.PI * 2);
        c.fill();
      });

      // 3. Парящие белые чайки над городом
      c.strokeStyle = "rgba(255, 255, 255, 0.85)";
      c.lineWidth = 1.8;
      gulls.forEach(g => {
        g.x += g.vx;
        g.y += g.vy;
        g.wing += 0.15;
        if(g.x > W + 30) g.x = -20;
        if(g.x < -30) g.x = W + 20;

        const wingH = Math.sin(g.wing) * 4;
        c.beginPath();
        c.moveTo(g.x - 7, g.y + wingH);
        c.quadraticCurveTo(g.x - 3, g.y - 3, g.x, g.y);
        c.quadraticCurveTo(g.x + 3, g.y - 3, g.x + 7, g.y + wingH);
        c.stroke();
      });

      c.restore();
    } catch(e){}

    cityAnimFrame = requestAnimationFrame(renderCityLivingOverlay);
  }

  // Запуск постоянного цикла живого города
  /* отключено: слой рисовал поверх карты каждый кадр без очистки */

  // Стилизация окна города под объемную сказочную диораму
  const cityStyle = document.createElement("style");
  cityStyle.innerHTML = `
    #citymap {
      box-shadow: inset 0 0 120px rgba(35, 20, 8, 0.6) !important;
      filter: contrast(1.04) saturate(1.08) !important;
    }
    #citymap canvas#citymapc {
      border-radius: 12px !important;
      box-shadow: 0 15px 40px rgba(0,0,0,0.45) !important;
      transition: filter 0.2s ease !important;
    }
  `;
  document.head.appendChild(cityStyle);

})();


/* ============================================== */


/* ===== ИНТЕГРАЦИЯ ГОРОДСКОЙ ГРАФИКИ С ЛОГИСТИКОЙ И СКЛАДАМИ ===== */
(function(){
  if(window.__cityLogisticsIntegrationInjected) return;
  window.__cityLogisticsIntegrationInjected = true;

  const en = () => typeof LANG !== "undefined" && LANG === "en";
  const L = (ru, e) => en() ? e : ru;

  // Хук для отрисовки динамических логистических индикаторов поверх изометрии города
  function renderCityLogisticsHUD() {
    try {
      const cv = document.getElementById("citymapc");
      const ov = document.getElementById("citymap");
      if(!cv || !ov || ov.style.display === "none") return;

      const c = cv.getContext("2d");
      if(!c || typeof WIN === "undefined" || WIN.at == null) return;

      const P = WIN.at;
      const port = PORTS[P];
      if(!port) return;

      const W = cv.width, H = cv.height;
      const t = performance.now() * 0.001;

      c.save();

      // 1. ИНДИКАТОР КРИЗИСА / СПРОСА НАД РЫНКОМ И ГАВАНЬЮ
      const cr = (window.EXT_STATE && window.EXT_STATE.crises && window.EXT_STATE.crises[P]);
      if(cr) {
        const pulse = 1 + Math.sin(t * 4) * 0.08;
        const hx = W * 0.5, hy = H * 0.22;
        c.save();
        c.translate(hx, hy);
        c.scale(pulse, pulse);

        // Плашка дефицита
        c.fillStyle = "rgba(180, 20, 20, 0.9)";
        c.strokeStyle = "#ffe28a";
        c.lineWidth = 1.5;
        const txt = `⚡ ${cr.name} (${cr.mult}x)`;
        c.font = "bold 13px Georgia, serif";
        const tw = c.measureText(txt).width + 20;

        c.beginPath();
        c.roundRect(-tw/2, -14, tw, 28, 8);
        c.fill();
        c.stroke();

        c.fillStyle = "#fff";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(txt, 0, 0);
        c.restore();
      }

      // 2. ИНДИКАТОР СОСТОЯНИЯ СКЛАДА И МАНУФАКТУРЫ
      if(typeof S !== "undefined" && S.offices && S.offices[P]) {
        const o = S.offices[P];
        const load = typeof officeLoad === "function" ? officeLoad(o) : 0;
        const m = o.mgr != null ? S.managers.find(x => x.id === o.mgr) : null;
        const f = (window.EXT_STATE && window.EXT_STATE.factories && window.EXT_STATE.factories[P]) || { level: 0, storedGold: 0 };
        const pol = (window.WARE_POLICY && window.WARE_POLICY[P]) || "Авто";

        const wx = W * 0.28, wy = H * 0.42;

        c.fillStyle = "rgba(22, 14, 7, 0.88)";
        c.strokeStyle = "#c8a86b";
        c.lineWidth = 1.5;

        const info = `📦 ${load}/${o.cap} ед. · ${m ? m.name + " (" + m.skill + "★)" : "без упр."} · ${f.level > 0 ? "🏭 +" + f.storedGold + "g" : "🤖 " + pol}`;
        c.font = "bold 11px Palatino Linotype, Georgia, serif";
        const iw = c.measureText(info).width + 16;

        c.beginPath();
        c.roundRect(wx - iw/2, wy - 12, iw, 24, 6);
        c.fill();
        c.stroke();

        c.fillStyle = "#fce2a1";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(info, wx, wy);
      }

      c.restore();
    } catch(e){}
  }

  // Включаем отрисовку логистических данных в анимационный цикл города
  /* отключено: рисовал плашки поверх карты города */

})();


/* ============================================== */


/* Логика удобных оптовых операций и быстрых клавиш */
(function(){
  if(window.__convenienceUXInjected) return;
  window.__convenienceUXInjected = true;

  const en = () => typeof LANG !== "undefined" && LANG === "en";
  const L = (ru, e) => en() ? e : ru;
  const notify = (msg, cls) => { try { if(typeof log === "function") log(msg, cls); } catch(e){} };

  // 1. ОДНОЙ КНОПКОЙ: ПРОДАТЬ ВСЕ ВЫГОДНЫЕ ТОВАРЫ ИЗ ТРЮМА
  window.sellAllProfitableCargo = function() {
    if(!S.cargo || !ECON || !ECON[S.port]) return;
    let soldCount = 0;
    let totalProfit = 0;

    GOODS.forEach((g, j) => {
      const count = S.cargo[j] || 0;
      if(count <= 0) return;
      const paidP = S.paid[j] || g[1];
      const curSellP = Math.round(priceOf(S.port, j) * 0.94 * (typeof sellMul === "function" ? sellMul() : 1));

      // Продаем, если текущая цена выше закупки
      if(curSellP >= paidP) {
        if(typeof sell === "function") {
          sell(j, count);
          soldCount += count;
          totalProfit += (curSellP - paidP) * count;
        }
      }
    });

    if(soldCount > 0) {
      notify(`💰 <b>${L("Оптовая продажа:", "Bulk Sale:")}</b> ${L("успешно продано " + soldCount + " ед. груза с чистой прибылью ", "sold " + soldCount + " units with profit of ")}<b>+${Math.round(totalProfit)}</b> зол.!`, "good");
    } else {
      notify(`ℹ ${L("В трюме нет товаров с прибыльной ценой продажи.", "No profitable goods to sell.")}`, "info");
    }
  };

  // 2. ОДНОЙ КНОПКОЙ: ЗАПОЛНИТЬ ТРЮМ САМЫМ ВЫГОДНЫМ ТОВАРОМ
  window.buyBestProfitableCargo = function() {
    if(typeof load !== "function" || typeof ship !== "function") return;
    const freeCap = ship().cap - load();
    if(freeCap <= 0) {
      notify(`⚠ ${L("Трюм корабля уже полностью заполнен!", "Cargo hold is full!")}`, "info");
      return;
    }

    // Поиск товара с максимальной скидкой от базовой цены
    let bestJ = -1;
    let bestDiscount = 0;

    GOODS.forEach((g, j) => {
      if(typeof goodOn === "function" && !goodOn(j)) return;
      const k = ECON[S.port][j];
      if(!k || k.s <= 6 * SC) return;
      const curBuyP = Math.round(priceOf(S.port, j) * (typeof buyMul === "function" ? buyMul() : 1));
      const discount = (g[1] - curBuyP) / g[1];

      if(discount > bestDiscount) {
        bestDiscount = discount;
        bestJ = j;
      }
    });

    if(bestJ >= 0 && typeof buy === "function") {
      const gName = GOODS[bestJ][0];
      buy(bestJ, freeCap);
      notify(`📥 <b>${L("Оптовая закупка:", "Bulk Purchase:")}</b> ${L("трюм загружен товаром «" + gName + "» с наибольшей скидкой!", "loaded best discounted goods: «" + gName + "»!")}`, "good");
    } else {
      notify(`ℹ ${L("На рынке сейчас нет товаров с привлекательной скидкой.", "No bargain goods available on market.")}`, "info");
    }
  };

  // 3. ИНЪЕКЦИЯ ПАНЕЛИ БЫСТРОЙ ТОРГОВЛИ В РЫНОК tabMarket
  const origTabMarket2 = window.tabMarket;
  if(typeof origTabMarket2 === "function") {
    window.tabMarket = function() {
      let html = origTabMarket2.apply(this, arguments);
      try {
        const bulkBar = `<div class="bulk-trade-bar">
          <span style="font-weight:bold;color:#2b1807">⚡ ${L("Быстрые действия:", "Quick Actions:")}</span>
          <button onclick="sellAllProfitableCargo()" class="bulk-btn go">💰 ${L("Продать весь прибыльный груз", "Sell All Profitable")}</button>
          <button onclick="buyBestProfitableCargo()" class="bulk-btn">📥 ${L("Загрузить трюм лучшим товаром", "Load Best Bargain")}</button>
        </div>`;
        html = bulkBar + html;
      } catch(e){}
      return html;
    };
  }

  // 4. КНОПКА КРЕСТИК НА ОКНЕ И ЗАКРЫТИЕ ПО КЛИКУ ВНЕ ОКНА
  const origRenderWin2 = window.renderWin;
  if(typeof origRenderWin2 === "function") {
    window.renderWin = function() {
      const res = origRenderWin2.apply(this, arguments);
      try {
        const win = document.getElementById("win");
        if(win && !document.getElementById("win-x-btn")) {
          const xBtn = document.createElement("button");
          xBtn.id = "win-x-btn";
          xBtn.className = "win-close-btn";
          xBtn.innerHTML = "✕";
          xBtn.title = L("Закрыть окно (Esc)", "Close Window (Esc)");
          xBtn.onclick = function(e) {
            e.stopPropagation();
            if(typeof closeWin === "function") closeWin();
          };
          win.appendChild(xBtn);
        }
      } catch(e){}
      return res;
    };
  }

  // Закрытие окна по клику на темный фон
  const winbg = document.getElementById("winbg");
  if(winbg) {
    winbg.addEventListener("click", function(e) {
      if(e.target === winbg && typeof closeWin === "function") {
        closeWin();
      }
    });
  }

  // 5. КЛАВИАТУРНЫЕ ШОРТКАТЫ ДЛЯ ПК
  window.addEventListener("keydown", function(e) {
    if(e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if(e.code === "Escape") {
      if(typeof closeWin === "function") closeWin();
    } else if(e.code === "KeyM" && !e.ctrlKey && !e.metaKey) {
      if(window.openEcosystemTab) window.openEcosystemTab("market");
    } else if(e.code === "KeyW" && !e.ctrlKey && !e.metaKey) {
      if(window.openEcosystemTab) window.openEcosystemTab("co");
    }
  });

})();




/* ===== АКУСТИЧЕСКИЕ ЗВУКОВЫЕ ЭФФЕКТЫ ДЛЯ СКАЗОЧНОЙ ДИОРАМЫ (Web Audio API) ===== */
(function(){
  if(window.__storybookSfxInjected) return;
  window.__storybookSfxInjected = true;

  // 1. Деревянный стук костяшек при нажатии (вместо резкого синтетического бипа)
  function playWoodClick() {
    try {
      if(!SND || !SND.ctx) return;
      const ctx = SND.ctx;
      if(ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      const now = ctx.currentTime;
      osc.type = "sine";
      osc.frequency.setValueAtTime(320 + Math.random()*80, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.04);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(600, now);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(SND.master || ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch(e){}
  }

  // 2. Шелест разворачиваемого пергамента при открытии окон
  function playPaperRustle() {
    try {
      if(!SND || !SND.ctx) return;
      const ctx = SND.ctx;
      if(ctx.state === "suspended") ctx.resume();

      const bufferSize = ctx.sampleRate * 0.12;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for(let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, ctx.currentTime);
      filter.Q.setValueAtTime(1.8, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(SND.master || ctx.destination);

      noise.start(ctx.currentTime);
    } catch(e){}
  }

  // 3. Скрип гусиного пера по пергаменту
  function playQuillScratch() {
    try {
      if(!SND || !SND.ctx) return;
      const ctx = SND.ctx;
      if(ctx.state === "suspended") ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(2200 + Math.random()*400, now);
      osc.frequency.linearRampToValueAtTime(1600, now + 0.07);

      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

      osc.connect(gain);
      gain.connect(SND.master || ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch(e){}
  }

  // Перехват стандартных звуков sfx.click
  if(typeof sfx !== "undefined") {
    sfx.click = playWoodClick;
  }

  // Звук пергамента при вызове окон
  const origOpenWin = window.openWin;
  if(typeof origOpenWin === "function") {
    window.openWin = function() {
      playPaperRustle();
      return origOpenWin.apply(this, arguments);
    };
  }

  const origRenderWin3 = window.renderWin;
  if(typeof origRenderWin3 === "function") {
    window.renderWin = function() {
      playPaperRustle();
      return origRenderWin3.apply(this, arguments);
    };
  }

  // Звук пера при обучении шпиона или назначении ИИ-политики
  const origTrainSpy = window.trainSpy;
  if(typeof origTrainSpy === "function") {
    window.trainSpy = function() {
      playQuillScratch();
      return origTrainSpy.apply(this, arguments);
    };
  }

  const origSetPolicy = window.setWarehousePolicy;
  if(typeof origSetPolicy === "function") {
    window.setWarehousePolicy = function() {
      playQuillScratch();
      return origSetPolicy.apply(this, arguments);
    };
  }

})();
