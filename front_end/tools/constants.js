export const calendarBlocks = {
   hero: 'Calendar Hero',
   alias: 'calendar',
};

export const dropDowns = {
   month: {
      name: 'month',
      title: 'Month',
      id: 'month-select',
      defaultValue: 'all',
   },
   year: {
      name: 'year',
      title: 'Year',
      id: 'year-select',
      defaultValue: 'all',
   },
};

export const monthsArray = [
   'January',
   'February',
   'March',
   'April',
   'May',
   'June',
   'July',
   'August',
   'September',
   'October',
   'November',
   'December',
   'All',
];

export const monthsDropDown = [
   {
      name: 'January',
      key: 'jan',
   },
   {
      name: 'February',
      key: 'feb',
   },
   {
      name: 'March',
      key: 'mar',
   },
   {
      name: 'April',
      key: 'apr',
   },
   {
      name: 'May',
      key: 'may',
   },
   {
      name: 'June',
      key: 'jun',
   },
   {
      name: 'July',
      key: 'jul',
   },
   {
      name: 'August',
      key: 'aug',
   },
   {
      name: 'September',
      key: 'sep',
   },
   {
      name: 'October',
      key: 'oct',
   },
   {
      name: 'November',
      key: 'nov',
   },
   {
      name: 'December',
      key: 'dec',
   },
   {
      name: 'All',
      key: 'all',
   },
];

export const getYearDropDown = (currentYear) => [
   {
      name: currentYear,
      key: currentYear,
   },
   {
      name: currentYear + 1,
      key: currentYear + 1,
   },
   {
      name: currentYear + 2,
      key: currentYear + 2,
   },
];

export const menu = [
   {
      primary: 'Who We Are',
      secondary: [
         ['Our Vision', 'vision'],
         ['Faith Statement', 'faith'],
         ['Annual Report', 'report'],
      ],
   },
   {
      primary: 'Team',
      secondary: [
         ['Advisory Board', 'advisory'],
         ['Board Members', 'board'],
         ['Our Partners', 'partners'],
         ['The Founders', 'founders'],
      ],
   },
   {
      primary: 'Missionaries',
      secondary: [['Cassandra Lynn Grist', 'grist']],
   },
   {
      primary: 'Events',
      secondary: [
         // ['Banquet', 'banquet'],
         ['Calendar', 'calendar'],
         ['Trip Registration', 'trip'],
         ['End of Year Gift', 'end-of-year-gift']
      ],

   },
   // {
   //    primary: ['Banquet', 'banquet'],
   //    secondary: null,
   // },
   {
      primary: 'Ministries',
      secondary: [
         ['Brest Bible Church', 'brest'],
         ['Day Care Centers', 'daycare'],
         ['Church Planting', 'plant'],
         ['Evangelism', 'gospel'],
         ['Orphan Adoption', 'orphans'],
         ['Youth Outreach', 'youth'],
      ],
   },
   {
      primary: 'Resources',
      secondary: [
         ['Gallery', 'gallery'],
         ['Videos', 'videos'],
         ['News', 'news'],
         ['Things to Know', 'brief'],
         ['Fundraising Letter', 'letter'],
      ],
   },
   {
      primary: ['Donate', 'donate'],
      secondary: [
         ['General Fund', 'donate'],
         ['Matching Fund', 'matching'],
         ['Love in Action', 'love'],
         ['Good & Evil Bible', 'literature'],
         ['Legacy Giving', 'legacy'],
         ['Trip Donation', 'pay'],
      ],
   },
   {
      primary: ['Contact', 'contact'],
      secondary: null,
   },
];

export const paymentProviderButtonsContent = [
   {
      url: '/img/icons/apple-pay.svg',
      iconWidth: 28,
      label: 'apple pay',
   },
   {
      url: '/img/icons/zelle.svg',
      iconWidth: 28,
      label: 'zelle',
   },
   {
      url: '/img/icons/paypal.svg',
      iconWidth: 33,
      label: 'paypal',
   },
   {
      url: '/img/icons/venmo.svg',
      iconWidth: 29,
      label: 'venmo',
   },
   {
      url: '/img/icons/cashapp.svg',
      iconWidth: 50,
      label: 'cashapp',
   },
];

export const HeroSlider = [
   {
      imageUrl: '/img/hero_images/year-end-giving.webp',
      // Shade behind the centered text on phones; hidden on wide screens (align: 'left').у
      color1: 'rgba(7, 11, 24, 0.8)',
      color2: 'rgba(7, 11, 24, 0.5)',
      align: 'left',
      headerText: 'Support Local Churches in Belarus',
      subHeading: 'Your gift helps build churches, provide Bibles, and care for children.',
      imageFocus: '72% 50%',
      link: 'end-of-year-gift',
      buttonText: 'Make a Year-End Gift',
   },
   // Hidden after the 2026 banquet. Uncomment to bring the banquet slide back.
   // {
   //    imageUrl: '/img/banquet/banquet-2026-hero-bg.jpg',
   //    color2: '#265C52',
   //    color1: '#265C52',
   //    headerText: 'So the World May Believe',
   //    subText: 'Annual Banquet | Forsyth Conference Center | Tuesday, Nov 17 | 7:00 PM',
   //    imageFocus: '50% 75%',
   //    link: 'banquet',
   //    buttonText: 'Reserve Your Spot',
   // },
   {
      imageUrl: '/img/hero_images/home_hero/BibleLiterature-min.jpg',
      color2: '#60989F',
      color1: '#325F66',
      headerText: 'Bibles & Discipleship Material to the Lost',
      subText: '',
      imageFocus: '50% 20%',
   },
   {
      imageUrl: '/img/hero_images/home_hero/WalkingBaptism.jpg',
      color2: '#b1b8c1',
      color1: '#7db0e3',
      headerText: 'Big Mission, Big Task, Even Larger God',
      subText: '',
      imageFocus: '50% 20%',
   },
   {
      imageUrl: '/img/hero_images/home_hero/BibleGroup.jpg',
      color1: '#cfb489',
      color2: '#996800',
      headerText: 'Providing support and hope for the children',
      subText: '',
      imageFocus: '50% 20%',
   },
   {
      imageUrl: '/img/hero_images/home_hero/BaptismSmile.jpg',
      color1: '#48594c',
      color2: '#1d231f',
      headerText: 'Generating a Generation for God since 2000',
      subText: '',
      imageFocus: '50% 20%',
   },
   {
      imageUrl: '/img/hero_images/home_hero/KidsStanding.jpg',
      color1: '#1F0E08',
      color2: '#1F0E08',
      headerText: 'Providing support and hope for the children',
      subText: '',
      imageFocus: '50% -20%',
   },
];
