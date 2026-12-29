/* Turns text into a clip name: "In aquā est!" -> "in-aqua_-est" (a_ is a long a). */
globalThis.clipKey = t => t.normalize('NFC').toLowerCase()
  .replace(/[ā]/g, 'a_').replace(/[ē]/g, 'e_').replace(/[ī]/g, 'i_').replace(/[ō]/g, 'o_').replace(/[ū]/g, 'u_')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z_ ]/g, '').trim().replace(/ +/g, '-');
