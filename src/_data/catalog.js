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

    collectionsMap[collectionName].products.push({
      name: row.name ? row.name.trim() : '',
      description: plainDesc,
      shortDescription: shortDesc,
      image: imageUrl,
      sku: row.sku ? row.sku.trim() : ''
    });
  }

  // Convert to array, sort by product count desc
  const collections = Object.values(collectionsMap)
    .sort((a, b) => b.products.length - a.products.length);

  // Add metadata to each collection
  for (const col of collections) {
    col.image = col.products[0]?.image || '';
    col.productCount = col.products.length;
  }

  return collections;
};
