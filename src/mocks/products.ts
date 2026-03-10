export const mockProducts = [
  {
    id: '1',
    name: 'Notebook Dell Latitude 5420',
    slug: 'notebook-dell-latitude-5420',
    sku: 'DELL-LAT-5420',
    ean: '5397184478912',
    brand: 'Dell',
    model: 'Latitude 5420',
    price: 450000,
    promotionalPrice: null,
    stock: 15,
    availability_status: 'available',
    category: 'notebooks',
    categoryName: 'Notebooks',
    subcategory: 'notebooks-profissionais',
    subcategoryName: 'Notebooks Profissionais',
    description: 'Notebook profissional Dell Latitude 5420 com processador Intel Core i5 de 11ª geração, ideal para ambientes corporativos e trabalho remoto.',
    specifications: {
      'Processador': 'Intel Core i5-1135G7',
      'Memória RAM': '16GB DDR4',
      'Armazenamento': 'SSD 512GB NVMe',
      'Tela': '14" Full HD (1920x1080)',
      'Placa de Vídeo': 'Intel Iris Xe Graphics',
      'Sistema Operacional': 'Windows 11 Pro',
      'Conectividade': 'Wi-Fi 6, Bluetooth 5.1',
      'Portas': '2x USB 3.2, 1x USB-C, HDMI, RJ45',
      'Bateria': 'Até 10 horas',
      'Peso': '1.4kg'
    },
    images: [
      'https://readdy.ai/api/search-image?query=Professional%20Dell%20Latitude%20business%20laptop%20on%20clean%20white%20surface%2C%20modern%20corporate%20office%20setting%2C%20sleek%20silver%20aluminum%20chassis%2C%20minimalist%20product%20photography%2C%20soft%20studio%20lighting%2C%20high-end%20technology%20equipment%2C%20sharp%20focus%20on%20device%2C%20professional%20commercial%20style&width=800&height=800&seq=dell1&orientation=squarish',
      'https://readdy.ai/api/search-image?query=Dell%20Latitude%20laptop%20open%20showing%20screen%20and%20keyboard%2C%20white%20background%2C%20professional%20product%20shot%2C%20detailed%20view%20of%20keyboard%20layout%2C%20clean%20minimalist%20style%2C%20corporate%20technology%20photography&width=800&height=800&seq=dell2&orientation=squarish'
    ],
    featured: true,
    promotion: false
  },
  {
    id: '2',
    name: 'HP LaserJet Pro M404dn',
    slug: 'hp-laserjet-pro-m404dn',
    sku: 'HP-LJ-M404DN',
    ean: '0190781578543',
    brand: 'HP',
    model: 'LaserJet Pro M404dn',
    price: 185000,
    promotionalPrice: 165000,
    stock: 8,
    availability_status: 'available',
    category: 'impressoras',
    categoryName: 'Impressoras',
    subcategory: 'impressoras-laser',
    subcategoryName: 'Impressoras Laser',
    description: 'Impressora laser monocromática HP LaserJet Pro M404dn com velocidade de impressão de até 40 ppm, ideal para escritórios de médio porte.',
    specifications: {
      'Tipo': 'Laser Monocromática',
      'Velocidade': '40 ppm',
      'Resolução': '1200 x 1200 dpi',
      'Conectividade': 'Ethernet, USB 2.0',
      'Duplex': 'Automático',
      'Capacidade de Papel': '350 folhas',
      'Ciclo Mensal': 'Até 80.000 páginas',
      'Memória': '256MB',
      'Compatibilidade': 'Windows, Mac, Linux'
    },
    images: [
      'https://readdy.ai/api/search-image?query=HP%20LaserJet%20Pro%20printer%20on%20white%20background%2C%20professional%20office%20equipment%2C%20modern%20laser%20printer%20design%2C%20clean%20product%20photography%2C%20corporate%20technology%2C%20minimalist%20studio%20lighting%2C%20business%20hardware&width=800&height=800&seq=hp1&orientation=squarish'
    ],
    featured: true,
    promotion: true
  },
  {
    id: '3',
    name: 'Monitor LG UltraWide 29" 29WN600',
    slug: 'monitor-lg-ultrawide-29-29wn600',
    sku: 'LG-29WN600',
    ean: '8806098681891',
    brand: 'LG',
    model: '29WN600',
    price: 125000,
    promotionalPrice: null,
    stock: null,
    availability_status: 'on_request',
    category: 'monitores',
    categoryName: 'Monitores',
    subcategory: 'monitores-ultrawide',
    subcategoryName: 'Monitores UltraWide',
    description: 'Monitor LG UltraWide de 29 polegadas com resolução Full HD, ideal para multitarefa e produtividade.',
    specifications: {
      'Tamanho': '29 polegadas',
      'Resolução': '2560 x 1080 (Full HD UltraWide)',
      'Tipo de Painel': 'IPS',
      'Taxa de Atualização': '75Hz',
      'Tempo de Resposta': '5ms',
      'Brilho': '250 cd/m²',
      'Contraste': '1000:1',
      'Ângulo de Visão': '178°/178°',
      'Conectividade': 'HDMI, DisplayPort',
      'HDR': 'HDR10'
    },
    images: [
      'https://readdy.ai/api/search-image?query=LG%20UltraWide%20monitor%20displaying%20colorful%20desktop%20on%20white%20background%2C%20modern%20widescreen%20display%2C%20sleek%20black%20frame%2C%20professional%20product%20photography%2C%20clean%20minimalist%20style%2C%20office%20technology%20equipment&width=800&height=800&seq=lg1&orientation=squarish'
    ],
    featured: true,
    promotion: false
  },
  {
    id: '4',
    name: 'Teclado Logitech MX Keys',
    slug: 'teclado-logitech-mx-keys',
    sku: 'LOG-MX-KEYS',
    ean: '5099206084704',
    brand: 'Logitech',
    model: 'MX Keys',
    price: 42000,
    promotionalPrice: null,
    stock: 25,
    availability_status: 'available',
    category: 'perifericos',
    categoryName: 'Periféricos',
    subcategory: 'teclados',
    subcategoryName: 'Teclados',
    description: 'Teclado sem fio Logitech MX Keys com teclas retroiluminadas e design ergonômico para máxima produtividade.',
    specifications: {
      'Tipo': 'Sem fio',
      'Layout': 'QWERTY Internacional',
      'Conectividade': 'Bluetooth, USB Receiver',
      'Retroiluminação': 'Sim, ajustável',
      'Bateria': 'Recarregável (até 10 dias)',
      'Compatibilidade': 'Windows, Mac, Linux, iOS, Android',
      'Dimensões': '430.2 x 131.63 x 20.5 mm',
      'Peso': '810g'
    },
    images: [
      'https://readdy.ai/api/search-image?query=Logitech%20MX%20Keys%20wireless%20keyboard%20on%20white%20surface%2C%20premium%20black%20keyboard%20with%20backlit%20keys%2C%20professional%20product%20photography%2C%20modern%20office%20accessory%2C%20clean%20minimalist%20background%2C%20corporate%20technology&width=800&height=800&seq=log1&orientation=squarish'
    ],
    featured: false,
    promotion: false
  },
  {
    id: '5',
    name: 'Mouse Logitech MX Master 3S',
    slug: 'mouse-logitech-mx-master-3s',
    sku: 'LOG-MX-M3S',
    ean: '5099206103344',
    brand: 'Logitech',
    model: 'MX Master 3S',
    price: 35000,
    promotionalPrice: 31500,
    stock: 30,
    availability_status: 'available',
    category: 'perifericos',
    categoryName: 'Periféricos',
    subcategory: 'mouses',
    subcategoryName: 'Mouses',
    description: 'Mouse sem fio Logitech MX Master 3S com sensor de 8000 DPI e scroll eletromagnético silencioso.',
    specifications: {
      'Tipo': 'Sem fio',
      'Sensor': '8000 DPI',
      'Conectividade': 'Bluetooth, USB Receiver',
      'Botões': '7 botões programáveis',
      'Bateria': 'Recarregável (até 70 dias)',
      'Compatibilidade': 'Windows, Mac, Linux',
      'Scroll': 'MagSpeed eletromagnético',
      'Peso': '141g'
    },
    images: [
      'https://readdy.ai/api/search-image?query=Logitech%20MX%20Master%20wireless%20mouse%20on%20white%20background%2C%20premium%20ergonomic%20mouse%20design%2C%20professional%20product%20photography%2C%20modern%20office%20peripheral%2C%20clean%20studio%20lighting%2C%20corporate%20technology%20equipment&width=800&height=800&seq=log2&orientation=squarish'
    ],
    featured: false,
    promotion: true
  },
  {
    id: '6',
    name: 'Papel A4 Navigator 75g (Resma 500 folhas)',
    slug: 'papel-a4-navigator-75g',
    sku: 'NAV-A4-75G',
    ean: '5602024011014',
    brand: 'Navigator',
    model: 'A4 75g',
    price: 2500,
    promotionalPrice: null,
    stock: 0,
    availability_status: 'on_request',
    category: 'consumiveis',
    categoryName: 'Consumíveis',
    subcategory: 'papel',
    subcategoryName: 'Papel',
    description: 'Resma de papel A4 Navigator 75g/m² com 500 folhas, ideal para impressão e cópias de alta qualidade.',
    specifications: {
      'Formato': 'A4 (210 x 297 mm)',
      'Gramatura': '75 g/m²',
      'Brancura': '169 CIE',
      'Opacidade': '91%',
      'Quantidade': '500 folhas',
      'Certificação': 'FSC',
      'Uso': 'Impressoras laser, jato de tinta, copiadoras'
    },
    images: [
      'https://readdy.ai/api/search-image?query=Navigator%20A4%20paper%20ream%20package%20on%20white%20background%2C%20professional%20office%20supplies%2C%20clean%20product%20photography%2C%20white%20paper%20stack%2C%20minimalist%20style%2C%20corporate%20stationery%2C%20studio%20lighting&width=800&height=800&seq=nav1&orientation=squarish'
    ],
    featured: false,
    promotion: false
  },
  {
    id: '7',
    name: 'Toner HP 26A (CF226A) Original',
    slug: 'toner-hp-26a-cf226a',
    sku: 'HP-CF226A',
    ean: '0889296025252',
    brand: 'HP',
    model: 'CF226A',
    price: 28000,
    promotionalPrice: null,
    stock: null,
    availability_status: 'on_request',
    category: 'consumiveis',
    categoryName: 'Consumíveis',
    subcategory: 'toners',
    subcategoryName: 'Toners',
    description: 'Toner HP 26A (CF226A) original preto para impressoras HP LaserJet Pro M402 e M426, rendimento de até 3.100 páginas.',
    specifications: {
      'Tipo': 'Toner Original',
      'Cor': 'Preto',
      'Código': 'CF226A',
      'Rendimento': 'Até 3.100 páginas',
      'Compatibilidade': 'HP LaserJet Pro M402, M426',
      'Tecnologia': 'Laser'
    },
    images: [
      'https://readdy.ai/api/search-image?query=HP%20original%20toner%20cartridge%20on%20white%20background%2C%20black%20toner%20box%20packaging%2C%20professional%20office%20supplies%20photography%2C%20clean%20product%20shot%2C%20corporate%20consumables%2C%20minimalist%20studio%20lighting&width=800&height=800&seq=hp2&orientation=squarish'
    ],
    featured: false,
    promotion: false
  },
  {
    id: '8',
    name: 'Switch TP-Link TL-SG108 8 Portas Gigabit',
    slug: 'switch-tp-link-tl-sg108',
    sku: 'TPL-SG108',
    ean: '6935364050221',
    brand: 'TP-Link',
    model: 'TL-SG108',
    price: 18500,
    promotionalPrice: null,
    stock: 22,
    availability_status: 'available',
    category: 'redes',
    categoryName: 'Redes',
    subcategory: 'switches',
    subcategoryName: 'Switches',
    description: 'Switch TP-Link de 8 portas Gigabit não gerenciável, ideal para pequenas redes corporativas.',
    specifications: {
      'Portas': '8 portas RJ45 10/100/1000Mbps',
      'Tipo': 'Não gerenciável',
      'Capacidade': '16 Gbps',
      'Taxa de Encaminhamento': '11.9 Mpps',
      'Tabela de Endereços MAC': '4K',
      'Consumo': '4.37W (máximo)',
      'Dimensões': '158 x 101 x 25 mm',
      'Montagem': 'Desktop ou parede'
    },
    images: [
      'https://readdy.ai/api/search-image?query=TP-Link%20network%20switch%20on%20white%20background%2C%20black%20ethernet%20switch%20with%20LED%20lights%2C%20professional%20networking%20equipment%2C%20clean%20product%20photography%2C%20corporate%20technology%2C%20minimalist%20studio%20style&width=800&height=800&seq=tpl1&orientation=squarish'
    ],
    featured: false,
    promotion: false
  }
];

export const mockCategories = [
  {
    id: 'notebooks',
    name: 'Notebooks',
    slug: 'notebooks',
    description: 'Notebooks profissionais e pessoais das melhores marcas',
    image: 'https://readdy.ai/api/search-image?query=Modern%20laptop%20computer%20on%20clean%20white%20desk%2C%20professional%20workspace%2C%20minimalist%20office%20setting%2C%20corporate%20technology%2C%20soft%20natural%20lighting%2C%20business%20equipment%20photography&width=600&height=400&seq=cat1&orientation=landscape',
    subcategories: [
      { id: 'notebooks-profissionais', name: 'Notebooks Profissionais', slug: 'notebooks-profissionais' },
      { id: 'notebooks-gaming', name: 'Notebooks Gaming', slug: 'notebooks-gaming' }
    ]
  },
  {
    id: 'impressoras',
    name: 'Impressoras',
    slug: 'impressoras',
    description: 'Impressoras laser e jato de tinta para escritório',
    image: 'https://readdy.ai/api/search-image?query=Professional%20office%20printer%20on%20white%20background%2C%20modern%20laser%20printer%2C%20corporate%20equipment%2C%20clean%20product%20photography%2C%20business%20technology%2C%20minimalist%20studio%20lighting&width=600&height=400&seq=cat2&orientation=landscape',
    subcategories: [
      { id: 'impressoras-laser', name: 'Impressoras Laser', slug: 'impressoras-laser' },
      { id: 'impressoras-jato', name: 'Impressoras Jato de Tinta', slug: 'impressoras-jato' }
    ]
  },
  {
    id: 'monitores',
    name: 'Monitores',
    slug: 'monitores',
    description: 'Monitores profissionais para máxima produtividade',
    image: 'https://readdy.ai/api/search-image?query=Professional%20computer%20monitor%20displaying%20colorful%20screen%20on%20white%20desk%2C%20modern%20display%20technology%2C%20clean%20workspace%2C%20corporate%20office%20equipment%2C%20minimalist%20photography&width=600&height=400&seq=cat3&orientation=landscape',
    subcategories: [
      { id: 'monitores-ultrawide', name: 'Monitores UltraWide', slug: 'monitores-ultrawide' },
      { id: 'monitores-4k', name: 'Monitores 4K', slug: 'monitores-4k' }
    ]
  },
  {
    id: 'perifericos',
    name: 'Periféricos',
    slug: 'perifericos',
    description: 'Teclados, mouses e acessórios',
    image: 'https://readdy.ai/api/search-image?query=Modern%20wireless%20keyboard%20and%20mouse%20on%20white%20desk%2C%20professional%20office%20peripherals%2C%20clean%20minimalist%20workspace%2C%20corporate%20accessories%2C%20soft%20studio%20lighting&width=600&height=400&seq=cat4&orientation=landscape',
    subcategories: [
      { id: 'teclados', name: 'Teclados', slug: 'teclados' },
      { id: 'mouses', name: 'Mouses', slug: 'mouses' }
    ]
  },
  {
    id: 'consumiveis',
    name: 'Consumíveis',
    slug: 'consumiveis',
    description: 'Papel, toners e cartuchos',
    image: 'https://readdy.ai/api/search-image?query=Office%20supplies%20and%20consumables%20on%20white%20background%2C%20paper%20reams%20and%20toner%20cartridges%2C%20professional%20stationery%2C%20clean%20product%20photography%2C%20corporate%20materials&width=600&height=400&seq=cat5&orientation=landscape',
    subcategories: [
      { id: 'papel', name: 'Papel', slug: 'papel' },
      { id: 'toners', name: 'Toners', slug: 'toners' }
    ]
  },
  {
    id: 'redes',
    name: 'Redes',
    slug: 'redes',
    description: 'Equipamentos de rede e conectividade',
    image: 'https://readdy.ai/api/search-image?query=Network%20equipment%20and%20ethernet%20cables%20on%20white%20background%2C%20professional%20networking%20hardware%2C%20switches%20and%20routers%2C%20corporate%20IT%20infrastructure%2C%20clean%20studio%20photography&width=600&height=400&seq=cat6&orientation=landscape',
    subcategories: [
      { id: 'switches', name: 'Switches', slug: 'switches' },
      { id: 'roteadores', name: 'Roteadores', slug: 'roteadores' }
    ]
  }
];

export const mockBrands = [
  'Dell', 'HP', 'LG', 'Logitech', 'Navigator', 'TP-Link', 'Lenovo', 'Asus', 'Acer', 'Samsung'
];