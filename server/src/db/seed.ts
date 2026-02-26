import { db } from "../db/db.ts";
import { characters } from "../db/schema.ts";

const marvelCharacters = [
  {
    name: "Spider-Man",
    description: "Peter Parker fue picado por una araña radiactiva y obtuvo superfuerza, agilidad y un sentido arácnido. Protege Nueva York como el Hombre Araña mientras lidia con su vida cotidiana como fotógrafo del Daily Bugle.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/3/50/526548a343e4b.jpg"],
    comicsCount: 1200,
    seriesCount: 150,
    category: "hero",
  },
  {
    name: "Iron Man",
    description: "Tony Stark, genio multimillonario y filántropo, construyó una armadura de alta tecnología para escapar del cautiverio. Ahora la usa para proteger el mundo como Iron Man, uno de los fundadores de los Vengadores.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/9/c0/527bb7b37ff55.jpg"],
    comicsCount: 2500,
    seriesCount: 400,
    category: "hero",
  },
  {
    name: "Captain America",
    description: "Steve Rogers, un joven débil pero valiente de Brooklyn, fue transformado en el supersoldado definitivo durante la Segunda Guerra Mundial. Despertó décadas después congelado en el ártico y sigue luchando por la justicia.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/3/50/537ba56d31087.jpg"],
    comicsCount: 1800,
    seriesCount: 300,
    category: "hero",
  },
  {
    name: "Thor (Jane Foster)",
    description: "Jane Foster, astrofísica y antigua compañera de Thor Odinson, se convirtió en la nueva portadora de Mjolnir cuando el martillo la juzgó digna. Empuña el poder del trueno con una ferocidad que rivaliza con el mismísimo dios asgardiano.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/d/d0/5269657a74350.jpg"],
    comicsCount: 320,
    seriesCount: 45,
    category: "hero",
  },
  {
    name: "Black Panther",
    description: "T'Challa es el rey de Wakanda, la nación más avanzada tecnológicamente del mundo. Como el Pantera Negra, protege su reino con trajes de vibranium, habilidades mejoradas por una hierba sagrada y una mente estratégica excepcional.",
    imageUrls: ["https://i.pinimg.com/736x/54/04/48/5404481b95275ff35bbf0aeef10d2306.jpg"],
    comicsCount: 900,
    seriesCount: 140,
    category: "hero",
  },
  {
    name: "Deadpool",
    description: "Wade Wilson es un mercenario bocazas con un factor de regeneración extremo que lo hace casi inmortal. Su sentido del humor irreverente, su capacidad de romper la cuarta pared y su violencia caótica lo hacen único en el universo Marvel.",
    imageUrls: ["https://i.pinimg.com/originals/f1/ab/d6/f1abd6f9ae4891eeb5aee362a9609afb.jpg"],
    comicsCount: 850,
    seriesCount: 120,
    category: "antihero",
  },
  {
    name: "Doctor Strange",
    description: "Stephen Strange era el mejor neurocirujano del mundo hasta que un accidente destruyó sus manos. En su búsqueda de curación encontró las artes místicas y se convirtió en el Hechicero Supremo, protector de la Tierra contra amenazas dimensionales.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/5/f0/5261a85a501fe.jpg"],
    comicsCount: 800,
    seriesCount: 130,
    category: "hero",
  },
  {
    name: "Hulkbuster",
    description: "La armadura Hulkbuster, diseñada por Tony Stark y Bruce Banner, es una de las creaciones más poderosas de Stark Industries. Construida específicamente para contener o neutralizar al Hulk, esta armadura modular se acopla sobre el traje Iron Man estándar y multiplica exponencialmente su fuerza.",
    imageUrls: ["https://i.pinimg.com/originals/8d/8e/53/8d8e53fbd114425a738cda411adc70a7.jpg"],
    comicsCount: 180,
    seriesCount: 30,
    category: "hero",
  },
  {
    name: "Lady Deadpool",
    description: "Wanda Wilson es la contraparte femenina de Deadpool proveniente de una Tierra alternativa. Comparte el mismo factor de regeneración, el mismo humor irreverente y la misma tendencia al caos de su versión masculina, pero con su propio estilo inconfundible.",
    imageUrls: ["https://images2.alphacoders.com/607/607417.jpg"],
    comicsCount: 95,
    seriesCount: 15,
    category: "antihero",
  },
  {
    name: "Thanos",
    description: "El Titán Loco, obsesionado con la muerte y el equilibrio universal. Thanos recopiló las seis Gemas del Infinito para aniquilar la mitad de toda la vida en el universo con un simple chasquido de dedos.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/6/40/5274137e3e2cd.jpg"],
    comicsCount: 650,
    seriesCount: 90,
    category: "villain",
  },
  {
    name: "Venom",
    description: "Eddie Brock se fusionó con un simbionte alienígena para convertirse en Venom, uno de los enemigos más aterradores de Spider-Man. La unión entre hombre y simbionte creó una criatura con todos los poderes de Spider-Man y sin punto ciego ante su sentido arácnido.",
    imageUrls: ["https://posterspy.com/wp-content/uploads/2022/06/Close-Up_1-scaled.jpg"],
    comicsCount: 680,
    seriesCount: 100,
    category: "villain",
  },
  {
    name: "Wolverine",
    description: "Logan es un mutante con garras de adamantium retráctiles y un poder de regeneración casi indestructible. Con siglos de historia y memoria fragmentada, es el mejor en lo que hace... y lo que hace no es muy agradable.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/2/60/537bcaef0f6cf.jpg"],
    comicsCount: 3000,
    seriesCount: 500,
    category: "antihero",
  },
  {
    name: "Hulk",
    description: "El Dr. Bruce Banner, expuesto a radiación gamma, se transforma en el Hulk cuando se enoja: una criatura de fuerza prácticamente ilimitada. Banner lucha constantemente por controlar esta bestia que habita dentro de él.",
    imageUrls: ["https://i.annihil.us/u/prod/marvel/i/mg/5/a0/538615ca33ab0.jpg"],
    comicsCount: 1400,
    seriesCount: 200,
    category: "antihero",
  },
];

async function seed() {
  console.log("🌱 Insertando personajes Marvel...\n");

  try {
    const result = await db
      .insert(characters)
      .values(marvelCharacters)
      .returning({ id: characters.id, name: characters.name, category: characters.category });

    console.log(`✅ ${result.length} personajes insertados:\n`);
    result.forEach((c, i) =>
      console.log(`  ${i + 1}. [ID: ${c.id}] ${c.name} — ${c.category}`)
    );
    console.log("\n🎉 Seed completado!");
  } catch (error) {
    console.error("❌ Error en el seed:", error);
  } finally {
    process.exit(0);
  }
}

seed();