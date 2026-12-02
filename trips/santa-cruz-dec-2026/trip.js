const maps = destination => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
const places = [
  ['hotel', 'Hotel Paradox, Autograph Collection', 'Booked · 611 Ocean Street, Santa Cruz. Standard check-in starts at 4 pm and checkout is by noon.', '611 Ocean Street Santa Cruz CA', 'https://www.marriott.com/en-us/hotels/sjcak-hotel-paradox-autograph-collection/overview/'],
  ['endless-quest', 'Endless Quest Roasters', 'Small-batch specialty coffee and single-origin pour-overs at 47C Tamal Vista Blvd, Corte Madera, just off US-101. Saturday hours: 7 am–4 pm.', 'Endless Quest Roasters 47C Tamal Vista Blvd Corte Madera CA', 'https://www.endlessquestroasters.com/locations'],
  ['verve', 'Verve · 41st Avenue', 'The original café at 816 41st Avenue. Stop for a pour-over and take home some beans. Verve lists 7 am–6 pm daily.', '816 41st Avenue Santa Cruz CA', 'https://www.vervecoffee.com/pages/locations'],
  ['redwoods', 'Henry Cowell Redwoods', 'An old-growth grove walk. Check trail notices before going.', 'Henry Cowell Redwoods State Park day use area Felton', 'https://www.parks.ca.gov/?page_id=546'],
  ['madson', 'Madson Wines', 'Westside tasting room at 328 Ingalls Street, Suite G. Five-wine flight for $30 per person. Booked for Saturday, December 12 at 2 pm.', '328 Ingalls Street Suite G Santa Cruz CA', 'https://www.madsonwines.com/visit-1'],
  ['capitola', 'Capitola Village', 'Colorful seaside houses, independent shops and a waterfront stroll. A Sunday morning stop on either plan.', 'Capitola Village Capitola CA'],
  ['bridges', 'Natural Bridges State Beach', 'Sea arch and seasonal monarchs. The park closes at sunset.', 'Natural Bridges State Beach Santa Cruz', 'https://www.parks.ca.gov/?page_id=541'],
  ['west-cliff', 'West Cliff Drive', 'Coastal promenade and surfing views. Try the Steamer Lane overlook for surfing views.', 'Steamer Lane Santa Cruz CA'],
  ['boardwalk', 'Boardwalk Winter Wonderland', 'Holiday lights and festive decorations at the Santa Cruz Beach Boardwalk. Saturday, December 12, noon–7 pm. Free admission.', 'Santa Cruz Beach Boardwalk Santa Cruz CA', 'https://beachboardwalk.com/winter-wonderland/'],
  ['mentone', 'Mentone', 'David Kinch’s French and Italian Riviera-inspired restaurant at 174 Aptos Village Way. Booked for two on Saturday, December 12 at 7:45 pm.', '174 Aptos Village Way Aptos CA', 'https://www.mentonerestaurant.com/'],
  ['alley-oop', 'The Alley-Oop', 'Intimate New Orleans-inspired cocktail lounge at 320 Cedar Street, off Jazz Alley. Approximately 20–25 minutes on foot from Hotel Paradox. Open nightly 5 pm–midnight.', 'The Alley-Oop 320 Cedar Street Santa Cruz CA', 'https://www.jazzalleylounge.com/'],
  ['venus', 'Venus Spirits Cocktails & Kitchen | Westside', 'Booked for Saturday, December 12 at 12:30 pm for two, in the indoor dining room. Craft cocktails and Californian food at 200 High Road.', '200 High Road Santa Cruz CA', 'https://www.venusspirits.com/vsckwestside']
];
const windsor = maps('Windsor CA');
const arrival = maps('Santa Cruz CA');
const sunset = ['4:30 pm', 'Sunset by the beach or wharf (4:52 pm)'];
const winterWonderland = ['5:30 pm', 'Boardwalk Winter Wonderland', '#boardwalk', 'Holiday lights and festive stroll; open until 7 pm'];
const cocktails = ['10:00 pm', 'Cocktails at The Alley-Oop', '#alley-oop', 'Optional · 20–25 minutes on foot from the hotel. Alternatively, Solaire Bar at Hotel Paradox is open until 11 pm.'];
const sundayAfternoon = [
  ['10:15 am', 'Check out and depart', '#hotel'],
  ['Noon', 'Livermore outlets', '#shopping'],
  ['1:30 pm', 'Lunch at Republic Square', '#outlet-lunch', 'Across from the outlets; choose on the day'],
  ['4:00 pm', 'Leave for Windsor', windsor],
  ['6:00–6:30 pm', 'Estimated arrival home']
];
const plans = [
  {
    id: 'a',
    note: 'One hotel night and no Friday rush-hour drive. Pack on Friday evening for an early Saturday departure and a relaxed morning on the coast.',
    days: [
      ['Saturday', 'December 12', [
        ['7:30 am', 'Leave Windsor', arrival, 'Pack everything on Friday evening'],
        ['8:30 am', 'Coffee at Endless Quest Roasters', '#endless-quest', 'Corte Madera · just off US-101'],
        ['11:00–11:30 am', 'Arrive in Santa Cruz', null, 'Estimated arrival'],
        ['11:30 am', 'Scenic drive along West Cliff Drive', '#west-cliff'],
        ['Noon', 'Natural Bridges and monarch butterflies', '#bridges', 'Short visit if time permits; sightings are not guaranteed'],
        ['12:30 pm', 'Lunch at Venus Spirits', '#venus', 'Booked for two · indoor dining room'],
        ['2:00 pm', 'Wine tasting at Madson Wines', '#madson', 'Booked'],
        ['4:00 pm', 'Check in at Hotel Paradox', '#hotel', 'If running late, head straight to the waterfront and check in later'],
        sunset, winterWonderland,
        ['7:45 pm', 'Dinner at Mentone', '#mentone', 'Booked for two'],
        cocktails
      ]],
      ['Sunday', 'December 13', [
        ['8:30 am', 'Coffee at Verve', '#verve'],
        ['9:00 am', 'Explore Capitola Village', '#capitola'],
        ...sundayAfternoon
      ]]
    ]
  },
  {
    id: 'b',
    note: 'An extra hotel night and Friday traffic buy a full Saturday with time for the redwoods, coastal scenery and two dinners. Capitola stays on Sunday.',
    days: [
      ['Friday', 'December 11', [
        ['4:00 pm', 'Leave Windsor', arrival],
        ['7:30–8:30 pm', 'Arrive and check in at Hotel Paradox', '#hotel', 'Traffic permitting'],
        ['Afterwards', 'Casual dinner and a drink', null, 'Check kitchen closing times', true]
      ]],
      ['Saturday', 'December 12', [
        ['8:30 am', 'Coffee and breakfast at Verve', '#verve'],
        ['9:30 am', 'Henry Cowell Redwoods', '#redwoods', null, true],
        ['11:15 am', 'Scenic drive along West Cliff Drive', '#west-cliff'],
        ['11:45 am', 'Natural Bridges and monarch butterflies', '#bridges', 'Allow 30–45 minutes; sightings are not guaranteed'],
        ['12:30 pm', 'Lunch at Venus Spirits', '#venus', 'Booked for two · indoor dining room'],
        ['2:00 pm', 'Wine tasting at Madson Wines', '#madson', 'Booked'],
        ['3:30 pm', 'Relax at Hotel Paradox or explore downtown', '#hotel', null, true],
        sunset, winterWonderland,
        ['7:45 pm', 'Dinner at Mentone', '#mentone', 'Booked for two'],
        cocktails
      ]],
      ['Sunday', 'December 13', [
        ['8:30 am', 'Leisurely breakfast'],
        ['9:00 am', 'Explore Capitola Village', '#capitola'],
        ...sundayAfternoon
      ]]
    ]
  }
];
const shopping = [
  ['BOSS', 'Charcoal wool suit', 'For him'],
  ['Ferragamo', 'Black leather Oxfords or classic loafers', 'For him'],
  ['Zegna', 'Understated wool trousers or knitwear', 'For him'],
  ['Loro Piana and Brunello Cucinelli', 'Understated knitwear if there’s an exceptional discount', 'For him'],
  ['Armani, Burberry and Theory', 'Optional tailoring, wool coats and smart-casual basics', 'For him'],
  ['Max Mara', 'Wool coats, elegant tailoring and knitwear', 'For her'],
  ['Sandro and Maje', 'Parisian dresses, jackets and smart-casual pieces', 'For her'],
  ['Stuart Weitzman', 'Boots, elegant heels and leather shoes', 'For her'],
  ['Furla', 'Italian leather handbags', 'For her'],
  ['Gucci', 'Leather goods, loafers and understated accessories', 'For both'],
  ['Jimmy Choo', 'Elegant heels, evening shoes and boots', 'For her'],
  ['Prada', 'Shoes, bags and clothing for both of us', 'For both'],
  ['Longchamp', 'Everyday handbags and travel bags', 'For her'],
  ['Zwilling and Le Creuset', 'Optional cookware browse', 'For both']
];

for (const {id, note, days} of plans) {
  document.querySelector('#plan-' + id).innerHTML = `
    <p class="plan-note">${note}</p>
    ${id === 'b' ? '<p class="extra-key"><span aria-hidden="true"></span> Extra experiences with two nights</p>' : ''}
    <div class="days">${days.map(([day, date, entries]) => `
      <article class="day"><header><h3>${day}</h3><span>${date}</span></header>
      <ol class="timeline">${entries.map(([time, title, href, detail, extra]) => `
        <li${extra ? ' class="extra-experience"' : ''}><span class="time">${time}</span><div>${href ? `<a href="${href}"${/^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${title}</a>` : title}${detail ? `<small>${detail}</small>` : ''}${extra ? '<span class="visually-hidden"> (Two-night exclusive)</span>' : ''}</div></li>
      `).join('')}</ol></article>
    `).join('')}</div>`;
}

document.querySelector('#place-cards').innerHTML = places.map(([id, name, description, destination, official]) => `
  <article id="${id}" class="card"><h3>${name}</h3><p>${description}</p>
  <div class="links"><a href="${maps(destination)}" target="_blank" rel="noopener noreferrer" aria-label="Directions to ${name}">Directions</a>
  ${official ? `<a href="${official}" target="_blank" rel="noopener noreferrer" aria-label="Official website for ${name}">Official site</a>` : ''}</div></article>
`).join('');

const tabs = Array.from(document.querySelectorAll('[role=tab]'));
function selectTab(index, focus = false) {
  tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tabs[index].focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(index));
  tab.addEventListener('keydown', event => {
    const keyTargets = {ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: tabs.length - 1};
    if (!Object.hasOwn(keyTargets, event.key)) return;
    event.preventDefault();
    selectTab(keyTargets[event.key], true);
  });
});

document.querySelector('#shopping-list').innerHTML = shopping.map(([name, detail, audience]) => `
  <li><div class="store-heading"><strong>${name}</strong><span class="store-audience">${audience}</span></div><small>${detail}</small></li>
`).join('');
