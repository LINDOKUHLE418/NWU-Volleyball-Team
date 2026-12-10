export const siteConfig = {
  teamName: 'NWU Volleyball Team',
  universityName: 'North-West University',

  logoPath: '/images/nw-logo.png',
  heroImagePath: '/images/hero.jpg',

  whatsappLink: 'https://chat.whatsapp.com/CgOhjFn1tSR26gttsvavDV?s=cl&p=i&iam=2',

  welcomeMessage:
    'Welcome to the NWU Volleyball Team, a community of passionate volleyball players coming together to compete, grow, and represent North-West University.',

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Join Us', href: '#join' },
  ],

    about: {
    title: 'About Us',
    tagline: 'More Than a Team, We Are a Community.',
    paragraphs: [
      'The North-West University Volleyball Team was established in 2025 through the passion and determination of students who shared a common love for volleyball. What started as a small group of enthusiastic students developed into an officially recognised university team, thanks to the support and guidance of a staff member who helped the students gain university recognition.',
      'Since its establishment, the team has continued to grow, bringing together students with different backgrounds, abilities and levels of experience. We believe volleyball is more than just a sport. It is an opportunity to build friendships, develop discipline, encourage teamwork and create lasting university experiences.',
    ],
    mission:
      'Our mission is to create an inclusive and supportive volleyball environment where students can develop their sporting abilities, build confidence, strengthen teamwork and enjoy being part of a university sports community.',
    vision:
      'Our vision is to grow into a recognised and competitive university volleyball team that proudly represents North-West University, participates in sporting competitions and inspires more students to become involved in volleyball.',
    valuesTitle: 'What We Stand For',
    values: [
      { title: 'Teamwork', text: 'Building strong relationships through collaboration and mutual support.' },
      { title: 'Player Development', text: 'Encouraging students to improve their volleyball abilities and confidence.' },
      { title: 'Inclusivity', text: 'Welcoming students of different skill levels and backgrounds.' },
      { title: 'Competition', text: 'Creating opportunities to participate in tournaments and sporting events.' },
      { title: 'University Pride', text: 'Representing North-West University with commitment and sportsmanship.' },
    ],
    closingTitle: 'Be Part of Our Journey',
    closingParagraphs: [
      'Whether you are an experienced volleyball player or someone interested in learning the sport, there is an opportunity to become part of our community.',
      'Join us as we continue growing, developing our players and building a stronger volleyball culture at North-West University.',
    ],
    motto: 'One Team. One Community. One Passion.',
  },

  // Team photos: put images in client/public/images/team/ and list them here.
  // Example: { src: '/images/team/photo1.jpg', caption: 'Optional caption' }
  
  teamPhotos: [
  
    { src: '/images/team/team10.JPG', caption: 'Our first under 19 team tournament' },
  { src: '/images/team/team11.JPG', caption: 'Team bonding after a tournament' },
  { src: '/images/team/team12.JPG' , caption: 'Celebrating a win at the regional tournament' },
  { src: '/images/team/team13.JPG' , caption: 'Team bonding session' },
  { src: '/images/team/team14.JPG', caption: 'Team bonding session' },
  { src: '/images/team/team15.JPG', caption:  'Trophies' },
  { src: '/images/team/team16.JPG' },
  { src: '/images/team/team17.JPG' },
  { src: '/images/team/team18.JPG' },
  { src: '/images/team/team19.JPG' },
  { src: '/images/team/team2.jpg' , caption: 'First photo shoot as a professional team' },
  { src: '/images/team/team20.jpg' , caption: 'Tournament at Emeris ' },
  { src: '/images/team/team21.jpg' , caption: 'Tournament at Emeris ' },
  { src: '/images/team/team23.jpg' , caption: 'Tournament at Emeris ' },
  { src: '/images/team/team24.jpg' },
  { src: '/images/team/team25.JPG' },
  { src: '/images/team/team26.JPG' },
  { src: '/images/team/team28.jpg' },
  { src: '/images/team/team29.jpg' },
  { src: '/images/team/team3.jpg' },
  { src: '/images/team/team30.jpg' },
  { src: '/images/team/team31.jpg' },
  { src: '/images/team/team32.jpg' },
  { src: '/images/team/team33.jpg' },
  { src: '/images/team/team34.jpg' },
  { src: '/images/team/team36.jpg' },
  { src: '/images/team/team4.jpg' },
  { src: '/images/team/team5.jpg' },
  { src: '/images/team/team6.JPG' },
  { src: '/images/team/team7.JPG' },
  { src: '/images/team/team8.JPG' },
  { src: '/images/team/team9.JPG' },
],
  
  chat: {
    positions: [
      'Setter',
      'Outside Hitter',
      'Opposite Hitter',
      'Middle Blocker',
      'Libero',
      'Not sure yet',
    ],
    experienceLevels: ['Beginner', 'Intermediate', 'Advanced'],
    info: {
      whoCanJoin: 'NWU Students',
      howToJoin: 'Chat with us here and submit your details, then join our WhatsApp group.',
      practiceLocation: 'RAG FARM',
      practiceTimes: '16:00 - 18:00 on Mondays Till Thursdays',
      tournaments: 'Sedibeng, Emeris, NWU, and more',
      contact: '0617659354',
    },
  },

};

export const isRealLink = (link) => /^https?:\/\//.test(link);