const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

function stripHtml(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 60);
}

function truncate(text, maxLength) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).replace(/\s+\S*$/, '') + '...';
}

function cleanName(rawName) {
  if (!rawName) return '';
  let name = rawName.trim();
  // Remove promotional phrases
  name = name.replace(/[,，]?\s*買一送一/g, '');
  name = name.replace(/[,，]?\s*Best Before\s*[:：]\s*\d{2}\/\d{2,4}(油?\d*(ml)?)?/gi, '');
  name = name.replace(/[,，]?\s*Best Before\s*[:：]\s*\d{2}\/\d{2}/gi, '');
  name = name.replace(/\s+/g, ' ').trim();
  return name;
}

function parseCodeAndName(cleanedName) {
  // Try to extract leading product code like BA03038, 84093R30, NL251007
  const match = cleanedName.match(/^([A-Z0-9]{4,})(?:\s+|$)/);
  if (match) {
    const code = match[1];
    const name = cleanedName.substring(code.length).trim();
    return { code, name: name || cleanedName };
  }
  return { code: '', name: cleanedName };
}

module.exports = function() {
  const csvPath = path.join(__dirname, '../../data/product/wix_catalog_products.updated.csv');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');

  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true,
    relax_quotes: true,
    relax_column_count: true
  });

  const collectionsMap = {};
  const allProducts = [];

  for (const row of records) {
    if (row.visible && row.visible.toUpperCase() !== 'TRUE') continue;

    const rawCollection = (row.collection || 'Uncategorized').trim();
    const collectionName = rawCollection.replace(/\s+/g, ' ');

    if (!collectionName || collectionName === 'productImageUrl') continue;

    if (!collectionsMap[collectionName]) {
      collectionsMap[collectionName] = {
        name: collectionName,
        slug: slugify(collectionName),
        products: []
      };
    }

    // Get first image if multiple
    const imageFile = row.productImageUrl ? row.productImageUrl.split(';')[0].trim() : '';
    const imageUrl = imageFile ? `https://static.wixstatic.com/media/${imageFile}` : '';

    const plainDesc = stripHtml(row.description || '');
    const shortDesc = truncate(plainDesc, 140);

    const fullName = cleanName(row.name);
    const { code, name } = parseCodeAndName(fullName);

    const productSlug = slugify(fullName) || 'product';

    const product = {
      fullName: fullName,
      code: code,
      name: name || fullName,
      slug: productSlug,
      description: plainDesc,
      shortDescription: shortDesc,
      fullDescriptionHtml: row.description || '',
      image: imageUrl,
      sku: row.sku ? row.sku.trim() : ''
    };

    collectionsMap[collectionName].products.push(product);
  }

  // Convert to array, sort by product count desc
  const collections = Object.values(collectionsMap)
    .sort((a, b) => b.products.length - a.products.length);

  // Add metadata to each collection and build allProducts list
  for (const col of collections) {
    col.image = col.products[0]?.image || '';
    col.productCount = col.products.length;

    for (const product of col.products) {
      // Ensure unique slug within collection
      const existing = allProducts.filter(p => p.collection.slug === col.slug && p.slug === product.slug);
      if (existing.length > 0) {
        product.slug = `${product.slug}-${existing.length + 1}`;
      }

      product.collection = {
        name: col.name,
        slug: col.slug
      };

      allProducts.push(product);
    }
  }

  return {
    collections: collections,
    allProducts: allProducts
  };
};
