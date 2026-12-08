import schoolSpringImg from '../assets/images/couple_school_spring_1796725083880.jpg';
import graduationSunsetImg from '../assets/images/couple_graduation_sunset_clean_1796725901496.jpg';
import rainReconciliationImg from '../assets/images/couple_rain_reconciliation_clean_1796725903270.jpg';
import distanceTwilightImg from '../assets/images/couple_distance_twilight_1796725085670.jpg';
import handsFlowersImg from '../assets/images/couple_hands_flowers_1796725086353.jpg';
import weddingDreamImg from '../assets/images/couple_wedding_dream_clean_1796725902485.jpg';

export type VisualType =
  | 'photo'
  | 'envelope'
  | 'storm-to-roses'
  | 'garden-reasons'
  | 'distance-bridge'
  | 'promise-ring';

export interface ChapterPalette {
  bgGradient: string;
  cardBg: string;
  accentBg: string;
  accentHover: string;
  accentText: string;
  softTint: string;
  borderTint: string;
  heartColors: string[];
}

export interface StoryChapter {
  id: number;
  indexLabel: string;
  era: string;
  title: string;
  paragraphs: string[];
  loveDeclaration: string;
  buttonLabel: string;
  visualType: VisualType;
  imageSrc?: string;
  imageAlt?: string;
  imageFocalClass?: string;
  palette: ChapterPalette;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 1,
    indexLabel: '01',
    era: 'Онлайн в карантин · Начало',
    title: 'Одно «прости» в личке, с которого всё началось',
    paragraphs: [
      'Помнишь те времена коронавируса, Перизат, когда весь мир ушёл в онлайн и все сидели дома? Тогда в общей группе я случайно, сам того не зная, обидел тебя.',
      'Чтобы попросить прощения, я написал тебе лично. С этого искреннего «прости» началось наше настоящее знакомство — и шаг за шагом между нами родилось самое светлое чувство.',
    ],
    loveDeclaration: 'Я люблю тебя, Перизат, с того самого первого разговора в карантин — судьба свела нас самым неожиданным чудом.',
    buttonLabel: 'Дальше',
    visualType: 'photo',
    imageSrc: schoolSpringImg,
    imageAlt: 'Покрытая девушка и парень со спины идут по цветущей аллее под сакурой',
    palette: {
      bgGradient: 'from-[#FFF1F5] via-[#FFF8FA] to-[#FFE8EE]',
      cardBg: 'bg-white/88',
      accentBg: 'bg-rose-600',
      accentHover: 'hover:bg-rose-700',
      accentText: 'text-rose-700',
      softTint: 'bg-rose-50',
      borderTint: 'border-rose-200/80',
      heartColors: ['#E11D48', '#FB7185', '#FDA4AF', '#F43F5E'],
    },
  },
  {
    id: 2,
    indexLabel: '02',
    era: 'Личная переписка · Первое тепло',
    title: 'Из случайного извинения родилась любовь',
    paragraphs: [
      'После того личного сообщения каждый день на карантине обретал новый смысл. Я ждал твоего ответа с замиранием сердца, и даже экран телефона не мешал чувствовать, какая ты добрая и родная.',
      'То случайное «прости» оказалось самым счастливым шагом в моей жизни: именно так мы узнали друг друга и уже не захотели расставаться.',
    ],
    loveDeclaration: 'Я люблю тебя за то, что одно честное сообщение переросло в самую главную историю моей жизни.',
    buttonLabel: 'Дальше',
    visualType: 'envelope',
    palette: {
      bgGradient: 'from-[#FFF4EC] via-[#FFF9F5] to-[#FFE7D6]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-pink-600',
      accentHover: 'hover:bg-pink-700',
      accentText: 'text-pink-700',
      softTint: 'bg-pink-50',
      borderTint: 'border-pink-200/80',
      heartColors: ['#DB2777', '#F472B6', '#FB7185', '#F59E0B'],
    },
  },
  {
    id: 3,
    indexLabel: '03',
    era: 'Выпускной · Общий рассвет',
    title: 'Вместе закончили школу — и шагнули в жизнь',
    paragraphs: [
      'Пролетели учебники, экзамены и последний звонок. Мы закончили школу вместе, и для меня самой большой наградой стал не аттестат, а то, что твоя рука, Перизат, всё так же была рядом.',
      'Глядя в тот вечер на закатное небо, я точно знал: школьная глава закрылась, но наша настоящая история только набирает высоту.',
    ],
    loveDeclaration: 'Я люблю тебя за каждый пройденный шаг и горжусь тем, как мы выросли вместе.',
    buttonLabel: 'Дальше',
    visualType: 'photo',
    imageSrc: graduationSunsetImg,
    imageAlt: 'Покрытая девушка с букетом роз и парень без бороды со спины встречают выпускной закат',
    palette: {
      bgGradient: 'from-[#ECFDF5] via-[#FFFDF7] to-[#FFEFE6]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-emerald-600',
      accentHover: 'hover:bg-emerald-700',
      accentText: 'text-emerald-700',
      softTint: 'bg-emerald-50',
      borderTint: 'border-emerald-200/80',
      heartColors: ['#059669', '#F43F5E', '#FB7185', '#F59E0B'],
    },
  },
  {
    id: 4,
    indexLabel: '04',
    era: 'Испытания чувств · Гроза и нежность',
    title: 'Мы много ссорились, но сердце всегда звало назад',
    paragraphs: [
      'Между нами бывали и бури, и обиды, и упрямое молчание. Мы спорили, ревновали, порой ранили друг друга словами, потому что чувствовали слишком сильно, чтобы оставаться равнодушными.',
      'Но стоило утихнуть эмоциям, как всё внутри кричало только об одном: без тебя весь мир теряет свои краски.',
    ],
    loveDeclaration: 'Я люблю тебя сильнее любой ссоры и всегда готов первым сделать шаг тебе навстречу.',
    buttonLabel: 'Дальше',
    visualType: 'storm-to-roses',
    palette: {
      bgGradient: 'from-[#F5F3FF] via-[#FFF7FA] to-[#FCE7F3]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-fuchsia-600',
      accentHover: 'hover:bg-fuchsia-700',
      accentText: 'text-fuchsia-700',
      softTint: 'bg-fuchsia-50',
      borderTint: 'border-fuchsia-200/80',
      heartColors: ['#C026D3', '#E11D48', '#A855F7', '#FB7185'],
    },
  },
  {
    id: 5,
    indexLabel: '05',
    era: 'Возвращение · Под одним зонтом',
    title: 'Расставались много раз — и снова выбирали любовь',
    paragraphs: [
      'Сколько раз мы говорили себе «всё», Перизат, а потом снова находили дорогу друг к другу. Каждое расставание лишь доказывало: наши души связаны невидимой, но нерушимой нитью.',
      'После каждого дождя мы мирились и любили ещё крепче, бережнее и глубже, чем раньше. Потому что настоящая любовь не сдаётся.',
    ],
    loveDeclaration: 'Я люблю тебя вновь и вновь — сколько бы раз судьба ни проверяла нас на прочность.',
    buttonLabel: 'Дальше',
    visualType: 'photo',
    imageSrc: rainReconciliationImg,
    imageAlt: 'Влюблённая пара со спины под прозрачным зонтом в цветущем саду после дождя',
    palette: {
      bgGradient: 'from-[#F3E8FF] via-[#FFF8FB] to-[#E0F2FE]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-violet-600',
      accentHover: 'hover:bg-violet-700',
      accentText: 'text-violet-700',
      softTint: 'bg-violet-50',
      borderTint: 'border-violet-200/80',
      heartColors: ['#7C3AED', '#EC4899', '#38BDF8', '#F43F5E'],
    },
  },
  {
    id: 6,
    indexLabel: '06',
    era: 'Признание · Цветущий сад',
    title: 'Почему моё сердце бьётся только для тебя',
    paragraphs: [
      'Перизат, в тебе удивительным образом сочетаются кротость и сила, нежность и верность, светлая душа и невероятная красота. Ты — девушка, рядом с которой хочется становиться лучшим мужчиной каждый день.',
      'Нажми на каждый цветок рядом, чтобы прочитать лишь малую часть того, за что я бесконечно тебя люблю.',
    ],
    loveDeclaration: 'Я люблю тебя целиком — каждую твою улыбку, каждый твой взгляд, каждую твою мечту.',
    buttonLabel: 'Дальше',
    visualType: 'garden-reasons',
    palette: {
      bgGradient: 'from-[#FFF0F6] via-[#FFFDF7] to-[#FEF3C7]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-rose-600',
      accentHover: 'hover:bg-rose-700',
      accentText: 'text-rose-700',
      softTint: 'bg-rose-50',
      borderTint: 'border-rose-200/80',
      heartColors: ['#E11D48', '#F59E0B', '#EC4899', '#10B981'],
    },
  },
  {
    id: 7,
    indexLabel: '07',
    era: 'Сейчас · Километры между нами',
    title: 'Расстояние — лишь проверка для большой любви',
    paragraphs: [
      'Сейчас между нами города и километры, Перизат. Бывает невыносимо скучать по твоим глазам, по теплу твоих рук и простым прогулкам вдвоём без экранов телефонов.',
      'Но каждый вечер, когда я смотрю на ночное небо, я знаю: над нами светит одна и та же луна, а сердце твоего Ханболота всегда рядом с тобой.',
    ],
    loveDeclaration: 'Я люблю тебя сквозь любые расстояния — ни один километр не сможет остудить мои чувства.',
    buttonLabel: 'Дальше',
    visualType: 'photo',
    imageSrc: distanceTwilightImg,
    imageAlt: 'Покрытая девушка со спины на цветочном балконе смотрит на звёздное небо и луну',
    palette: {
      bgGradient: 'from-[#FDF2F8] via-[#F5F3FF] to-[#EEF2FF]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-indigo-600',
      accentHover: 'hover:bg-indigo-700',
      accentText: 'text-indigo-700',
      softTint: 'bg-indigo-50',
      borderTint: 'border-indigo-200/80',
      heartColors: ['#6366F1', '#EC4899', '#A855F7', '#F43F5E'],
    },
  },
  {
    id: 8,
    indexLabel: '08',
    era: 'В реальном времени · Биение сердец',
    title: 'Соедини наши сердца через расстояние',
    paragraphs: [
      'Пусть сейчас нас разделяет дорога, но каждый твой звонок и каждое «как ты?» мгновенно стирают все границы. Я чувствую тебя рядом даже тогда, когда ты далеко.',
      'Отправь мне тепло прямо сейчас — нажми на сердце, и пусть наша связь засияет ещё ярче!',
    ],
    loveDeclaration: 'Я люблю тебя каждую секунду ожидания и с нетерпением считаю дни до нашей встречи.',
    buttonLabel: 'Дальше',
    visualType: 'distance-bridge',
    palette: {
      bgGradient: 'from-[#ECFEFF] via-[#FFF5F8] to-[#FCE7F3]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-rose-600',
      accentHover: 'hover:bg-rose-700',
      accentText: 'text-rose-700',
      softTint: 'bg-rose-50',
      borderTint: 'border-rose-200/80',
      heartColors: ['#E11D48', '#0EA5E9', '#EC4899', '#F43F5E'],
    },
  },
  {
    id: 9,
    indexLabel: '09',
    era: 'Твоя нежность · Моя опора',
    title: 'Рука в руке — место, где я всегда дома',
    paragraphs: [
      'Я бесконечно ценю твою скромность, твоё достоинство и доброту. Ты украшаешь этот мир уже одним своим присутствием, словно цветущий сад после долгой зимы.',
      'Когда я держу твою ладонь, мне не страшно ничего на свете. Я точно знаю, ради кого хочу трудиться, побеждать и строить счастливое будущее.',
    ],
    loveDeclaration: 'Я люблю тебя больше, чем можно вместить в любые стихи и письма на этой земле.',
    buttonLabel: 'Дальше',
    visualType: 'photo',
    imageSrc: handsFlowersImg,
    imageAlt: 'Крупный план без лиц: парень нежно держит руки покрытой девушки среди ярких пионов и роз',
    palette: {
      bgGradient: 'from-[#FFF7ED] via-[#FFF5F7] to-[#FFE4E6]',
      cardBg: 'bg-white/90',
      accentBg: 'bg-orange-600',
      accentHover: 'hover:bg-orange-700',
      accentText: 'text-orange-700',
      softTint: 'bg-orange-50',
      borderTint: 'border-orange-200/80',
      heartColors: ['#EA580C', '#E11D48', '#FB7185', '#F59E0B'],
    },
  },
  {
    id: 10,
    indexLabel: '10',
    era: 'Общая мечта · Наш будущий дом',
    title: 'То, о чём мы оба мечтаем перед сном',
    paragraphs: [
      'Мы с тобой уже не раз представляли наш будущий дом: тёплый свет на кухне, аромат цветов, смех, искренние молитвы и спокойствие от того, что больше никогда не придётся прощаться на вокзалах.',
      'Мы оба мечтаем о семье. И знаешь что? Для меня это не просто красивая фантазия — это самая главная цель моей жизни.',
    ],
    loveDeclaration: 'Я люблю тебя так сильно, что хочу просыпаться рядом с тобой каждое утро всей моей жизни.',
    buttonLabel: 'Дальше к главному',
    visualType: 'promise-ring',
    palette: {
      bgGradient: 'from-[#FEFCE8] via-[#FFF7FA] to-[#FFE4E6]',
      cardBg: 'bg-white/92',
      accentBg: 'bg-amber-600',
      accentHover: 'hover:bg-amber-700',
      accentText: 'text-amber-700',
      softTint: 'bg-amber-50',
      borderTint: 'border-amber-200/80',
      heartColors: ['#D97706', '#E11D48', '#F59E0B', '#FB7185'],
    },
  },
  {
    id: 11,
    indexLabel: '11',
    era: 'Наше навсегда · Обещание',
    title: 'Я хочу жениться на тебе — и прожить с тобой вечность',
    paragraphs: [
      'Мы прошли знакомство онлайн в карантин, окончание школы, бури, ссоры, расставания, сладкие примирения и испытание расстоянием. И после всего этого я люблю тебя в тысячу раз сильнее, чем в первый день.',
      'Совсем скоро расстояние исчезнет навсегда, Перизат, и мы войдём в нашу новую, благословенную жизнь под аркой из цветов — как муж и жена. Спасибо, что ты есть у меня, моя родная.',
    ],
    loveDeclaration: 'Я люблю тебя бесконечно, Перизат. Ты — моя единственная, моя судьба и моя будущая жена. Твой Ханболот.',
    buttonLabel: 'Праздновать нашу любовь',
    visualType: 'photo',
    imageSrc: weddingDreamImg,
    imageAlt: 'Жених и покрытая невеста со спины держатся за руки под цветочной аркой из роз на закате',
    imageFocalClass: 'object-center',
    palette: {
      bgGradient: 'from-[#FFE4E6] via-[#FFFDF7] to-[#FEF3C7]',
      cardBg: 'bg-white/92',
      accentBg: 'bg-rose-600',
      accentHover: 'hover:bg-rose-700',
      accentText: 'text-rose-700',
      softTint: 'bg-rose-50',
      borderTint: 'border-rose-200',
      heartColors: ['#E11D48', '#F59E0B', '#EC4899', '#FB7185', '#10B981'],
    },
  },
];
