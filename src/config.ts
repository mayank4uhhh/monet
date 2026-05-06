export interface SiteConfig {
  language: string
  title: string
  description: string
  brandName: string
}

export interface HeroConfig {
  titleText: string
  subtitleLines: string[]
  ctaLabel: string
  roomLabel: string
  /** Path from public/, e.g. "/images/hero.jpg". Empty → black background. */
  fluidImagePath: string
}

export interface WorkItem {
  id: string
  title: string
  type: string
  status: string
  metrics: string
  /** Path from public/, e.g. "/images/work-1.jpg". MUST be a topic-relevant image (generated via generate_image, or a downloaded relevant asset). Do NOT point this at placeholder services like picsum.photos, unsplash random, or lorem.space. */
  image: string
  artist: string
  location: string
  medium: string
  article: string
}

export interface GalleryConfig {
  eyebrowLabel: string
  titleLines: string[]
  stats: { label: string; value: string }[]
  sideLabel: string
  works: WorkItem[]
}

export interface InstantConfig {
  /** 3 text lines animated in sequence. Index 0 big serif, 1 assembly, 2 caption. */
  textLines: [string, string, string] | string[]
  /** Path from public/, e.g. "/videos/ambient.mp4". Empty → black background. */
  videoPath: string
  roomLabel: string
}

export interface NavLink {
  label: string
  href?: string
}

export interface FooterConfig {
  brandText: string
  taglineLines: string[]
  navigationHeading: string
  navigationLinks: NavLink[]
  contactHeading: string
  contactLinks: NavLink[]
  copyright: string
  creditText: string
}

export interface WorkDetailConfig {
  backLabel: string
  artistLabel: string
  locationLabel: string
  mediumLabel: string
  backToGalleryLabel: string
  metaRoomSuffix: string
  footerNote: string
  notFoundTitle: string
  notFoundLink: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Project Monet",
  description: "A digital archive exploring the world's most influential art movements, from Impressionism to Contemporary.",
  brandName: "Project Monet",
}

export const heroConfig: HeroConfig = {
  titleText: "Project Monet",
  subtitleLines: [
    "A digital archive dedicated to the movements that shaped human expression.",
    "From the flickering light of Impressionism to the bold strokes of Abstract Expressionism,",
    "explore twenty transformative chapters in the story of art.",
  ],
  ctaLabel: "Enter the Archive",
  roomLabel: "Room 01 // The Fluid Canvas",
  fluidImagePath: "/images/hero-source.jpg",
}

export const galleryConfig: GalleryConfig = {
  eyebrowLabel: "ROOM 02 // THE COLLECTION",
  titleLines: ["Art", "Movements"],
  stats: [
    { label: "Movements", value: "20" },
    { label: "Time Span", value: "1860s–Present" },
    { label: "Regions", value: "Global" },
    { label: "Status", value: "Curating" },
  ],
  sideLabel: "ARCHIVE::ROOM_02",
  works: [
    {
      id: "IMP-001",
      title: "IMPRESSIONISM",
      type: "light-and-color",
      status: "ON VIEW",
      metrics: "1860s",
      image: "/images/work-1.jpg",
      artist: "Claude Monet, Pierre-Auguste Renoir, Edgar Degas",
      location: "France",
      medium: "Oil on canvas, various dimensions",
      article: "Impressionism emerged in France in the 1860s as a radical break from the academic tradition. Rather than depicting historical or mythological subjects, the Impressionists turned their gaze toward modern life—cafes, railways, gardens, and boulevards.\n\nThe movement's name derives from Monet's painting \"Impression, Sunrise,\" exhibited in 1874. Critics initially used the term derisively, but the artists embraced it. Their technique involved short, broken brushstrokes that captured the fleeting effects of light and atmosphere.\n\nThe Impressionists painted en plein air, working quickly to seize transient moments. Their canvases vibrate with color and luminosity, dissolving form into shimmering sensation. This approach fundamentally changed how we see and represent the visible world.",
    },
    {
      id: "PST-002",
      title: "POST-IMPRESSIONISM",
      type: "structured-expression",
      status: "ON VIEW",
      metrics: "1880s",
      image: "/images/work-2.jpg",
      artist: "Vincent van Gogh, Paul Cezanne, Paul Gauguin",
      location: "France, Netherlands",
      medium: "Oil on canvas, various dimensions",
      article: "Post-Impressionism developed in the 1880s as artists built upon Impressionist techniques while rejecting their limitations. Where the Impressionists sought to capture optical impressions, Post-Impressionists pursued deeper emotional and structural expression.\n\nVan Gogh's swirling, impassioned brushwork conveyed intense psychological states. Cezanne's methodical approach to form and color laid the groundwork for Cubism. Gauguin's flat planes of bold color and symbolic content pointed toward Fauvism and Expressionism.\n\nThough diverse in style, these artists shared a commitment to personal expression and formal innovation. They transformed painting from a window onto the world into a vehicle for individual vision.",
    },
    {
      id: "EXP-003",
      title: "EXPRESSIONISM",
      type: "emotional-intensity",
      status: "ON VIEW",
      metrics: "1905",
      image: "/images/work-3.jpg",
      artist: "Edvard Munch, Ernst Ludwig Kirchner, Emil Nolde",
      location: "Germany, Norway",
      medium: "Oil on canvas, woodcut prints",
      article: "Expressionism emerged in Northern Europe around 1905, prioritizing subjective emotional experience over objective reality. Expressionist artists distorted color and form to convey anxiety, alienation, and the inner turmoil of modern existence.\n\nEdvard Munch's \"The Scream\" became the movement's iconic image—a visceral expression of existential dread. The German Die Brucke group, led by Kirchner, adopted bold colors and jagged forms to critique urban society.\n\nExpressionism extended beyond painting into film, theater, and literature. Its influence persists in contemporary art that prioritizes psychological truth over visual accuracy.",
    },
    {
      id: "FAU-004",
      title: "FAUVISM",
      type: "wild-color",
      status: "ON VIEW",
      metrics: "1905",
      image: "/images/work-4.jpg",
      artist: "Henri Matisse, Andre Derain, Maurice de Vlaminck",
      location: "France",
      medium: "Oil on canvas, various dimensions",
      article: "Fauvism burst onto the Paris art scene in 1905 when Matisse, Derain, and Vlaminck exhibited their explosively colorful paintings at the Salon d'Automne. Critics derisively called them \"fauves\"—wild beasts—and the name stuck.\n\nThe Fauves liberated color from descriptive duty. They used pure, saturated hues—emerald greens, fiery oranges, electric blues—not to represent nature but to express emotion. Drawing took precedence over modeling; space flattened into decorative patterns.\n\nThough short-lived as a movement (barely a decade), Fauvism's radical approach to color influenced every subsequent development in modern art, from German Expressionism to Abstract Expressionism.",
    },
    {
      id: "CUB-005",
      title: "CUBISM",
      type: "fragmented-form",
      status: "ON VIEW",
      metrics: "1907",
      image: "/images/work-5.jpg",
      artist: "Pablo Picasso, Georges Braque, Juan Gris",
      location: "France, Spain",
      medium: "Oil on canvas, collage",
      article: "Cubism, pioneered by Picasso and Braque beginning in 1907, shattered five centuries of Western representational tradition. Inspired by Cezanne's geometric simplification and African sculpture's formal power, Cubist works presented multiple viewpoints simultaneously.\n\nIn Analytical Cubism (1909–1912), objects dissolved into overlapping faceted planes in muted ochres and grays. Synthetic Cubism (1912–1919) introduced brighter colors, simpler shapes, and the revolutionary technique of collage—pasting newspaper, wallpaper, and fabric onto canvas.\n\nCubism's influence extended across painting, sculpture, architecture, and design. It remains perhaps the most influential single movement in modern art history.",
    },
    {
      id: "FUT-006",
      title: "FUTURISM",
      type: "speed-and-motion",
      status: "ON VIEW",
      metrics: "1909",
      image: "/images/work-6.jpg",
      artist: "Umberto Boccioni, Giacomo Balla, Gino Severini",
      location: "Italy",
      medium: "Oil on canvas, sculpture",
      article: "Futurism was launched in 1909 when Filippo Tommaso Marinetti published his Manifesto of Futurism in a Paris newspaper. The movement glorified speed, technology, violence, and the industrial city—everything that traditional art had ignored or condemned.\n\nBoccioni's paintings attempted to depict objects in motion through blurring and repetition. Balla broke down the gait of a dog into sequential phases. Severini brought Futurist dynamism into Parisian nightlife scenes.\n\nThe Futurists' fascination with machines and conflict had a dark legacy: many became enthusiastic supporters of Mussolini's fascist regime. Yet their formal innovations—simultaneity, fragmentation, the integration of text and image—profoundly shaped modern visual culture.",
    },
    {
      id: "DAD-007",
      title: "DADAISM",
      type: "anti-art",
      status: "ON VIEW",
      metrics: "1916",
      image: "/images/work-7.jpg",
      artist: "Marcel Duchamp, Hannah Hoch, Tristan Tzara",
      location: "Zurich, New York, Berlin",
      medium: "Readymades, photomontage, performance",
      article: "Dada emerged in 1916 at the Cabaret Voltaire in Zurich, born from the absurdity and horror of World War I. Its founders—refugee artists, poets, and intellectuals—rejected logic, reason, and aesthetic standards in favor of nonsense, chance, and provocation.\n\nMarcel Duchamp's \"readymades\"—ordinary manufactured objects presented as art—challenged the very definition of art itself. Hannah Hoch's photomontages satirized gender roles and political power. Tristan Tzara wrote poetry by cutting up newspapers and drawing words from a hat.\n\nThough Dada self-consciously refused to create a lasting movement, its spirit of irreverence and institutional critique profoundly influenced Surrealism, Pop Art, and Conceptual Art.",
    },
    {
      id: "SUR-008",
      title: "SURREALISM",
      type: "dream-logic",
      status: "ON VIEW",
      metrics: "1924",
      image: "/images/work-8.jpg",
      artist: "Salvador Dali, Rene Magritte, Max Ernst",
      location: "France, Belgium, Spain",
      medium: "Oil on canvas, collage, sculpture",
      article: "Surrealism officially began in 1924 with Andre Breton's Manifesto of Surrealism, though its roots extend back to Dada and to the Symbolist poets of the late 19th century. The movement sought to channel the unconscious mind, drawing inspiration from dreams, psychoanalysis, and chance operations.\n\nDali's meticulously rendered dreamscapes—melting clocks, burning giraffes—became the public face of Surrealism. Magritte's deadpan paradoxes questioned the relationship between images, words, and reality. Ernst pioneered frottage and decalcomania as automatic techniques.\n\nSurrealism's influence permeated not only painting but also photography, film, fashion, and advertising. Its exploration of the irrational remains vital to contemporary art practice.",
    },
    {
      id: "ABS-009",
      title: "ABSTRACT_EXPRESSIONISM",
      type: "gestural-energy",
      status: "ON VIEW",
      metrics: "1940s",
      image: "/images/work-9.jpg",
      artist: "Jackson Pollock, Mark Rothko, Willem de Kooning",
      location: "New York, USA",
      medium: "Oil and enamel on canvas, various dimensions",
      article: "Abstract Expressionism emerged in New York City in the 1940s, establishing the city as the new center of the Western art world. The movement encompassed two distinct approaches: gestural abstraction and color field painting.\n\nPollock's \"drip\" paintings—created by pouring and flinging paint across canvases laid on the floor—embodied raw physical energy. Rothko's luminous floating rectangles of color induced contemplation and transcendence. De Kooning retained figuration in his furiously brushed compositions.\n\nThe movement represented America's cultural coming-of-age after World War II. Its emphasis on spontaneity, scale, and subjective expression set the agenda for painting for decades to come.",
    },
    {
      id: "POP-010",
      title: "POP ART",
      type: "mass-media",
      status: "ON VIEW",
      metrics: "1950s",
      image: "/images/work-10.jpg",
      artist: "Andy Warhol, Roy Lichtenstein, Claes Oldenburg",
      location: "USA, UK",
      medium: "Silkscreen, oil, sculpture",
      article: "Pop Art emerged in Britain in the 1950s and exploded in America the following decade, challenging the seriousness of Abstract Expressionism by embracing imagery from advertising, comic books, and consumer products.\n\nWarhol's silkscreened Campbell's soup cans and Marilyn Monroe portraits celebrated and critiqued celebrity culture and mass production. Lichtenstein enlarged comic strip panels, complete with Ben-Day dots and speech bubbles. Oldenburg created soft sculptures of hamburgers and typewriters.\n\nPop Art dissolved the boundaries between high art and popular culture. Its strategies of appropriation and irony remain central to contemporary art practice.",
    },
    {
      id: "MIN-011",
      title: "MINIMALISM",
      type: "reductive-form",
      status: "ON VIEW",
      metrics: "1960s",
      image: "/images/work-11.jpg",
      artist: "Donald Judd, Dan Flavin, Agnes Martin",
      location: "USA",
      medium: "Industrial materials, fluorescent lights, canvas",
      article: "Minimalism emerged in New York in the early 1960s as a reaction against the emotional excess of Abstract Expressionism. Minimalist artists sought to eliminate personal expression, narrative, and illusion in favor of pure, objective form.\n\nJudd's \"specific objects\"—stacks of identical boxes, rows of progressions—were fabricated by industrial manufacturers according to the artist's specifications. Flavin's installations used commercially available fluorescent light tubes to transform architectural space. Martin's hand-drawn grids achieved sublime tranquility through extreme restraint.\n\nMinimalism raised fundamental questions about the nature of art, the role of the artist, and the relationship between object, viewer, and space.",
    },
    {
      id: "OPA-012",
      title: "OP ART",
      type: "optical-illusion",
      status: "ON VIEW",
      metrics: "1960s",
      image: "/images/work-12.jpg",
      artist: "Bridget Riley, Victor Vasarely, Richard Anuszkiewicz",
      location: "UK, France, USA",
      medium: "Acrylic on canvas, screenprint",
      article: "Op Art (Optical Art) flourished in the 1960s, creating optical illusions of movement, vibration, and warping through precise geometric patterns and contrasting colors. The movement's first major exhibition, \"The Responsive Eye,\" opened at MoMA in 1965.\n\nRiley's black-and-white paintings generated sensations of waves and flicker. Vasarely's compositions used color interactions to create the illusion of three-dimensionality. Anuszkiewicz explored the effects of complementary colors placed in close proximity.\n\nThough sometimes dismissed as mere visual trickery, Op Art raised serious questions about perception, cognition, and the physiology of vision. Its influence extends into digital art and design.",
    },
    {
      id: "BRQ-013",
      title: "BAROQUE",
      type: "dramatic-theater",
      status: "ARCHIVED",
      metrics: "1600s",
      image: "/images/work-13.jpg",
      artist: "Caravaggio, Rembrandt, Peter Paul Rubens",
      location: "Italy, Netherlands, Flanders",
      medium: "Oil on canvas, marble sculpture",
      article: "The Baroque period spanned roughly 1600 to 1750, encompassing painting, sculpture, architecture, and music across Europe. Baroque art is characterized by dramatic intensity, emotional directness, and a mastery of light and shadow.\n\nCaravaggio's tenebrist paintings plunged biblical scenes into pools of darkness pierced by shafts of light. Rembrandt's portraits achieved unprecedented psychological depth. Rubens's dynamic compositions celebrated flesh, movement, and color.\n\nThe Baroque emerged from the Counter-Reformation's desire to inspire faith through spectacle. Its theatricality and technical brilliance remain unmatched in Western art history.",
    },
    {
      id: "REN-014",
      title: "RENAISSANCE",
      type: "classical-rebirth",
      status: "ARCHIVED",
      metrics: "1400s",
      image: "/images/work-14.jpg",
      artist: "Leonardo da Vinci, Michelangelo, Raphael",
      location: "Italy",
      medium: "Fresco, oil on panel, marble",
      article: "The Renaissance, spanning the 14th to 17th centuries, marked the transition from medieval to modern civilization in Europe. The term means \"rebirth,\" referring to the revival of classical Greek and Roman learning and values.\n\nLeonardo fused art and science in works of unparalleled technical innovation. Michelangelo pushed the human form to sublime extremes in sculpture and painting. Raphael achieved a perfect balance of composition, color, and grace.\n\nThe Renaissance established the artist as an intellectual and creative genius, not merely a craftsman. Its achievements in perspective, anatomy, and naturalism set standards that would dominate Western art for centuries.",
    },
    {
      id: "ROM-015",
      title: "ROMANTICISM",
      type: "sublime-nature",
      status: "ARCHIVED",
      metrics: "1800s",
      image: "/images/work-15.jpg",
      artist: "Caspar David Friedrich, J.M.W. Turner, Eugene Delacroix",
      location: "Germany, UK, France",
      medium: "Oil on canvas",
      article: "Romanticism flourished from the late 18th to mid-19th century as a reaction against the rationalism of the Enlightenment and the industrialization of society. Romantic artists emphasized emotion, imagination, and the awe-inspiring power of nature.\n\nFriedrich's solitary figures contemplating vast landscapes became icons of spiritual solitude. Turner's turbulent seascapes and luminous skies dissolved form in light and atmosphere. Delacroix's exotic, emotionally charged histories celebrated color and movement.\n\nRomanticism transformed the artist from a craftsman serving patrons into a visionary genius expressing individual truth. Its legacy echoes through Expressionism, Surrealism, and contemporary art.",
    },
    {
      id: "NOU-016",
      title: "ART_NOUVEAU",
      type: "organic-decoration",
      status: "ARCHIVED",
      metrics: "1890s",
      image: "/images/work-16.jpg",
      artist: "Gustav Klimt, Alphonse Mucha, Antoni Gaudi",
      location: "Austria, France, Spain",
      medium: "Oil on canvas, poster design, architecture",
      article: "Art Nouveau flourished from 1890 to 1910, creating a unified style that embraced painting, architecture, decorative arts, and graphic design. The movement drew inspiration from organic forms—flowers, vines, insect wings, and the female figure.\n\nKlimt's gilded, ornamental portraits fused Byzantine splendor with erotic symbolism. Mucha's posters established the iconic Art Nouveau graphic style: flat colors, decorative borders, and ethereal feminine beauty. Gaudi's architectural fantasies in Barcelona remain unparalleled.\n\nThough brief, Art Nouveau created some of the most beautiful objects and images in Western culture. Its integration of art into everyday life prefigured modern design movements.",
    },
    {
      id: "NEO-017",
      title: "NEO-EXPRESSIONISM",
      type: "raw-return",
      status: "ON VIEW",
      metrics: "1980s",
      image: "/images/work-17.jpg",
      artist: "Jean-Michel Basquiat, Anselm Kiefer, Julian Schnabel",
      location: "USA, Germany",
      medium: "Mixed media, oil on canvas",
      article: "Neo-Expressionism emerged in the late 1970s and dominated the 1980s art world, marking a return to figurative, emotionally charged painting after the conceptual and minimalist decades. The movement embraced rawness, primitivism, and narrative content.\n\nBasquiat's graffiti-inspired canvases—filled with text, symbols, and frenzied figures—bridged street culture and high art. Kiefer's monumental works confronted German history and mythology. Schnabel's broken-plate paintings restored heroic scale to painting.\n\nNeo-Expressionism coincided with the art market's 1980s boom, and its market-friendly visual drama drew both celebration and criticism. Its emphasis on personal vision and expressive figuration continues to influence contemporary painters.",
    },
    {
      id: "STR-018",
      title: "STREET_ART",
      type: "urban-intervention",
      status: "ON VIEW",
      metrics: "2000s",
      image: "/images/work-18.jpg",
      artist: "Banksy, Shepard Fairey, KAWS",
      location: "Global",
      medium: "Stencil, spray paint, wheatpaste, installation",
      article: "Street Art evolved from graffiti writing in the late 20th century into a diverse movement encompassing stenciling, wheatpasting, sticker art, and large-scale mural painting. Operating outside galleries and museums, street artists transform urban environments into open-air exhibitions.\n\nBanksy's satirical stencils offer biting political commentary. Fairey's \"Obey Giant\" campaign demonstrated the power of repeated imagery. KAWS's pop-culture-inspired figures bridge street art and fine art markets.\n\nThe movement's relationship with the institutional art world remains complex. As street art enters galleries and auctions, questions about authenticity, commodification, and public space continue to generate debate.",
    },
    {
      id: "PTR-019",
      title: "PHOTOREALISM",
      type: "hyper-detail",
      status: "ARCHIVED",
      metrics: "1960s",
      image: "/images/work-19.jpg",
      artist: "Richard Estes, Chuck Close, Ralph Goings",
      location: "USA",
      medium: "Oil on canvas, airbrush",
      article: "Photorealism emerged in the late 1960s in America, when painters began using photographs as source material to create paintings of extraordinary technical precision. The movement both celebrated and questioned photographic vision.\n\nEstes's paintings of shop windows and city streets captured complex reflections with uncanny accuracy. Close's monumental portraits revealed the photograph's structural grain when enlarged. Goings's diner and truck paintings elevated mundane American scenes to high art.\n\nPhotorealism raised provocative questions about originality, representation, and the relationship between mechanical and handmade images in an increasingly mediated world.",
    },
    {
      id: "CON-020",
      title: "CONTEMPORARY",
      type: "conceptual-form",
      status: "ON VIEW",
      metrics: "1990s",
      image: "/images/work-20.jpg",
      artist: "Damien Hirst, Ai Weiwei, Yayoi Kusama",
      location: "Global",
      medium: "Installation, sculpture, mixed media",
      article: "Contemporary Art encompasses the art produced from the 1990s to the present day, characterized by its global diversity, conceptual orientation, and engagement with pressing social, political, and technological issues.\n\nHirst's preserved animals in formaldehyde confront viewers with mortality and the spectacle of art. Ai Weiwei's installations challenge political power and advocate for human rights. Kusama's immersive infinity rooms offer transcendent experiences of boundless space.\n\nContemporary Art dissolves boundaries between media, disciplines, and cultures. It embraces digital technology, performance, participation, and activism, continually expanding what art can be and do in the 21st century.",
    },
  ],
}

export const instantConfig: InstantConfig = {
  textLines: [
    "ART",
    "is the lie that enables us to realize the truth",
    "Pablo Picasso // 1881–1973",
  ],
  videoPath: "/videos/ambient.mp4",
  roomLabel: "Room 03 // The Eternal",
}

export const footerConfig: FooterConfig = {
  brandText: "Project Monet",
  taglineLines: [
    "A DIGITAL ARCHIVE OF ART",
    "MOVEMENTS THAT SHAPED",
    "HUMAN EXPRESSION",
  ],
  navigationHeading: "NAVIGATION",
  navigationLinks: [
    { label: "The Collection", href: "#gallery" },
    { label: "Movements", href: "#movements" },
    { label: "Artists", href: "#artists" },
    { label: "About", href: "#about" },
  ],
  contactHeading: "CONNECT",
  contactLinks: [
    { label: "Instagram", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "Newsletter", href: "#" },
  ],
  copyright: "© 2026 Project Monet. All rights reserved.",
  creditText: "BUILT WITH PASSION FOR ART",
}

export const workDetailConfig: WorkDetailConfig = {
  backLabel: "← BACK",
  artistLabel: "Key Artists",
  locationLabel: "Origin",
  mediumLabel: "Medium",
  backToGalleryLabel: "← Back to gallery",
  metaRoomSuffix: "ROOM 02",
  footerNote: "Project Monet · Room 02",
  notFoundTitle: "404 · Movement not found",
  notFoundLink: "← BACK TO GALLERY",
}

// Helper map for WorkDetail lookups
export const worksById: Record<string, WorkItem> = Object.fromEntries(
  galleryConfig.works.map((w) => [w.id.toLowerCase(), w]),
)
