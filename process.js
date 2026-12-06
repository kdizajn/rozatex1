const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function processImages() {
  const inputDir = '/home/kdizajn/projects/rozatex1/sortirano';
  const outputDir = '/home/kdizajn/projects/rozatex1/public/images/proizvodi';
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  const categories = fs.readdirSync(inputDir).filter(f => fs.statSync(path.join(inputDir, f)).isDirectory());

  let products = [];
  let idCounter = 1;

  const categoryNames = {
    'dresovi': 'Dresovi i sportska oprema',
    'duksevi': 'Duksevi',
    'majice': 'Majice',
    'radna_odela': 'Radna odela i kecelje',
    'trenerke': 'Trenerke i šorcevi',
    'tkanine_i_rolne': 'Tkanine i rolne',
    'vez_i_stampa': 'Vez i štampa',
    'rolke': 'Rolke',
    'ostalo': 'Ostalo'
  };

  for (const cat of categories) {
    const catPath = path.join(inputDir, cat);
    const files = fs.readdirSync(catPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    
    for (const file of files) {
      const ext = path.extname(file);
      const baseName = path.basename(file, ext);
      const newFileName = `${baseName}.webp`;
      const inputFilePath = path.join(catPath, file);
      const outputFilePath = path.join(outputDir, newFileName);

      try {
        await sharp(inputFilePath)
          .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80 })
          .toFile(outputFilePath);
      } catch (err) {
        console.error(`Error processing ${file}:`, err);
      }

      let cleanName = baseName.replace(/^[a-z]+_/, '').replace(/_\d+$/, '');
      let titleParts = cleanName.split('_').filter(Boolean);
      let title = titleParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      if (!title || title.length < 2) title = 'Proizvod ' + idCounter;

      products.push({
        id: idCounter++,
        title: title,
        category: cat,
        categoryName: categoryNames[cat] || cat,
        image: `/images/proizvodi/${newFileName}`,
        description: `Visokokvalitetan tekstilni proizvod iz kategorije ${categoryNames[cat] || cat}. Rožatex - Proizvodnja i prodaja tekstila.`
      });
    }
  }

  const dataDir = '/home/kdizajn/projects/rozatex1/src/data';
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2));
  console.log(`Successfully generated ${products.length} products in products.json`);
}

processImages();
