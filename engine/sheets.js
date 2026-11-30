// Character sheets (2560x1600) + transparent pose PNGs (1080x1920). Run: node sheet.js <name> [--png]
const SW = 2560, SHH = 1600;
const SHEETS = {
  jambavan: {
    title: 'जाम्बवान जी · Character Sheet', file: 'Jambavan',
    poses: [['अभय मुद्रा · वृद्ध', t => JAMBAVAN(t)], ['सहज मुद्रा · गदा', t => JAMBAVAN(t, { pose: 'relaxed' })], ['युवा रूप', t => JAMBAVAN(t, { old: false })]],
    face: t => JAMBAVAN(t), faceBox: '-190 -1110 380 370',
    palette: [['Fur · elder', '#5C4C42'], ['Mane & beard', '#C8C0B6'], ['Fur · young', '#4A2E1E'], ['Muzzle · young', '#B88E66'], ['Dhoti · maroon', '#7A1A2A'], ['Uttariya · saffron', '#F59A1A'], ['Eyes · amber', '#9A5A1A'], ['Gada & crown · gold', '#F6C850']],
  },
  hanuman: {
    title: 'हनुमान जी · Character Sheet', file: 'Hanuman',
    poses: [['अभय मुद्रा · गदा', t => HANUMAN(t)], ['नमस्ते · राम भक्ति', t => HANUMAN(t, { pose: 'namaste', gada: false })], ['तेल की कटोरी', t => HANUMAN(t, { pose: 'relaxed', bowl: true })]],
    face: t => HANUMAN(t, { gada: false }), faceBox: '-150 -1120 300 330',
    palette: [['Fur · creamy ivory', '#F2E2C2'], ['Muzzle · peach', '#F6C6A0'], ['Hair · black', '#120C1E'], ['Dhoti · red-saffron', '#E8541E'], ['Sindoor tilak', '#FF6A1A'], ['Rudraksha', '#6A2C14'], ['Gada & crown · gold', '#F6C850'], ['Glow · gold', '#FFD24A']],
  },
  shani: {
    title: 'शनि देव · Character Sheet', file: 'Shani',
    poses: [['अभय मुद्रा · खड्ग', t => SHANI(t)], ['बंदी · लंका का कारागार', t => SHANI(t, { chained: true, pose: 'relaxed', lid: .55, glow: false })], ['आशीर्वाद · नमस्ते', t => SHANI(t, { pose: 'namaste', sword: false })], ['वाहन · काक', t => `<g transform="translate(0,-260) scale(2.4)">${CROW(t)}</g>`]],
    face: t => SHANI(t, { sword: false }), faceBox: '-170 -1160 340 400',
    palette: [['Skin · नीलांजन sapphire', '#24346A'], ['Dhoti · royal blue', '#1C3584'], ['Uttariya · night navy', '#1C1E3C'], ['Belt · indigo', '#34206A'], ['Crown gem · sapphire', '#2A6AE8'], ['Hair & beard', '#0A0814'], ['Khadga · blue steel', '#A8C0E8'], ['Glow · blue', '#6AAEFF']],
  },
  jagannath: {
    title: 'श्री जगन्नाथ · रत्न सिंहासन विग्रह', file: 'Jagannath_Murtis',
    poses: [['सुदर्शन जी', t => `<g transform="translate(0,-40) scale(1.0)">${SUDARSHAN()}</g>`], ['बलभद्र जी', t => DEITY('balabhadra')], ['देवी सुभद्रा', t => DEITY('subhadra')], ['प्रभु जगन्नाथ', t => DEITY('jagannath')]],
    face: t => DEITY('jagannath'), faceBox: '-330 -1180 660 760',
    palette: [['Jagannath · black', '#121320'], ['Balabhadra · white', '#F2EEE4'], ['Subhadra · yellow', '#F6C430'], ['Sudarshan · red', '#D2241A'], ['Eye rim · red', '#D4141E'], ['Silk · yellow', '#F2B81E'], ['Garland · marigold', '#FF9A1E'], ['Ornaments · gold', '#F6C850']],
  },
  daitapati: {
    title: 'दैतापति सेवक · कारीगर · पुजारी', file: 'Jagannath_Sevaks',
    poses: [['दैतापति · आज्ञा माला', t => DAITAPATI(t, { pose: 'relaxed', prop: holdMala })], ['दैतापति · शोक (मुंडन)', t => DAITAPATI(t, { shaved: true, pose: 'namaste', smile: -.8 })], ['विश्वकर्मा कारीगर', t => CARVER(t)], ['पुजारी · सोने की कुल्हाड़ी', t => PRIEST(t, { pose: 'relaxed', prop: holdAxe('gold') })]],
    face: t => DAITAPATI(t), faceBox: '-170 -1080 340 360',
    palette: [['Sevak skin · Odia', '#9A6038'], ['Dhoti · white', '#F2EEE4'], ['Carver cloth · ochre', '#C87A1E'], ['Priest shawl · saffron', '#F59A1A'], ['Tilak', '#D41A2A'], ['Rudraksha', '#6A2C14'], ['Axe · gold', '#F6C850'], ['Marigold', '#FF9A1E']],
  },
  jagflash: {
    title: 'कथा के पात्र · नीलमाधव और इंद्रद्युम्न', file: 'Jagannath_Legend_Cast',
    poses: [['शबर राजा विश्वावसु', t => VISHWAVASU(t, { pose: 'abhaya' })], ['ललिता', t => LALITA(t)], ['राजा इंद्रद्युम्न', t => INDRADYUMNA(t, { pose: 'abhaya' })], ['रानी गुंडिचा', t => GUNDICHA(t)]],
    face: t => INDRADYUMNA(t), faceBox: '-170 -1120 340 400',
    palette: [['Sabara skin', '#603C22'], ['Vishwavasu band', '#C8401E'], ['Lalita sari · green', '#1E7A40'], ['King robe · red', '#C8401E'], ['Queen sari · red', '#B8182A'], ['King skin · fair', '#E4B48A'], ['Crown · gold', '#F6C850'], ['Feather', '#E8D4A0']],
  },
  ravan: {
    title: 'रावण · Character Sheet', file: 'Ravan',
    poses: [['दशानन · चंद्रहास', t => RAVAN(t)], ['अभिमान', t => RAVAN(t, { pose: 'namaste' })]],
    face: t => RAVAN(t), faceBox: '-470 -1180 940 420',
    palette: [['Skin · dusky', '#744A34'], ['Hair & moustache', '#0A0608'], ['Armour', '#2E3550'], ['Dhoti · black-maroon', '#2A0E14'], ['Uttariya · red', '#C8401E'], ['Eyes · red-brown', '#6A1A0A'], ['Tripundra', '#F4F0E8'], ['Crowns · gold', '#F6C850']],
  },
  vaman: {
    title: 'वामन देव · सहायक पात्र', file: 'Vaman_Cast',
    poses: [['वामन देव', t => VAMAN(t)], ['वानर सेना', t => VANARA(t, { seed: 1 })], ['वानर सेना', t => VANARA(t, { seed: 2, pose: 'abhaya' })], ['असुर', t => ASURA(t)]],
    face: t => VAMAN(t), faceBox: '-260 -1440 520 560',
    palette: [['Vaman · blue skin', '#3460C0'], ['Vaman · white dhoti', '#F2EEE4'], ['Chhatri · straw gold', '#C8902E'], ['Vanara fur', '#82603A'], ['Vanara dhoti', '#E8701A'], ['Asura skin', '#3E5058'], ['Asura robe', '#C8401E'], ['Gold', '#F6C850']],
  },
};
function sheetSVG(name, t = 1.2) {
  const S = SHEETS[name], n = S.poses.length, colW = 1640 / n, sc = n > 3 ? .78 : .92;
  UID = 0;
  let poses = '';
  S.poses.forEach(([label, fn], i) => {
    const x = 90 + colW * (i + .5);
    poses += `<circle cx="${x}" cy="820" r="440" fill="url(#kAura)" opacity=".22"/>${place(x, 1420, sc, fn(t))}
      <text x="${x}" y="1520" text-anchor="middle" font-family="Mukta" font-weight="800" font-size="46" fill="#FFF4D8" stroke="#14183A" stroke-width="6" paint-order="stroke">${label}</text>`;
  });
  const fx = 1800, fy = 190, fw = 680, fh = 680;
  const face = `<rect x="${fx - 8}" y="${fy - 8}" width="${fw + 16}" height="${fh + 16}" rx="26" fill="url(#gold)"/><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="20" fill="#1C1640"/>
    <svg x="${fx}" y="${fy}" width="${fw}" height="${fh}" viewBox="${S.faceBox}" preserveAspectRatio="xMidYMid slice">${S.face(t)}</svg>`;
  const pal = S.palette.map(([lab, hex], i) => { const y = 950 + i * 70; return `<rect x="${fx}" y="${y}" width="64" height="46" rx="8" fill="${hex}" stroke="#F6C850" stroke-width="2"/><text x="${fx + 86}" y="${y + 34}" font-family="Mukta" font-weight="600" font-size="34" fill="#F2EAD8">${lab} · ${hex}</text>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SW}" height="${SHH}" viewBox="0 0 ${SW} ${SHH}">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${typeof shdefs === 'function' ? shdefs() : ''}${typeof jgdefs === 'function' ? jgdefs() : ''}
    <radialGradient id="shBg" cx=".4" cy=".45" r=".8"><stop offset="0" stop-color="#2A2050"/><stop offset="1" stop-color="#0E0A22"/></radialGradient><rect width="${SW}" height="${SHH}" fill="url(#shBg)"/>
    <text x="1280" y="130" text-anchor="middle" font-family="Yatra One" font-size="96" fill="#F5C542" stroke="#14183A" stroke-width="8" paint-order="stroke">${S.title}</text>
    ${poses}${face}${pal}</svg>`;
}
function poseSVG(name, i, t = 1.2) {
  UID = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${defs()}${kdefs()}${mdefs()}${skinDefs()}${jdefs()}${typeof shdefs === 'function' ? shdefs() : ''}${typeof jgdefs === 'function' ? jgdefs() : ''}${place(540, 1800, 1.12, SHEETS[name].poses[i][1](t))}</svg>`;
}
window.drawSheet = name => { document.body.innerHTML = sheetSVG(name); };
window.drawPose = (name, i) => { document.body.innerHTML = poseSVG(name, i); };
