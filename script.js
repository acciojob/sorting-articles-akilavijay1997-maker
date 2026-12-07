//your JS code here. If required.
const bands = ['The Plot in You', 'The Devil Wears Prada', 'Pierce the Veil', 'Norma Jean', 'The Bled', 'Say Anything', 'The Midway State', 'We Came as Romans', 'Counterparts', 'Oh, Sleeper', 'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'];

// 1. 'a', 'an', 'the' va eduthudu
function strip(bandName) {
  return bandName.replace(/^(a |an |the )/i, '').trim();
}

// 2. Strip panna name-a vechu sort pannu
const sortedBands = bands.sort((a, b) => strip(a) > strip(b) ? 1 : -1);

// 3. #band ul-la li-a podu
document.querySelector('#band').innerHTML =
  sortedBands.map(band => `<li>${band}</li>`).join('');