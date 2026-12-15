// Signage vocabulary. Label differences swap a word or a number on a
// sign, clock, boat hull or shop awning — the sneakiest kind of change.
export const SHOP_WORDS = ['BAKERY','CAFE','BOOKS','TOYS','FISH','TEA','HATS','PIES',
  'SOUP','SILK','CLOCKS','HERBS','CANDY','SHOES','MAPS','LAMPS','FRUIT','TOOLS'];
export const SIGN_WORDS = ['OPEN','SALE','PIER 9','NORTH','HOTEL','MARKET','FERRY',
  'GARDEN','DEPOT','MUSEUM','HARBOR','BAZAAR','STATION','LIBRARY','THEATRE'];
export const BOAT_NAMES = ['SS WREN','MV OTTER','SS LARK','MV SEAL','SS IBIS','MV CRAB'];
export const CLOCK_TIMES = ['3:00','4:00','5:00','6:00','7:00','8:00','9:00','10:00'];
export const PLATE_NUMS = ['12','27','34','48','56','63','71','89','90','07'];
export function swapLabel(label, rng) {
  const pools = [SHOP_WORDS, SIGN_WORDS, BOAT_NAMES, CLOCK_TIMES, PLATE_NUMS];
  for (const pool of pools) {
    const i = pool.indexOf(label);
    if (i >= 0) {
      let j = Math.floor(rng() * pool.length);
      if (j === i) j = (j + 1) % pool.length;
      return pool[j];
    }
  }
  return label + '!';
}
