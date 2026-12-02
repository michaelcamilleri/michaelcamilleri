const maps = destination => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
const places = [
  ['hotel', 'Hotel Paradox, Autograph Collection', 'Booked · 611 Ocean Street, Santa Cruz. Standard check-in starts at 4 pm and checkout is by noon. Marriott lists a $75 pet fee per stay.', '611 Ocean Street Santa Cruz CA', 'https://www.marriott.com/en-us/hotels/sjcak-hotel-paradox-autograph-collection/overview/'],
  ['endless-quest', 'Endless Quest Roasters', 'Small-batch specialty coffee and single-origin pour-overs at 47C Tamal Vista Blvd, Corte Madera, just off US-101. Saturday hours: 7 am–4 pm.', 'Endless Quest Roasters 47C Tamal Vista Blvd Corte Madera CA', 'https://www.endlessquestroasters.com/locations'],
  ['verve', 'Verve · 41st Avenue', 'The original café at 816 41st Avenue. Stop for a pour-over and take home some beans. Verve lists 7 am–6 pm daily.', '816 41st Avenue Santa Cruz CA', 'https://www.vervecoffee.com/pages/locations'],
  ['redwoods', 'Henry Cowell Redwoods', 'An old-growth grove walk. Dogs can use select trails, but the Redwood Grove Loop excludes pets. Check trail notices before going.', 'Henry Cowell Redwoods State Park day use area Felton', 'https://www.parks.ca.gov/?page_id=546'],
  ['madson', 'Madson Wines', 'Westside tasting room at 328 Ingalls Street, Suite G. Five-wine flight for $30 per person. On December 5 the tasting room closes to non-club members at 5 pm for its winter release party. Reservations are recommended.', '328 Ingalls Street Suite G Santa Cruz CA', 'https://www.madsonwines.com/visit-1'],
  ['capitola', 'Capitola Village', 'Colorful seaside houses, independent shops and a waterfront stroll. A Sunday morning stop on either plan.', 'Capitola Village Capitola CA'],
  ['bridges', 'Natural Bridges State Beach', 'Sea arch and seasonal monarchs. The park closes at sunset. Dogs are allowed in parking lots and picnic areas only.', 'Natural Bridges State Beach Santa Cruz', 'https://www.parks.ca.gov/?page_id=541'],
  ['west-cliff', 'West Cliff Drive', 'Coastal promenade and surfing views. Try the Steamer Lane overlook if you want a short stop before the parade.', 'Steamer Lane Santa Cruz CA'],
  ['bad-animal', 'Bad Animal', 'Independent bookshop, wine bar and dinner candidate. Check the restaurant’s current service and menu.', 'Bad Animal Santa Cruz', 'https://www.badanimalbooks.com/'],
  ['avanti', 'Avanti', 'Seasonal Italian cooking on the Westside. A Saturday dinner candidate. Check the menu, hours and availability.', 'Avanti Restaurant Santa Cruz', 'https://www.avantisantacruz.com/'],
  ['venus', 'Venus Spirits', 'Craft cocktails and food at the Westside kitchen, 200 High Road. Check hours for a late stop.', '200 High Road Santa Cruz CA', 'https://www.venusspirits.com/vsckwestside'],
  ['outlets', 'San Francisco Premium Outlets', 'Sunday’s Livermore stop. Use the directory and deals links to plan your round of shops.', '2774 Livermore Outlets Drive Livermore CA', 'https://www.premiumoutlets.com/outlet/san-francisco/stores']
];
const windsor = maps('Windsor CA');
const arrival = maps('Santa Cruz CA');
const sunset = ['4:30 pm', 'Head to the harbor for sunset (4:51 pm)', '#parade', 'Allow time for parade crowds and parking'];
const parade = ['5:30 pm', 'Lighted Boat Parade', '#parade'];
const cocktails = ['9:30 pm', 'Optional cocktails', '#venus'];
const sundayAfternoon = [
  ['10:15 am', 'Check out and depart', '#hotel'],
  ['Noon', 'Livermore outlets', '#shopping'],
  ['1:30 pm', 'Lunch at or near the outlets'],
  ['4:00 pm', 'Leave for Windsor', windsor],
  ['6:00–6:30 pm', 'Estimated arrival home']
];
const plans = [
  {
    id: 'a',
    note: 'One hotel night and no Friday rush-hour drive. Pack on Friday evening for an early Saturday departure and a relaxed morning on the coast.',
    days: [
      ['Saturday', 'December 5', [
        ['7:30 am', 'Leave Windsor', arrival, 'Pack everything on Friday evening'],
        ['8:30 am', 'Coffee at Endless Quest Roasters', '#endless-quest', 'Corte Madera · just off US-101'],
        ['11:00–11:30 am', 'Arrive in Santa Cruz', null, 'Estimated arrival'],
        ['11:30 am', 'Scenic drive along West Cliff Drive', '#west-cliff'],
        ['Noon', 'Natural Bridges and monarch butterflies', '#bridges', 'Allow 30–45 minutes; sightings are not guaranteed'],
        ['12:45 pm', 'Lunch', null, 'Choose somewhere on the Westside near Madson'],
        ['2:15 pm', 'Wine tasting at Madson Wines', '#madson', 'Appointment to confirm'],
        ['4:00 pm', 'Check in at Hotel Paradox', '#hotel', 'If running late, head straight to the harbor and check in later'],
        sunset, parade,
        ['7:45 pm', 'Dinner', '#bad-animal', 'Bad Animal or Avanti are candidates'],
        cocktails
      ]],
      ['Sunday', 'December 6', [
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
      ['Friday', 'December 4', [
        ['4:00 pm', 'Leave Windsor', arrival],
        ['7:30–8:30 pm', 'Arrive and check in at Hotel Paradox', '#hotel', 'Traffic permitting'],
        ['Afterwards', 'Casual dinner and a drink', null, 'Check kitchen closing times']
      ]],
      ['Saturday', 'December 5', [
        ['8:30 am', 'Coffee and breakfast at Verve', '#verve'],
        ['9:30 am', 'Henry Cowell Redwoods', '#redwoods'],
        ['11:15 am', 'Scenic drive along West Cliff Drive', '#west-cliff'],
        ['11:45 am', 'Natural Bridges and monarch butterflies', '#bridges', 'Allow 30–45 minutes; sightings are not guaranteed'],
        ['12:30 pm', 'Lunch', null, 'Choose somewhere on the Westside near Madson'],
        ['2:00 pm', 'Wine tasting at Madson Wines', '#madson', 'Appointment to confirm'],
        ['3:30 pm', 'Relax at Hotel Paradox or explore downtown', '#hotel'],
        sunset, parade,
        ['7:45 pm', 'Dinner', '#avanti', 'Avanti or Bad Animal are candidates'],
        cocktails
      ]],
      ['Sunday', 'December 6', [
        ['8:30 am', 'Leisurely breakfast'],
        ['9:00 am', 'Explore Capitola Village', '#capitola'],
        ...sundayAfternoon
      ]]
    ]
  }
];
const shopping = [
  ['boss', 'BOSS', 'Charcoal wool suit · $250–350'],
  ['ferragamo', 'Ferragamo', 'Black leather Oxfords or classic loafers · $300–450'],
  ['zegna', 'Zegna', 'Understated wool trousers or knitwear · $200–400'],
  ['tods', 'Tod’s', 'Dark brown suede loafers · $200–350'],
  ['knit', 'Loro Piana and Brunello Cucinelli', 'Understated knitwear if there’s an exceptional discount'],
  ['tailoring', 'Armani, Burberry and Theory', 'Optional tailoring, wool coats and smart-casual basics'],
  ['cookware', 'Zwilling and Le Creuset', 'Optional cookware browse']
];

for (const {id, note, days} of plans) {
  document.querySelector('#plan-' + id).innerHTML = `
    <p class="plan-note">${note}</p>
    <div class="days">${days.map(([day, date, entries]) => `
      <article class="day"><header><h3>${day}</h3><span>${date}</span></header>
      <ol class="timeline">${entries.map(([time, title, href, detail]) => `
        <li><span class="time">${time}</span><div>${href ? `<a href="${href}">${title}</a>` : title}${detail ? `<small>${detail}</small>` : ''}</div></li>
      `).join('')}</ol></article>
    `).join('')}</div>`;
}

document.querySelector('#place-cards').innerHTML = places.map(([id, name, description, destination, official]) => `
  <article id="${id}" class="card"><h3>${name}</h3><p>${description}</p>
  <div class="links"><a href="${maps(destination)}" aria-label="Directions to ${name}">Directions</a>
  ${official ? `<a href="${official}" aria-label="Official website for ${name}">Official site</a>` : ''}</div></article>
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

document.querySelector('#shopping-list').innerHTML = shopping.map(([id, name, detail]) => `
  <li><label><input type="checkbox" value="${id}"><span><strong>${name}</strong><small>${detail}</small></span></label></li>
`).join('');
for (const item of document.querySelectorAll('#shopping-list input')) {
  const key = 'santa-cruz-shopping-' + item.value;
  try { item.checked = localStorage.getItem(key) === 'checked'; } catch {}
  item.addEventListener('change', () => {
    try {
      if (item.checked) localStorage.setItem(key, 'checked');
      else localStorage.removeItem(key);
    } catch {}
  });
}
