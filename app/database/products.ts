export interface Product {
  id: number;
  image: string;
  name: string;
  category: string;
  description?: string;
  specification?: string;
  rating?: number;
  price: number;
  quantity: number;
}

export const initialProducts: Product[] = [
  {
    id: 1,
    image: 'https://cdn11.bigcommerce.com/s-iodt3qca/images/stencil/1280x1280/products/3743/40710/1000__34347.1731269715.jpg?c=2',
    name: 'UX-10 Customize Set U',
    category: 'Toys',
    description: 'The Customize Set U (カスタマイズセットUユニーク, Kasutamaizu Setto Yunīku) is a Set released as part of the Beyblade X series. It was released in Japan on November 2nd, 2024 for 5700 yen',
    specification: 'Knight Mail 3-85 Bound Spike, Ptera Swing, Tyranno Beat (Metal Coat: Red), Hells Hammer (Metal Coat: Blue), 1-60, 7-70, Ball, Metal Needle, Point, Rubber Accel, Rush',
    rating: 4.6,
    price: 1999,
    quantity: 1
  },
  {
    id: 2,
    image: 'https://malloftoys.com/cdn/shop/files/Group_1914.png?v=1758818248',
    name: 'UX-15 SharkScale Deck Set',
    category: 'Toys',
    description: 'The SharkScale Deck Set (シャークスケイルデッキセット, ShākuSukeiru Dekki Setto) is a Set released as part of the Beyblade X series. It was released in Japan on August 9th, 2025 for 4200 yen',
    specification: 'SharkScale 4-50 UnderFlat, Tyranno Roar 1-70 Level, HellsBrave Jaggy 3-60 GearFlat',
    rating: 5.0,
    price: 1499,
    quantity: 15
  },
  {
    id: 3,
    image: 'https://www.central.co.th/_next/image?url=https%3A%2F%2Fassets.central.co.th%2Ffile-assets%2FCDSPIM%2Fweb%2FImage%2FCDS2584%2FBEYBLADE-TOYBEYBLADEXEMPERORMIGHTDECKSETCX11MULTICOLOR-CDS25845723-1.webp&w=1080&q=75',
    name: 'CX-11 EmperorMight Deck Set',
    category: 'Toys',
    description: 'The EmperorMight Deck Set (エンペラーマイトデッキセット, EnperāMaito Dekki Setto) is a Set released as part of the Beyblade X series. It was released in Japan on November 1st, 2025 for 5000 yen',
    specification: 'Emperor Might Heavy Operate (Metal Coat: Black), Golem Rock M-85 High Needle (Metal Coat: Green), SharkGill 5-60 Free Ball',
    rating: 4.9,
    price: 1499,
    quantity: 11
  },
  {
    id: 4,
    image: 'https://www.toykingdom.com.ph/cdn/shop/files/39148421995678_BKT_4_800x.png?v=1763692215',
    name: 'CX-09 Sol Eclipse Starter Set',
    category: 'Toys',
    description: 'SolEclipse D5-70TK (ソルエクリプスDデュアル5-70ファイブセブンティーTKトランスキック, SoruEkuripusu Duaru Faibu Sebuntī Toransu Kikku; SolEclipse Dual Five Seventy Trans Kick) is a Balance Type Beyblade released by Takara Tomy. It was released as a Starter in Japan on September 27th, 2025 for 2500',
    specification: 'Sol Eclipse 5-70 Trans Kick with 8 mode change',
    rating: 4.7,
    price: 1099,
    quantity: 35
  },
  {
    id: 1205,
    image: 'https://minixpc.com/cdn/shop/files/Sf4ed7d06fda44b6ea2ccc2cd404e5c5aN_48af782e-a477-4229-9b0b-0ab2128a976a.webp?v=1741745459',
    name: 'Attack Shark x3 Gaming Mouse',
    category: 'Electronics',
    description: '49g SUPERLIGHT, PixArt PAW3395 Gaming Sensor, BT/2.4G Wireless/Wired, 6 Adjustable DPI up to 26000, 200 hrs Battery',
    specification: 'PixArt PAW3395 Sensor, BT/2.4G Wireless/Wired, DPI up to 26000, 200 hrs Battery',
    rating: 4.4,
    price: 1800,
    quantity: 18
  },
  {
    id: 1206,
    image: 'https://www.itech.ph/wp-content/uploads/2022/02/Redragon-P030-Flick-M-Mouse-Pad-450x577.jpg',
    name: 'Redragon P030 Flick M Mouse Pad',
    category: 'Accessories',
    description: 'The Redragon FLICK Mousepad has a smooth waterproof surface that is made from super fine and high density materials. The surface is made from silk processed cloth which allows the mouse to move smoothly across the it. The bottom of the pad features a non slippery base made from natural processed rubber making sure the pad won’t move even during heavy use. Thanks to its design it is not only durable and long lasting but waterproof and easy to clean as well.',
    specification: 'Materials: Cloth and Rubber, Colour: Black, Dimensions: 320 mm x 270 mm x 3 mm',
    rating: 4.5,
    price: 250,
    quantity: 42
  },
  {
    id: 1207,
    image: 'https://www.itel-life.com/fileadmin/assets/img/plp/RS4/600_600-nav.png',
    name: 'Itel RS4 Gaming Phone',
    category: 'Electronics',
    description: 'Natural jade facial massage set used to reduce puffiness and improve circulation.',
    specification: '120Hz 6.56 inch Punch-hole HD+ Display, 45W PowerCharge, 128GB ROM+16(8+8)GB RAM, Helio G99 Ultimate Gaming Processor',
    rating: 4.9,
    price: 6500,
    quantity: 28
  },

];

export default initialProducts;
