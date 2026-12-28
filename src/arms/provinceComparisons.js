// The sheets supplied with these SVGs can be compared directly. For a print
// from a different edition the frame fits the overall silhouette only.
const supplied = (image, rect, width, height) => ({
  label: 'Compare with supplied picture', image,
  ...(rect && { crop: { rect, width, height } })
})

const print = (year, frame) => ({
  label: 'Compare with the ' + year + ' report',
  image: 'arms-review-2026-12-27/museum-' + year + '.png', frame,
  url: 'https://rbcm.ca/wp-content/uploads/2025/07/annual_report_' + year + '.pdf#page=1'
})

const blazon = (year, frame) => ({
  label: 'Compare with The Blazon', image: 'arms-review-2026-12-27/blazon-' + year + '.jpeg',
  frame, url: 'https://bc-yukon.heraldry.ca/archives/blazon/issues/Blazon-2012-2-Winter.pdf#page=3'
})

export const provinceComparisons = {
  3: [{
    label: 'Compare with the colour manuscript',
    image: 'arms-review-2026-12-27/lorne-e010767157.jpg',
    crop: { rect: [18, 3, 624, 620], width: 687, height: 1024 },
    url: 'https://www.flickr.com/photos/lac-bac/32652584240/'
  }],
  7: [
    {
      label: 'Compare with the complete panel · Makaristos',
      image: 'arms-acquisition-2026-11-16/assets/provincial/bc-1895-window-makaristos.jpg',
      crop: { rect: [212, 0, 2560, 2160], width: 3072, height: 2304 }
    },
    {
      label: 'Compare with the Assembly’s photograph',
      image: 'arms-review-2026-12-27/jubilee-panel.jpg',
      frame: [800, 440, 138.8, -.124, 507.927, 434.853, .006179, -.011295],
      url: 'https://www.leg.bc.ca/sites/default/files/images/DYL/place/DiamondJubilee02.jpg'
    },
    {
      label: 'Check the lower rose and scroll',
      image: 'arms-review-2026-12-27/jubilee-detail.jpg',
      frame: [800, 534, -461.894, -790.582, 1744.023, 1365.919, -.022658, .016638],
      url: 'https://www.leg.bc.ca/sites/default/files/images/DYL/place/DiamondJubilee11.jpg'
    }
  ],
  8: [{
    label: 'Compare with the Assembly’s photograph',
    image: 'arms-review-2026-12-27/chair-relief.jpg',
    crop: { rect: [211, 54, 386, 469], width: 800, height: 546 },
    frame: [386, 469, 8.143, 8.579, 363.929, 467.871, .003726, -.004675],
    url: 'https://www.leg.bc.ca/sites/default/files/images/DYL/place/Chair%201.jpg'
  }],
  11: [print(1940, [350, 248, 24.76, 5.97, 319.94, 233.82])],
  22: [blazon(1987, [428, 473, -2.52, 4.44, 423.53, 466.23])],
  29: [{ label: 'Compare with layout F in the guide', catalogue: true, frame: [426, 363, -3, 3, 318, 354] }],
  30: [{
    label: 'Compare with the arms in layout G', catalogue: true,
    crop: { rect: [2, 14, 340, 343], width: 801, height: 363 }, frame: [340, 343, -.5, -.5, 340.5, 343.5]
  }],
  33: [
    supplied('arms-reconstructions-2026-11-27/colour-ornate/supplied-reference.png'),
    blazon(1906, [500, 466, 21.21, 15.18, 447.49, 443.82])
  ],
  34: [
    supplied('arms-reconstructions-2026-11-27/monochrome-engraved/Original-reference.png', [44, 80, 1240, 1008], 1332, 1181),
    print(1942, [322, 260, 14.45, 15.94, 290.32, 232.91]),
    print(1944, [342, 268, 26.57, 19.54, 290.35, 232.80])
  ],
  36: [supplied('arms-reconstructions-2026-11-27/beanlands-colour/source-comparison.png', [20, 90, 1470, 1070], 3020, 1210)],
  37: [
    supplied('arms-reconstructions-2026-12-01/hatched-line/reference/supplied-reference.jpg', [285, 250, 1355, 1180], 2048, 1835),
    print(1950, [361, 300, 21.59, 14.34, 304.40, 267.23]),
    print(1968, [320, 275, 11.57, 12.10, 286.16, 248.01])
  ]
}
