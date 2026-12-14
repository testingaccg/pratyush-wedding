export const WEDDING_DATA = {
  couple: {
    bride: 'Sayanee',
    groom: 'Pratyush',
    monogram: 'S · P',
    // ✏️ Please confirm the Bengali spellings with the families.
    bengaliNames: 'সায়নী ও প্রত্যূষ',
    omMantraBn: 'ওঁ প্রজাপতয়ে নমঃ',
    omMantraEn: 'Om Prajapataye Namah',
    hashtag: '#SayaneeWedsPratyush',
    brideParents: 'Daughter of Mr. Subal Chandra Das & Mrs. Keya Das',
    groomParents: 'Son of Mr. Pinaki Bhowmik & Mrs. Nibedita Bhowmik',
    tagline: 'Together in Kolkata',
    dateRange: '16 February 2027',
    weddingDateLabel: '16 February 2027',
    city: 'Kolkata',
    ceremonyISO: '2027-02-16T17:30:00+05:30',
    whatsappNumber: '917598933718',
    // Self-hosted in /public — faststart AAC (.m4a) for instant streaming & small size.
    musicUrl: './wedding-song.m4a',
    musicLabel: 'Wedding Song',
    shankhaUrl: './shankha.mp3',
  },
  poem: {
    eyebrow: 'Together with their families',
    title: 'Shubho Biye',
    quote:
      '“Your presence, love and blessings will make our celebration truly special.”',
  },
  events: [
    {
      id: 'wedding',
      startISO: '2027-02-16T17:30:00+05:30',
      endISO: '2027-02-17T00:00:00+05:30',
      number: 'শুভ বিবাহ',
      eyebrow: 'শুভদৃষ্টি ও মালাবদল · The Sacred Vows',
      title: 'Shubho Biye',
      date: 'Tuesday, 16 February 2027',
      time: '5:30 PM onwards',
      muhurat: 'Shubh Muhurat: 5:30 PM onwards',
      venue: 'Heera Garden',
      address: '827, Tagore Park, E.M. Bypass, Kolkata – 700039',
      city: 'Kolkata',
      description:
        'A spirited Bor Jatri arrival, Boron, Shubho Drishti behind betel leaves, Saat Paak, Mala Bodol, sacred Sindoor Daan, and a celebratory Feast.',
      revealType: 'shobha',
      mapsUrl: 'https://maps.app.goo.gl/zk1GRk73omtgCBjx8',
      directionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=Heera+Garden,+827+Tagore+Park,+E.M.+Bypass,+Kolkata,+West+Bengal+700039&travelmode=driving&dir_action=navigate',
      qrUrl: './venue-qr.svg',
    },
  ],
  ceremonyTimeline: [
    {
      time: '5:30 PM',
      title: 'Bor Jatri & Boron',
      bengali: 'বরযাত্রী ও বরণ',
      detail: 'Shubh Muhurat begins 5:30 PM onwards; welcoming the groom with Shankha, Uludhwani & traditional Aarti.',
    },
    {
      time: '6:30 PM onwards',
      title: 'Shubho Drishti & Saat Paak',
      bengali: 'শুভদৃষ্টি ও সাতপাক',
      detail: 'Seven circles around the groom & the auspicious first glance behind betel leaves.',
    },
    {
      time: '7:30 PM',
      title: 'Mala Bodol & Sindoor Daan',
      bengali: 'মালাবদল ও সিঁদুরদান',
      detail: 'Exchange of fragrant floral garlands & sacred vermilion blessing.',
    },
    {
      time: '7:00 PM onwards',
      title: 'Feast',
      bengali: 'প্রীতিভোজ',
      detail: 'Traditional Bengali delicacies across veg & non-veg spreads, with the essence of Bengal winter and Nolen Gur sweets.',
    },
  ],
  gallery: [
    {
      id: '01',
      location: 'Pondicherry',
      title: 'Where It Started',
      subtitle: 'Where college days in Pondicherry sparked a lifelong story',
      variant: 'lakeside-vows',
      image: null,
      photos: ['./photos/pondicherry-1.jpg'],
    },
    {
      id: '02',
      location: 'The Proposal',
      title: 'The Proposal',
      subtitle: 'A quiet promise to remember forever',
      variant: 'starlit-terrace',
      image: null,
      photos: ['./photos/proposal-1.jpg'],
    },
    {
      id: '03',
      location: 'Pre-Wedding',
      title: 'A Story to Tell, A Moment to Cherish',
      subtitle: 'Moments before forever begins',
      variant: 'floral-kalash',
      image: null,
      photos: ['./photos/prewedding-1.jpg'],
    },
  ],
  quiz: [
    {
      q: 'On which evening do Sayanee & Pratyush tie the knot?',
      options: ['14 February', '16 February', '17 February'],
      answer: 1,
      yes: 'Spot on! Tuesday, 16 February 2027, 5:30 PM onwards.',
      no: 'So close! It is Tuesday, 16 February 2027, 5:30 PM onwards.',
    },
    {
      q: 'What is the official wedding hashtag?',
      options: ['#SayaneeWedsPratyush', '#KolkataBiye2027', '#ShubhoBiyeVows'],
      answer: 0,
      yes: 'Yes! Share your candid moments with #SayaneeWedsPratyush.',
      no: 'It is #SayaneeWedsPratyush!',
    },
    {
      q: 'Where did Sayanee & Pratyush first meet?',
      options: ['Kolkata', 'Pondicherry', 'Asansol'],
      answer: 1,
      yes: 'Pondicherry! Where it all started back in college.',
      no: 'It all began in Pondicherry during college!',
    },
  ],
  concierge: [
    {
      label: 'Culinary Note',
      value: 'Veg & Non-Veg Bengali Feasts',
      detail: 'Traditional Bengali delicacies across veg and non-veg spreads, celebrating the essence of Bengal winter with authentic Nolen Gur sweets.',
    },
    {
      label: 'February Weather',
      value: '25°C Days · 13°C Nights',
      detail: 'Crisp Bengal winter evenings and pleasant weather—carry a light shawl.',
    },
    {
      label: 'Travel to Kolkata',
      value: 'Air, Rail, Metro & Bus',
      detail:
        'Netaji Subhas Chandra Bose International Airport (CCU), Howrah, Kolkata and Sealdah railway stations offer convenient connectivity to Heera Garden. The nearest metro station is VIP Bazar (Orange Line), and the nearest bus stop is Tagore Park on E.M. Bypass, near Croma.',
    },
  ],
};
