// ─────────────────────────────────────────────────────────────
// All listings live here. This is the only file to edit.
//
// To add a listing: copy one block below, change the fields, put the
// photos in public/img/listings/<slug>/ and run `npm run dev` or
// `npm run build`. That regenerates the cards on the home page, the
// listing's own page at /listings/<slug>/ and the sitemap.
//
// status: 'current' shows under Current listings, 'past' under Past listings.
// Newest first: the order here is the order on the site.
// ─────────────────────────────────────────────────────────────

export const listings = [
  {
    slug: '19-23-ditmars-blvd-2b',
    status: 'current',
    tag: 'For rent · 2 bed',
    price: 3600,
    period: 'mo',
    title: '19-23 Ditmars Blvd #2B',
    street: '19-23 Ditmars Blvd',
    unit: '2B',
    neighborhood: 'Ditmars, Astoria',
    zip: '11105',
    chips: ['2 bed · 1 bath', 'Heat & hot water incl.', 'Near Astoria Park', '12-month lease'],
    summary:
      'A sunny 2-bedroom on Ditmars Blvd, moments from Astoria Park, with a large living room, a separate eat-in kitchen with dishwasher, hardwood floors and heat and hot water included.',
    description: [
      'A bright, spacious 2-bedroom just moments from Astoria Park, right on Ditmars Blvd with its cafes, restaurants and nightlife.',
      'The large living room has plenty of space to relax and entertain, and the separate eat-in kitchen has a dishwasher. Both bedrooms are generously sized: the primary easily fits a king bed and the second fits a queen.',
      'Hardwood floors run throughout, and two very deep hallway closets give you extra storage. Heat and hot water are included.',
    ],
    facts: [
      ['Bedrooms', '2 (king- and queen-sized)'],
      ['Bathrooms', '1 full'],
      ['Kitchen', 'Separate eat-in, with dishwasher'],
      ['Storage', '2 deep hallway closets'],
      ['Lease', '12 months'],
      ['Utilities', 'Heat and hot water included'],
    ],
    beds: 2,
    baths: 1,
    photos: [
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/eb247800-76e9-4eac-bc5d-d5377f8ab3de', 'Living room with hardwood floors and doorways to both bedrooms'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/1276ef8b-c854-4f24-b706-7ac9874ea185', 'Eat-in kitchen with refrigerator and window'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/59892584-b67f-4155-afa6-aa35d87b9e0b', 'Kitchen with wood cabinets, gas stove and dishwasher'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/d2bb1e5f-73b6-4e8c-a450-0e301d9b3c18', 'Full bathroom with tub and tile'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/54bd41fd-c62a-4885-9ba9-7e8d4afccab2', 'Bedroom with hardwood floors and a window'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/8f00b609-f7a1-45b3-850e-3c39ceb74ff3', 'Primary bedroom with wall molding and a ceiling fan'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/7a2477c0-9874-4ad4-8f8e-ca56f3cc41f7', 'Second bedroom with a large window and ceiling fan'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/5d06493f-2c46-4c74-92a1-54170f451841', 'Bedroom looking toward its closet and the hallway'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/0a28c921-6043-418d-9e08-7a8235350e43', 'Entry hallway leading to the living room'],
      ['https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/61d7cb9c-bfd3-4f1e-8d10-a7cdaded44ca', 'Two deep hallway closets'],
    ],
    link: ['View on Modern Spaces', 'https://modernspaces.com/properties/19-23-ditmars-blvd-2b'],
  },
  {
    slug: '18-28-21st-rd-2b',
    status: 'current',
    tag: 'For rent · 2 bed',
    price: 3500,
    period: 'mo',
    title: '18-28 21st Rd #2B',
    street: '18-28 21st Rd',
    unit: '2B',
    neighborhood: 'Astoria',
    zip: '11105',
    chips: ['2 bed · 2 bath', '~1,100 sq ft', '2 balconies', 'Available now'],
    summary:
      'A 2-bed, 2-bath apartment half a block from the boardwalk and Astoria Park, with two private balconies, an ensuite primary bath and walk-in closets in both bedrooms.',
    description: [
      'A bright 2-bedroom, 2-bathroom apartment of about 1,100 sq ft, half a block from the boardwalk and Astoria Park.',
      'The primary bedroom has its own ensuite bath and a walk-in closet, and the second bedroom has a walk-in closet too. Hardwood floors run throughout, with a separate kitchen, a big living room and two private balconies.',
      'The shops and restaurants of Ditmars Blvd and 21st Street are close by.',
    ],
    facts: [
      ['Bedrooms', '2'],
      ['Bathrooms', '2 full'],
      ['Size', '~1,100 sq ft'],
      ['Outdoor space', '2 private balconies'],
      ['Lease', '12 months'],
      ['Utilities', 'Not included'],
      ['Available', 'Now'],
    ],
    beds: 2,
    baths: 2,
    photos: [
      ['/img/listings/18-28-21st-rd-2b/01.webp', 'Living room with hardwood floors, balcony doors and the open kitchen'],
      ['/img/listings/18-28-21st-rd-2b/02.webp', 'Living room looking toward the kitchen and bedrooms'],
      ['/img/listings/18-28-21st-rd-2b/03.webp', 'Full bathroom with tub and blue tile'],
      ['/img/listings/18-28-21st-rd-2b/04.webp', 'Separate kitchen with white cabinets and gas stove'],
      ['/img/listings/18-28-21st-rd-2b/05.webp', 'Hallway leading to both bedrooms'],
      ['/img/listings/18-28-21st-rd-2b/06.webp', 'Second bedroom with a door to a balcony'],
      ['/img/listings/18-28-21st-rd-2b/07.webp', 'Walk-in closet'],
      ['/img/listings/18-28-21st-rd-2b/08.webp', 'Primary bedroom with sliding doors to a balcony'],
      ['/img/listings/18-28-21st-rd-2b/09.webp', 'Primary bedroom ensuite bathroom'],
    ],
    link: ['View on Modern Spaces', 'https://modernspaces.com/properties/18-28-21st-rd-2b'],
  },
  {
    slug: '23-38-29th-st-3',
    status: 'current',
    tag: 'For rent · Room',
    price: 1250,
    period: 'mo',
    title: '23-38 29th St #3',
    street: '23-38 29th St',
    unit: '3',
    neighborhood: 'Ditmars, Astoria',
    zip: '11105',
    chips: ['Private room in a 4-bed', '110 sq ft', '2 min to N/W', 'Available Dec 14'],
    summary:
      'A private bedroom in a shared 4-bedroom apartment, with a mirrored closet, tile floors and a window A/C. About a 2-minute walk to the Astoria–Ditmars Blvd station.',
    description: [
      'A private bedroom in a shared 4-bedroom apartment, with a built-in mirrored sliding-door closet, tile floors and a window A/C.',
      'The shared space is furnished, with 3 housemates and 1 dog. It\u2019s about a 2-minute walk to the Astoria\u2013Ditmars Blvd station.',
    ],
    facts: [
      ['Type', 'Private room in a 4-bedroom'],
      ['Size', '110 sq ft'],
      ['Housemates', '3, plus 1 dog'],
      ['Lease', '12 months'],
      ['Utilities', '1/4 of electric'],
      ['Available', 'Dec 14'],
    ],
    beds: 1,
    photos: [
      ['https://photos.zillowstatic.com/fp/eb0ecd88b142b7f3730d1c6540b053f4-cc_ft_960.jpg', 'Private bedroom with a mirrored closet and tile floors'],
    ],
    link: ['View on Zillow', 'https://www.zillow.com/homedetails/23-38-29th-St-3-Astoria-NY-11105/467008743_zpid/'],
  },
  {
    slug: '23-38-29th-st-1',
    status: 'past',
    tag: 'Rented',
    price: 1600,
    period: 'mo',
    title: '23-38 29th St #1',
    street: '23-38 29th St',
    unit: '1',
    neighborhood: 'Ditmars, Astoria',
    zip: '11105',
    chips: ['Largest of 4 bedrooms', '176 sq ft', '1 block to N/W'],
    summary:
      'A bright private room in a quiet two-family house, with room for a king bed, desk and dresser. Near Astoria Park and Ditmars restaurants.',
    description: [
      'A bright private room in a quiet two-family house, with room for a king bed, desk and dresser.',
      'Shared kitchen, bath and living area with 3 housemates and 1 dog. Near Astoria Park and Ditmars restaurants.',
    ],
    facts: [
      ['Type', 'Private room, largest of 4 bedrooms'],
      ['Size', '176 sq ft'],
      ['Lease', '12 months'],
      ['Utilities', 'Split'],
    ],
    beds: 1,
    photos: [['/img/listings/23-38-29th-st.webp', 'Bright bedroom with a large window and tile floors']],
    link: ['View on Zillow', 'https://www.zillow.com/homedetails/23-38-29th-St-1-Astoria-NY-11105/466800228_zpid/'],
  },
];
