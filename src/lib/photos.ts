// Photo lookup. astro:assets needs static imports, so every photo is listed here once.
// Alt text comes from src/data/images.json, so the manifest stays the single source.
import images from '../data/images.json';
import heroCafe from '../assets/images/hero-cafe.jpg';
import featureInterior from '../assets/images/feature-interior.jpg';
import menuCoffee from '../assets/images/menu-coffee.jpg';
import menuBakery from '../assets/images/menu-bakery.jpg';
import menuBrunch from '../assets/images/menu-brunch.jpg';
import menuMatcha from '../assets/images/menu-matcha.jpg';
import spaceSeating from '../assets/images/space-seating.jpg';
import spaceBarista from '../assets/images/space-barista.jpg';
import reserveTable from '../assets/images/reserve-table.jpg';
import beans from '../assets/images/beans.jpg';
import workshopLatteArt from '../assets/images/workshop-latte-art.jpg';
import workshopPourOver from '../assets/images/workshop-pour-over.jpg';
import workshopCupping from '../assets/images/workshop-cupping.jpg';

const sources: Record<string, ImageMetadata> = {
  'hero-cafe.jpg': heroCafe,
  'feature-interior.jpg': featureInterior,
  'menu-coffee.jpg': menuCoffee,
  'menu-bakery.jpg': menuBakery,
  'menu-brunch.jpg': menuBrunch,
  'menu-matcha.jpg': menuMatcha,
  'space-seating.jpg': spaceSeating,
  'space-barista.jpg': spaceBarista,
  'reserve-table.jpg': reserveTable,
  'beans.jpg': beans,
  'workshop-latte-art.jpg': workshopLatteArt,
  'workshop-pour-over.jpg': workshopPourOver,
  'workshop-cupping.jpg': workshopCupping,
};

// Fails the build if a file is missing from the manifest or the photo list.
export function photo(file: string): { src: ImageMetadata; alt: string } {
  const entry = images.images.find((i) => i.file === file);
  const src = sources[file];
  if (!entry || !src) throw new Error(`Unknown photo: ${file}`);
  return { src, alt: entry.alt };
}
